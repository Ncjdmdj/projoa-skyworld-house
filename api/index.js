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
  'notifications'
].map((k) => 'skyworld_admin_' + k);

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
      if (rows.length === 0 && process.env.ADMIN_PASSWORD) {
        const salt = crypto.randomBytes(16).toString('hex');
        const hash = crypto.scryptSync(process.env.ADMIN_PASSWORD, salt, 32).toString('hex');
        await pool.query("INSERT INTO skyworld_kv (k, v) VALUES ('auth', $1)", [
          JSON.stringify({ salt, hash })
        ]);
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

const SECRET = process.env.ADMIN_PASSWORD || 'skyworld-fallback-secret';
function signToken(exp) {
  const sig = crypto.createHmac('sha256', SECRET).update(String(exp)).digest('hex');
  return `${exp}.${sig}`;
}

function verifyToken(token = '') {
  const [exp, sig] = String(token).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(exp).digest('hex');
  return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

const admin = (req, res, next) =>
  verifyToken(req.get('authorization')) ? next() : res.status(401).json({ error: 'Unauthorized' });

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
    const { rows } = await pool.query("SELECT v FROM skyworld_kv WHERE k = 'auth'");
    const auth = rows[0]?.v;
    if (!auth) return res.status(500).json({ error: 'ADMIN_PASSWORD not configured' });

    const inputHash = crypto.scryptSync(String(req.body?.password || ''), auth.salt, 32).toString('hex');
    const ok = crypto.timingSafeEqual(Buffer.from(inputHash), Buffer.from(auth.hash));
    if (!ok) return res.status(401).json({ error: 'Wrong password' });

    const token = signToken(Date.now() + 8 * 3600000);
    res.json({ token });
  } catch (e) {
    console.error('LOGIN ERROR:', e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/password', admin, small, async (req, res) => {
  try {
    await initDb();
    const p = String(req.body?.password || '');
    if (p.length < 8) return res.status(400).json({ error: 'Min 8 characters' });
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(p, salt, 32).toString('hex');
    await pool.query(
      "INSERT INTO skyworld_kv (k, v) VALUES ('auth', $1) ON CONFLICT (k) DO UPDATE SET v = $1",
      [JSON.stringify({ salt, hash })]
    );
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/data', async (req, res) => {
  try {
    await initDb();
    const { rows } = await pool.query("SELECT k, v FROM skyworld_kv WHERE k != 'auth'");
    const out = {};
    for (const r of rows) out[r.k] = r.v;
    res.json(out);
  } catch (e) {
    console.error('DATA ERROR:', e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/data/:key', admin, big, async (req, res) => {
  try {
    await initDb();
    if (!KEYS.includes(req.params.key)) return res.sendStatus(404);
    await pool.query(
      'INSERT INTO skyworld_kv (k, v) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET v = $2',
      [req.params.key, JSON.stringify(req.body.value)]
    );
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/data', admin, async (req, res) => {
  try {
    await initDb();
    await pool.query("DELETE FROM skyworld_kv WHERE k != 'auth'");
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/quotes', small, async (req, res) => {
  try {
    await initDb();
    const t = (v) => String(v ?? '').slice(0, 120);
    const b = req.body || {};
    if (!t(b.client_name) || !t(b.phone)) return res.status(400).json({ error: 'Name and phone required' });
    const row = {
      id: Date.now(),
      client_name: t(b.client_name),
      phone: t(b.phone),
      project_type: t(b.project_type),
      budget_usd: Number(b.budget_usd) || 0,
      location: t(b.location),
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10)
    };
    await pool.query(
      'INSERT INTO skyworld_quotes (id, client_name, phone, project_type, budget_usd, location, status, date) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
      [row.id, row.client_name, row.phone, row.project_type, row.budget_usd, row.location, row.status, row.date]
    );
    res.status(201).json(row);
    notifyTelegram(row);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/quotes', admin, async (req, res) => {
  try {
    await initDb();
    const { rows } = await pool.query('SELECT * FROM skyworld_quotes ORDER BY id DESC');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/quotes', admin, big, async (req, res) => {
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