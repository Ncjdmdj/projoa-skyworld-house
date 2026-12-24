import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const FILE = new URL('./db.json', import.meta.url);
let db = { data: {}, quotes: null, users: [], tokenVersion: 1 };
try {
  if (fs.existsSync(FILE)) {
    const parsed = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    db = {
      data: parsed.data || {},
      quotes: parsed.quotes ?? null,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      auth: parsed.auth,
      tokenVersion: Number(parsed.tokenVersion) || 1
    };
  }
} catch {
  db = { data: {}, quotes: null, users: [], tokenVersion: 1 };
}

const save = () => {
  try {
    fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
  } catch (err) {
    console.warn('Could not persist db.json, continuing in-memory:', err.message);
  }
};

const hash = (p, salt) => crypto.scryptSync(p, salt, 32).toString('hex');
const safeEqual = (a, b) => {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};
const setPassword = (p) => {
  const salt = crypto.randomBytes(16).toString('hex');
  db.auth = { salt, hash: hash(p, salt) };
  save();
};

if (!db.auth) {
  const initialPassword = process.env.ADMIN_PASSWORD || 'skyworld123';
  if (!process.env.ADMIN_PASSWORD) {
    console.warn('[AI Studio] ADMIN_PASSWORD not set — defaulting to "skyworld123"');
  }
  setPassword(initialPassword);
}

const KEYS = [
  'projects',
  'rates',
  'hero',
  'materials',
  'services',
  'blog',
  'about',
  'site',
  'customers',
  'employees',
  'finance',
  'documents',
  'notifications',
  'project_ledgers',
  'material_inventory',
  'houses',
  'contracts',
  'contract_payments',
  'construction_expenses',
  'construction_tasks',
  'contract_reports',
  'report_receipts'
].map((k) => 'skyworld_admin_' + k);

const MANAGER_ALLOWED_KEYS = [
  'projects',
  'customers',
  'employees',
  'finance',
  'documents',
  'notifications',
  'project_ledgers',
  'material_inventory',
  'houses',
  'contracts',
  'contract_payments',
  'construction_expenses',
  'construction_tasks',
  'contract_reports',
  'report_receipts'
].map((k) => 'skyworld_admin_' + k);

const STAFF_ALLOWED_KEYS = [
  'projects',
  'documents',
  'notifications',
  'material_inventory',
  'houses',
  'construction_tasks'
].map((k) => 'skyworld_admin_' + k);

const revokedTokens = new Set();
const hits = new Map();
const limit = (max) => (req, res, next) => {
  const k = req.ip + req.path;
  const now = Date.now();
  const list = (hits.get(k) || []).filter((t) => now - t < 600000);
  if (list.length >= max) return res.status(429).json({ error: 'Too many requests' });
  hits.set(k, [...list, now]);
  next();
};

function getTokenSecret() {
  return process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || db.auth?.hash || 'skyworld-session-secret';
}

function signSessionToken(user) {
  const payload = {
    exp: Date.now() + 8 * 3600000,
    tv: Number(db.tokenVersion) || 1,
    user
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function extractToken(req) {
  const authHeader = String(req.get('authorization') || '').trim();
  const fallbackHeader = String(req.get('x-auth-token') || '').trim();
  const raw = authHeader || fallbackHeader;
  if (!raw) return '';
  if (raw.toLowerCase().startsWith('bearer ')) return raw.slice(7).trim();
  return raw;
}

function getSession(req) {
  const token = extractToken(req);
  if (!token || revokedTokens.has(token)) return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || !payload.user || Number(payload.exp) <= Date.now()) return null;
    if (Number(payload.tv || 1) !== (Number(db.tokenVersion) || 1)) return null;
    if (payload.user.id !== 'admin') {
      const found = (db.users || []).find((u) => u.id === payload.user.id);
      if (!found || found.active === false) return null;
      return {
        exp: payload.exp,
        user: {
          id: found.id,
          username: found.username,
          name: found.name,
          role: found.role,
          department: found.department || ''
        }
      };
    }
    return { exp: payload.exp, user: payload.user };
  } catch {
    return null;
  }
}

const requireAuth = (req, res, next) => {
  const sess = getSession(req);
  if (!sess) return res.status(401).json({ error: 'Unauthorized' });
  req.user = sess.user;
  next();
};

const requireAdminOrManager = (req, res, next) => {
  const sess = getSession(req);
  if (!sess) return res.status(401).json({ error: 'Unauthorized' });
  if (sess.user.role !== 'admin' && sess.user.role !== 'manager') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  req.user = sess.user;
  next();
};

