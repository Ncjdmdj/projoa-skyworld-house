import type { AuthUser, SystemUser } from './admin/types';

const QUOTES = 'skyworld_admin_quotes';
const TOKEN_KEY = 'skyworld_auth_token';
const USER_KEY = 'skyworld_auth_user';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function readSessionToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function readSessionUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function saveSession(token: string, user: AuthUser | null) {
  memoryToken = token;
  memoryUser = user;
  try {
    if (token && user) {
      sessionStorage.setItem(TOKEN_KEY, token);
      sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(USER_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

let memoryToken = readSessionToken();
let memoryUser: AuthUser | null = readSessionUser();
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
    saveSession('', null);
    if (onUnauthorizedCb) onUnauthorizedCb();
  }
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new ApiError(errBody.error || res.statusText, res.status);
  }
  return res.json();
}

export async function login(password: string, username = ''): Promise<AuthUser> {
  const { token, user } = await api('/login', 'POST', { username, password });
  saveSession(token, user);
  return user;
}

export async function logout() {
  try {
    if (memoryToken) await api('/logout', 'POST');
  } catch {
    // ignore network errors on logout
  } finally {
    saveSession('', null);
  }
}

export async function hydrate(isAdmin: boolean) {
  const data = await api('/data');
  for (const [k, v] of Object.entries(data)) localStorage.setItem(k, JSON.stringify(v));
  localStorage.removeItem(QUOTES);
  if (isAdmin && memoryToken) {
    try {
      const me = await api('/me');
      if (me?.user) saveSession(memoryToken, me.user);
      localStorage.setItem(QUOTES, JSON.stringify(await api('/quotes')));
    } catch {
      saveSession('', null);
    }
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
