import type { AuthUser, SystemUser } from './admin/types';

const QUOTES = 'skyworld_admin_quotes';

let memoryToken = '';
let memoryUser: AuthUser | null = null;
let onUnauthorizedCb: (() => void) | null = null;

export function setOnUnauthorized(cb: (() => void) | null) {
  onUnauthorizedCb = cb;
}

export function getAuthUser(): AuthUser | null {
  return memoryUser;
}

export function isAuthenticatedSession(): boolean {
  return Boolean(memoryToken && memoryUser);
}

export async function api(path: string, method = 'GET', body?: unknown) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (memoryToken) {
    headers.Authorization = `Bearer ${memoryToken}`;
  }
  const res = await fetch('/api' + path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  if (res.status === 401 && path !== '/login') {
    memoryToken = '';
    memoryUser = null;
    if (onUnauthorizedCb) onUnauthorizedCb();
  }
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

export async function login(password: string, username = ''): Promise<AuthUser> {
  const { token, user } = await api('/login', 'POST', { username, password });
  memoryToken = token;
  memoryUser = user;
  return user;
}

export async function logout() {
  try {
    if (memoryToken) await api('/logout', 'POST');
  } catch {
    // ignore network errors on logout
  } finally {
    memoryToken = '';
    memoryUser = null;
  }
}

export async function hydrate(isAdmin: boolean) {
  const data = await api('/data');
  for (const [k, v] of Object.entries(data)) localStorage.setItem(k, JSON.stringify(v));
  localStorage.removeItem(QUOTES);
  if (isAdmin && memoryToken) {
    localStorage.setItem(QUOTES, JSON.stringify(await api('/quotes')));
  }
}

export function push(key: string, value: unknown) {
  const path = key === QUOTES ? '/quotes' : '/data/' + key;
  api(path, 'PUT', { value }).catch((e) => console.warn('Server save failed:', e.message));
}

export async function fetchUsers(): Promise<SystemUser[]> {
  return api('/users');
}

export async function createUser(payload: {
  username: string;
  name: string;
  password: string;
  role: 'manager' | 'staff';
  department?: string;
}): Promise<SystemUser> {
  return api('/users', 'POST', payload);
}

export async function updateUser(
  id: string,
  payload: Partial<{
    name: string;
    role: 'manager' | 'staff';
    department: string;
    active: boolean;
    password: string;
  }>
): Promise<SystemUser> {
  return api(`/users/${encodeURIComponent(id)}`, 'PUT', payload);
}

export async function deleteUser(id: string): Promise<{ ok: boolean }> {
  return api(`/users/${encodeURIComponent(id)}`, 'DELETE');
}
