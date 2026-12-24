import express from 'express';
import crypto from 'node:crypto';
import pg from 'pg';

const { Pool } = pg;

const rawUrl =
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.DATABASE_URL ||
  '';

const connStr = rawUrl.replace(/([?&])sslmode=[^&]+(&|$)/, '$1').replace(/[?&]$/, '');

let pool;
if (connStr) {
  try {
    pool = new Pool({
      connectionString: connStr,
      ssl: { rejectUnauthorized: false }
    });
  } catch {
    console.warn('[AI Studio] PostgreSQL not connected — mock active');
    pool = {
      query: async () => ({ rows: [] }),
      connect: async () => ({ query: async () => ({ rows: [] }), release: () => {} })
    };
  }
} else {
  console.warn('[AI Studio] POSTGRES_URL not set — PostgreSQL mock active');
  pool = {
    query: async () => ({ rows: [] }),
    connect: async () => ({ query: async () => ({ rows: [] }), release: () => {} })
  };
}

const app = express();
const small = express.json({ limit: '20kb' });
const big = express.json({ limit: '15mb' });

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

const hash = (p, salt) => crypto.scryptSync(String(p), salt, 32).toString('hex');
const safeEqual = (a, b) => {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

let initPromise = null;
function initDb() {
  if (!connStr) {
    return Promise.resolve();
  }
  if (!initPromise) {
    initPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS skyworld_kv (
          k TEXT PRIMARY KEY,
          v JSONB NOT NULL
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS skyworld_quotes (
          id BIGINT PRIMARY KEY,
          client_name TEXT,
          phone TEXT,
          project_type TEXT,
          budget_usd NUMERIC,
          location TEXT,
          status TEXT,
          date TEXT
        );
      `);
      const { rows } = await pool.query("SELECT v FROM skyworld_kv WHERE k = 'auth'");
      if (rows.length === 0) {
        const initialPassword = process.env.ADMIN_PASSWORD || 'skyworld123';
        const salt = crypto.randomBytes(16).toString('hex');
        await pool.query("INSERT INTO skyworld_kv (k, v) VALUES ('auth', $1)", [
          JSON.stringify({ salt, hash: hash(initialPassword, salt) })
        ]);
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

const SECRET = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || 'skyworld-fallback-secret';

function signToken(user) {
  const payload = { exp: Date.now() + 8 * 3600000, user };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(encoded).digest('base64url');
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
  if (!token) return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', SECRET).update(encoded).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || !payload.user || Number(payload.exp) <= Date.now()) return null;
    return payload;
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

async function loadUsers() {
  if (!connStr) return [];
  const { rows } = await pool.query("SELECT v FROM skyworld_kv WHERE k = 'users'");
  return Array.isArray(rows[0]?.v) ? rows[0].v : [];
}

async function saveUsers(users) {
  if (!connStr) return;
  await pool.query(
    "INSERT INTO skyworld_kv (k, v) VALUES ('users', $1) ON CONFLICT (k) DO UPDATE SET v = $1",
    [JSON.stringify(users)]
  );
}

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
async function notifyTelegram(q) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return;
  const text =
    `🏠 <b>សំណើសុំសម្រង់តម្លៃថ្មី</b>\n` +
    `👤 ${esc(q.client_name)}\n📞 ${esc(q.phone)}\n` +
    `🏗 ${esc(q.project_type)}\n💰 $${q.budget_usd}\n📍 ${esc(q.location)}\n📅 ${q.date}`;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' })
  }).catch(() => {});
}

app.post('/api/login', small, async (req, res) => {
  try {
    await initDb();
    const usernameInput = String(req.body?.username || '').trim().toLowerCase();
    const passwordInput = String(req.body?.password || '');
    if (!passwordInput) {
      return res.status(400).json({ error: 'Password required' });
    }

    let authUser = null;

    if (!usernameInput || usernameInput === 'admin') {
      const envAdminPass = process.env.ADMIN_PASSWORD;
      const matchesEnv = Boolean(envAdminPass) && safeEqual(passwordInput, envAdminPass);
      let matchesDb = false;
      if (connStr) {
        const { rows } = await pool.query("SELECT v FROM skyworld_kv WHERE k = 'auth'");
        const auth = rows[0]?.v;
        if (auth?.salt && auth?.hash) {
          matchesDb = safeEqual(hash(passwordInput, auth.salt), auth.hash);
        }
      } else if (!envAdminPass) {
        matchesDb = safeEqual(passwordInput, 'skyworld123');
      }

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
      const users = await loadUsers();
      const found = users.find((u) => String(u.username || '').toLowerCase() === usernameInput);
      if (!found || found.active === false) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }
      if (!safeEqual(hash(passwordInput, found.salt), found.hash)) {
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

    const token = signToken(authUser);
    res.json({ token, user: authUser });
  } catch (e) {
    console.error('LOGIN ERROR:', e);
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/logout', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

app.put('/api/password', requireAdmin, small, async (req, res) => {
  try {
    await initDb();
    const p = String(req.body?.password || '');
    if (p.length < 8) return res.status(400).json({ error: 'Min 8 characters' });
    const salt = crypto.randomBytes(16).toString('hex');
    await pool.query(
      "INSERT INTO skyworld_kv (k, v) VALUES ('auth', $1) ON CONFLICT (k) DO UPDATE SET v = $1",
      [JSON.stringify({ salt, hash: hash(p, salt) })]
    );
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/users', requireAdminOrManager, async (req, res) => {
  try {
    await initDb();
    const users = await loadUsers();
    res.json(users.map(sanitizeUser));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/users', requireAdminOrManager, small, async (req, res) => {
  try {
    await initDb();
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

    const users = await loadUsers();
    if (users.some((u) => u.username.toLowerCase() === username)) {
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
    await saveUsers([userObj, ...users]);
    res.status(201).json(sanitizeUser(userObj));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/users/:id', requireAdminOrManager, small, async (req, res) => {
  try {
    await initDb();
    const users = await loadUsers();
    const idx = users.findIndex((u) => u.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'User not found' });

    const existing = users[idx];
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

    users[idx] = next;
    await saveUsers(users);
    res.json(sanitizeUser(next));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/users/:id', requireAdminOrManager, async (req, res) => {
  try {
    await initDb();
    const users = await loadUsers();
    const existing = users.find((u) => u.id === req.params.id);
    if (!existing) return res.status(404).json({ error: 'User not found' });
    if (req.user.role === 'manager' && existing.role !== 'staff') {
      return res.status(403).json({ error: 'Managers can only delete staff accounts' });
    }
    await saveUsers(users.filter((u) => u.id !== req.params.id));
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/data', async (req, res) => {
  try {
    await initDb();
    const { rows } = await pool.query("SELECT k, v FROM skyworld_kv WHERE k NOT IN ('auth', 'users')");
    const out = {};
    for (const r of rows) out[r.k] = r.v;
    res.json(out);
  } catch (e) {
    console.error('DATA ERROR:', e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/data/:key', requireAuth, big, async (req, res) => {
  try {
    await initDb();
    const key = req.params.key;
    if (!KEYS.includes(key)) return res.sendStatus(404);
    if (req.user.role === 'manager' && !MANAGER_ALLOWED_KEYS.includes(key)) {
      return res.status(403).json({ error: 'Managers cannot modify this section' });
    }
    if (req.user.role === 'staff' && !STAFF_ALLOWED_KEYS.includes(key)) {
      return res.status(403).json({ error: 'Staff cannot modify this section' });
    }
    await pool.query(
      'INSERT INTO skyworld_kv (k, v) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET v = $2',
      [key, JSON.stringify(req.body.value)]
    );
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/data', requireAdmin, async (req, res) => {
  try {
    await initDb();
    await pool.query("DELETE FROM skyworld_kv WHERE k NOT IN ('auth', 'users')");
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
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
  const used = new Set((existingQuotes || []).map((q) => String(q?.trackingCode || '').toUpperCase()));
  for (let i = 0; i < 40; i++) {
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const code = `SW-${year}-${rand}`;
    if (!used.has(code)) return code;
  }
  return `SW-${year}-${String(Date.now()).slice(-4)}`;
}

app.post('/api/quotes', small, async (req, res) => {
  try {
    await initDb();
    const t = (v) => String(v ?? '').slice(0, 120);
    const b = req.body || {};
    if (!t(b.client_name) || !t(b.phone)) return res.status(400).json({ error: 'Name and phone required' });
    const trackingCode = createTrackingCode([]);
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
    await pool.query(
      'INSERT INTO skyworld_quotes (id, client_name, phone, project_type, budget_usd, location, status, date) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
      [row.id, row.client_name, row.phone, row.project_type, row.budget_usd, row.location, row.status, row.date]
    );
    await pool.query(
      "INSERT INTO skyworld_kv (k, v) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET v = $2",
      [`skyworld_track_${trackingCode}`, JSON.stringify(row)]
    );
    res.status(201).json(row);
    notifyTelegram(row);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/track/:code', async (req, res) => {
  try {
    await initDb();
    const code = String(req.params.code || '').trim().toUpperCase();
    if (!code || code.length < 4) return res.status(400).json({ error: 'Invalid tracking code' });
    const { rows } = await pool.query('SELECT v FROM skyworld_kv WHERE k = $1', [`skyworld_track_${code}`]);
    const q = rows[0]?.v;
    if (!q) return res.status(404).json({ error: 'រកមិនឃើញលេខកូដនេះទេ (Tracking code not found)' });
    const stages = Array.isArray(q.stages) && q.stages.length > 0 ? q.stages : DEFAULT_TRACK_STAGES;
    const done = stages.filter((s) => s.status === 'រួចរាល់').length;
    const inProg = stages.filter((s) => s.status === 'កំពុងធ្វើ').length;
    res.json({
      trackingCode: code,
      clientName: String(q.client_name || ''),
      projectType: String(q.project_type || ''),
      location: String(q.location || ''),
      budgetUsd: Number(q.budget_usd) || 0,
      status: String(q.status || 'Pending'),
      date: String(q.date || ''),
      progressNote: String(q.progressNote || ''),
      linkedHouse: null,
      progressPct: stages.length > 0 ? Math.round(((done + inProg * 0.4) / stages.length) * 100) : 0,
      completedItems: stages.filter((s) => s.status === 'រួចរាល់'),
      inProgressItems: stages.filter((s) => s.status === 'កំពុងធ្វើ'),
      missingItems: stages.filter((s) => s.status !== 'រួចរាល់'),
      stages
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/quotes', requireAuth, async (req, res) => {
  try {
    await initDb();
    const { rows } = await pool.query('SELECT * FROM skyworld_quotes ORDER BY id DESC');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/quotes', requireAdminOrManager, big, async (req, res) => {
  try {
    await initDb();
    const list = Array.isArray(req.body.value) ? req.body.value : [];
    await pool.query('DELETE FROM skyworld_quotes');
    for (const r of list) {
      await pool.query(
        'INSERT INTO skyworld_quotes (id, client_name, phone, project_type, budget_usd, location, status, date) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
        [r.id, r.client_name, r.phone, r.project_type, r.budget_usd, r.location, r.status, r.date || '']
      );
    }
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default app;