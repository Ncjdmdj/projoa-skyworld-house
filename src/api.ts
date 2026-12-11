const TOKEN = 'skyworld_token';
const QUOTES = 'skyworld_admin_quotes';

export async function api(path: string, method = 'GET', body?: unknown) {
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: sessionStorage.getItem(TOKEN) || '' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (res.status === 401 && path !== '/login') {
    sessionStorage.removeItem(TOKEN);
    sessionStorage.removeItem('skyworld_admin_auth');
    location.reload();
  }
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

export async function login(password: string) {
  const { token } = await api('/login', 'POST', { password });
  sessionStorage.setItem(TOKEN, token);
}

export async function hydrate(isAdmin: boolean) {
  const data = await api('/data');
  for (const [k, v] of Object.entries(data)) localStorage.setItem(k, JSON.stringify(v));
  localStorage.removeItem(QUOTES);
  if (isAdmin && sessionStorage.getItem(TOKEN)) localStorage.setItem(QUOTES, JSON.stringify(await api('/quotes')));
}

export function push(key: string, value: unknown) {
  const path = key === QUOTES ? '/quotes' : '/data/' + key;
  api(path, 'PUT', { value }).catch((e) => console.warn('Server save failed:', e.message));
}