const requireAdmin = (req, res, next) => {
  const sess = getSession(req);
  if (!sess) return res.status(401).json({ error: 'Unauthorized' });
  if (sess.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  req.user = sess.user;
  next();
};

const sanitizeUser = (u) => ({
  id: u.id,
  username: u.username,
  name: u.name,
  role: u.role,
  department: u.department || '',
  active: u.active !== false,
  createdAt: u.createdAt || ''
});

const esc = (s) =>
  String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

async function notifyTelegram(q) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return;
  const text =
    `🏠 <b>សំណើសុំសម្រង់តម្លៃថ្មី</b>\n` +
    `👤 ${esc(q.client_name)}\n📞 ${esc(q.phone)}\n` +
    `🏗 ${esc(q.project_type)}\n💰 $${q.budget_usd}\n📍 ${esc(q.location)}\n📅 ${q.date}`;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' })
    });
    if (!r.ok) console.error('Telegram error', r.status, await r.text());
  } catch (e) {
    console.error('Telegram failed:', e.message);
  }
}

const app = express();
app.set('trust proxy', 1);
const small = express.json({ limit: '20kb' });
const big = express.json({ limit: '15mb' });

app.post('/api/login', limit(40), small, (req, res) => {
  const usernameInput = String(req.body?.username || '').trim().toLowerCase();
  const passwordInput = String(req.body?.password || '');
  if (!passwordInput) {
    return res.status(400).json({ error: 'Password required' });
  }

  let authUser = null;

  if (!usernameInput || usernameInput === 'admin') {
    const envAdminPass = process.env.ADMIN_PASSWORD;
    const matchesEnv = Boolean(envAdminPass) && safeEqual(passwordInput, envAdminPass);
    const matchesDb =
      Boolean(db.auth?.salt && db.auth?.hash) &&
      safeEqual(hash(passwordInput, db.auth.salt), db.auth.hash);

    if (!matchesEnv && !matchesDb) {
      return res.status(401).json({ error: 'Wrong password' });
    }
    authUser = {
      id: 'admin',
      username: 'admin',
      name: 'Skyworld Admin',
      role: 'admin',
      department: 'Executive'
    };
  } else {
    const found = (db.users || []).find(
      (u) => String(u.username || '').toLowerCase() === usernameInput
    );
    if (!found || found.active === false) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const inputHash = hash(passwordInput, found.salt);
    const ok = safeEqual(inputHash, found.hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    authUser = {
      id: found.id,
      username: found.username,
      name: found.name,
      role: found.role,
      department: found.department || ''
    };
  }

  const token = signSessionToken(authUser);
  res.json({ token, user: authUser });
});

app.post('/api/logout', (req, res) => {
  const token = extractToken(req);
  if (token) revokedTokens.add(token);
  res.json({ ok: true });
});

app.get('/api/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.put('/api/password', requireAdmin, small, (req, res) => {
  const p = String(req.body?.password || '');
  if (p.length < 8) return res.status(400).json({ error: 'Min 8 characters' });
  db.tokenVersion = (Number(db.tokenVersion) || 1) + 1;
  setPassword(p);
  res.json({ ok: true });
});

// Manager & Staff User Accounts Management
app.get('/api/users', requireAdminOrManager, (req, res) => {
  res.json((db.users || []).map(sanitizeUser));
});

