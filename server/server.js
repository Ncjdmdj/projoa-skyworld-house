import express from 'express';
import fs from 'node:fs';
import crypto from 'node:crypto';

const FILE = new URL('./db.json', import.meta.url);
const db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { data: {}, quotes: null };
const save = () => fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
const hash = (p, salt) => crypto.scryptSync(p, salt, 32).toString('hex');
const setPassword = (p) => { const salt = crypto.randomBytes(16).toString('hex'); db.auth = { salt, hash: hash(p, salt) }; save(); };
if (!db.auth) {
  if (!process.env.ADMIN_PASSWORD) throw new Error('Set ADMIN_PASSWORD before first start');
  setPassword(process.env.ADMIN_PASSWORD);
}

const KEYS = ['projects', 'rates', 'hero', 'materials', 'services', 'blog', 'about', 'site'].map((k) => 'skyworld_admin_' + k);
const sessions = new Map();
const hits = new Map();
const limit = (max) => (req, res, next) => {
  const k = req.ip + req.path, now = Date.now();
  const list = (hits.get(k) || []).filter((t) => now - t < 600000);
  if (list.length >= max) return res.status(429).json({ error: 'Too many requests' });
  hits.set(k, [...list, now]); next();
};
const admin = (req, res, next) =>
  sessions.get(req.get('authorization')) > Date.now() ? next() : res.status(401).json({ error: 'Unauthorized' });

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
async function notifyTelegram(q) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return console.warn('Telegram not configured');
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
const small = express.json({ limit: '20kb' });
const big = express.json({ limit: '15mb' });

app.post('/api/login', limit(10), small, (req, res) => {
  const ok = crypto.timingSafeEqual(Buffer.from(hash(String(req.body?.password), db.auth.salt)), Buffer.from(db.auth.hash));
  if (!ok) return res.status(401).json({ error: 'Wrong password' });
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + 8 * 3600000);
  res.json({ token });
});
app.put('/api/password', admin, small, (req, res) => {
  const p = String(req.body?.password || '');
  if (p.length < 8) return res.status(400).json({ error: 'Min 8 characters' });
  setPassword(p); sessions.clear(); res.json({ ok: true });
});
app.get('/api/data', (req, res) => res.json(db.data));
app.put('/api/data/:key', admin, big, (req, res) => {
  if (!KEYS.includes(req.params.key)) return res.sendStatus(404);
  db.data[req.params.key] = req.body.value; save(); res.json({ ok: true });
});
app.delete('/api/data', admin, (req, res) => { db.data = {}; save(); res.json({ ok: true }); });

app.post('/api/quotes', limit(5), small, (req, res) => {
  const t = (v) => String(v ?? '').slice(0, 120);
  const b = req.body || {};
  if (!t(b.client_name) || !t(b.phone)) return res.status(400).json({ error: 'Name and phone required' });
  const row = { id: Date.now(), client_name: t(b.client_name), phone: t(b.phone), project_type: t(b.project_type),
    budget_usd: Number(b.budget_usd) || 0, location: t(b.location), status: 'Pending', date: new Date().toISOString().slice(0, 10) };
  db.quotes = [row, ...(db.quotes || [])]; save(); res.status(201).json(row);
  notifyTelegram(row);
});
app.get('/api/quotes', admin, (req, res) => res.json(db.quotes || []));
app.put('/api/quotes', admin, big, (req, res) => { db.quotes = req.body.value; save(); res.json({ ok: true }); });

app.listen(process.env.PORT || 4000, () => console.log('API ready'));