app.post('/api/users', requireAdminOrManager, small, (req, res) => {
  const b = req.body || {};
  const username = String(b.username || '').trim().toLowerCase();
  const name = String(b.name || '').trim().slice(0, 80);
  const password = String(b.password || '');
  const role = b.role === 'manager' ? 'manager' : b.role === 'staff' ? 'staff' : '';
  const department = String(b.department || '').trim().slice(0, 60);

  if (!/^[a-z0-9._-]{3,32}$/.test(username) || username === 'admin') {
    return res.status(400).json({ error: 'Username must be 3-32 valid characters (letters, numbers, ., _, -)' });
  }
  if (!name) return res.status(400).json({ error: 'Name is required' });
  if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
  if (!role) return res.status(400).json({ error: 'Role must be manager or staff' });
  if (req.user.role === 'manager' && role !== 'staff') {
    return res.status(403).json({ error: 'Managers can only create staff accounts' });
  }
  if ((db.users || []).some((u) => u.username.toLowerCase() === username)) {
    return res.status(409).json({ error: 'Username already exists' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const userObj = {
    id: crypto.randomUUID(),
    username,
    name,
    role,
    department,
    active: true,
    salt,
    hash: hash(password, salt),
    createdAt: new Date().toISOString().slice(0, 10)
  };
  db.users = [userObj, ...(db.users || [])];
  save();
  res.status(201).json(sanitizeUser(userObj));
});

app.put('/api/users/:id', requireAdminOrManager, small, (req, res) => {
  const idx = (db.users || []).findIndex((u) => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found' });

  const existing = db.users[idx];
  if (req.user.role === 'manager' && existing.role !== 'staff') {
    return res.status(403).json({ error: 'Managers can only modify staff accounts' });
  }

  const b = req.body || {};
  const next = { ...existing };
  if (typeof b.name === 'string' && b.name.trim()) next.name = b.name.trim().slice(0, 80);
  if (typeof b.department === 'string') next.department = b.department.trim().slice(0, 60);
  if (typeof b.active === 'boolean') next.active = b.active;
  if (b.role === 'manager' || b.role === 'staff') {
    if (req.user.role !== 'admin' && b.role !== 'staff') {
      return res.status(403).json({ error: 'Only Admin can assign Manager role' });
    }
    next.role = b.role;
  }
  if (typeof b.password === 'string' && b.password.length > 0) {
    if (b.password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }
    const salt = crypto.randomBytes(16).toString('hex');
    next.salt = salt;
    next.hash = hash(b.password, salt);
  }

  db.users[idx] = next;
  save();
  res.json(sanitizeUser(next));
});

app.delete('/api/users/:id', requireAdminOrManager, (req, res) => {
  const existing = (db.users || []).find((u) => u.id === req.params.id);
  if (!existing) return res.status(404).json({ error: 'User not found' });
  if (req.user.role === 'manager' && existing.role !== 'staff') {
    return res.status(403).json({ error: 'Managers can only delete staff accounts' });
  }
  db.users = (db.users || []).filter((u) => u.id !== req.params.id);
  save();
  res.json({ ok: true });
});

app.get('/api/data', (req, res) => res.json(db.data));

app.put('/api/data/:key', requireAuth, big, (req, res) => {
  const key = req.params.key;
  if (!KEYS.includes(key)) return res.sendStatus(404);
  if (req.user.role === 'manager' && !MANAGER_ALLOWED_KEYS.includes(key)) {
    return res.status(403).json({ error: 'Managers cannot modify this section' });
  }
  if (req.user.role === 'staff' && !STAFF_ALLOWED_KEYS.includes(key)) {
    return res.status(403).json({ error: 'Staff cannot modify this section' });
  }
  db.data[key] = req.body.value;
  save();
  res.json({ ok: true });
});

app.delete('/api/data', requireAdmin, (req, res) => {
  db.data = {};
  save();
  res.json({ ok: true });
});

const DEFAULT_TRACK_STAGES = [
  { id: 'design', name: 'ការរចនាប្លង់ & វាស់វែងដី', enName: 'Design & Site Survey', status: 'មិនទាន់ធ្វើ' },
  { id: 'contract', name: 'ចុះកិច្ចសន្យា & កក់ប្រាក់', enName: 'Contract & Deposit', status: 'មិនទាន់ធ្វើ' },
  { id: 'foundation', name: 'គ្រឹះ & បេតុងក្រោមដី', enName: 'Foundation & Footing', status: 'មិនទាន់ធ្វើ' },
  { id: 'structure', name: 'គ្រឿងបង្គុំបេតុង សសរ & ធ្នឹម', enName: 'Structure, Columns & Beams', status: 'មិនទាន់ធ្វើ' },
  { id: 'walls_roof', name: 'រៀបឥដ្ឋ ជញ្ជាំង & ដំបូល', enName: 'Brickwork, Walls & Roof', status: 'មិនទាន់ធ្វើ' },
  { id: 'mep', name: 'តបណ្តាញទឹក-ភ្លើង (MEP)', enName: 'Plumbing & Electrical', status: 'មិនទាន់ធ្វើ' },
  { id: 'finishing', name: 'បូក បៀក ការ៉ូ & លាបថ្នាំ', enName: 'Plastering, Tiles & Painting', status: 'មិនទាន់ធ្វើ' },
  { id: 'handover', name: 'ប្រគល់ផ្ទះ & ពិនិត្យចុងក្រោយ', enName: 'Final Inspection & Handover', status: 'មិនទាន់ធ្វើ' }
];

function createTrackingCode(existingQuotes) {
  const year = new Date().getFullYear();
  const used = new Set(
    (existingQuotes || []).map((q) => String(q?.trackingCode || '').toUpperCase())
  );
  for (let i = 0; i < 40; i++) {
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const code = `SW-${year}-${rand}`;
    if (!used.has(code)) return code;
  }
  return `SW-${year}-${String(Date.now()).slice(-4)}`;
}

function buildPublicTrackPayload(q) {
  const houses = Array.isArray(db.data?.skyworld_admin_houses)
    ? db.data.skyworld_admin_houses
    : [];
  const tasks = Array.isArray(db.data?.skyworld_admin_construction_tasks)
    ? db.data.skyworld_admin_construction_tasks
    : [];

  const linkedCode = String(q.linkedHouseCode || '').trim();
  const linkedHouse = linkedCode
    ? houses.find((h) => String(h.houseCode || '').toUpperCase() === linkedCode.toUpperCase())
    : null;
  const linkedTasks = linkedHouse
    ? tasks.filter((t) => String(t.houseCode || '').toUpperCase() === linkedCode.toUpperCase())
    : [];

  const stages =
    linkedTasks.length > 0
      ? linkedTasks.map((t, idx) => ({
          id: String(t.id || t.taskCode || idx),
          name: String(t.phaseName || t.taskCode || 'ការងារសាងសង់'),
          enName: t.assignedTeam ? `Team: ${t.assignedTeam}` : '',
          status:
            t.status === 'រួចរាល់'
              ? 'រួចរាល់'
              : t.status === 'កំពុងធ្វើ'
              ? 'កំពុងធ្វើ'
              : 'មិនទាន់ធ្វើ',
          completionPct: Number(t.completionPct || 0),
          note: String(t.notes || '')
        }))
      : Array.isArray(q.stages) && q.stages.length > 0
      ? q.stages
      : DEFAULT_TRACK_STAGES.map((s) => ({ ...s }));

  const doneCount = stages.filter((s) => s.status === 'រួចរាល់').length;
  const inProgressCount = stages.filter((s) => s.status === 'កំពុងធ្វើ').length;
  const progressPct =
    linkedTasks.length > 0
      ? Math.round(
          linkedTasks.reduce((sum, t) => sum + Number(t.completionPct || 0), 0) /
            linkedTasks.length
        )
      : stages.length > 0
      ? Math.round(((doneCount + inProgressCount * 0.4) / stages.length) * 100)
      : 0;

  return {
    trackingCode: String(q.trackingCode || ''),
    clientName: String(q.client_name || ''),
    projectType: String(q.project_type || ''),
    location: String(q.location || ''),
    budgetUsd: Number(q.budget_usd) || 0,
    status: String(q.status || 'Pending'),
    date: String(q.date || ''),
    progressNote: String(q.progressNote || ''),
    linkedHouse: linkedHouse
      ? {
          houseCode: linkedHouse.houseCode,
          houseName: linkedHouse.houseName,
          buildStatus: linkedHouse.buildStatus,
          zone: linkedHouse.zone,
          lotNo: linkedHouse.lotNo,
          targetEndDate: linkedHouse.targetEndDate
        }
      : null,
    progressPct: Math.max(0, Math.min(100, progressPct)),
    completedItems: stages.filter((s) => s.status === 'រួចរាល់'),
    inProgressItems: stages.filter((s) => s.status === 'កំពុងធ្វើ'),
    missingItems: stages.filter((s) => s.status !== 'រួចរាល់'),
    stages
  };
}

app.post('/api/quotes', limit(15), small, (req, res) => {
  const t = (v) => String(v ?? '').slice(0, 120);
  const b = req.body || {};
  if (!t(b.client_name) || !t(b.phone))
    return res.status(400).json({ error: 'Name and phone required' });
  const trackingCode = createTrackingCode(db.quotes);
  const row = {
    id: Date.now(),
    trackingCode,
    client_name: t(b.client_name),
    phone: t(b.phone),
    project_type: t(b.project_type),
    budget_usd: Number(b.budget_usd) || 0,
    location: t(b.location),
    status: 'Pending',
    date: new Date().toISOString().slice(0, 10),
    progressNote: '',
    linkedHouseCode: '',
    stages: DEFAULT_TRACK_STAGES.map((s) => ({ ...s }))
  };
  db.quotes = [row, ...(db.quotes || [])];
  save();
  res.status(201).json(row);
  notifyTelegram(row);
});

app.get('/api/track/:code', (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  if (!code || code.length < 4) {
    return res.status(400).json({ error: 'Invalid tracking code' });
  }
  const found = (db.quotes || []).find(
    (q) => String(q?.trackingCode || '').trim().toUpperCase() === code
  );
  if (!found) {
    return res.status(404).json({ error: 'រកមិនឃើញលេខកូដនេះទេ (Tracking code not found)' });
  }
  res.json(buildPublicTrackPayload(found));
});

app.get('/api/quotes', requireAuth, (req, res) => res.json(db.quotes || []));

app.put('/api/quotes', requireAdminOrManager, big, (req, res) => {
  db.quotes = req.body.value;
  save();
  res.json({ ok: true });
});

if (process.env.NODE_ENV === 'production') {
  const distDir = path.join(rootDir, 'dist');
  app.use(express.static(distDir));
  app.use((req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    root: rootDir,
    server: { middlewareMode: true, hmr: false },
    appType: 'spa'
  });
  app.use(vite.middlewares);
}

const port = Number(process.env.PORT) || 3000;
app.listen(port, '0.0.0.0', () => console.log(`Skyworld server ready on http://0.0.0.0:${port}`));