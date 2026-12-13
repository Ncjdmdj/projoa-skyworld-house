import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './frontend_react_app';
import AdminPanel from './admin/page';
import { hydrate } from './api';

const root = ReactDOM.createRoot(document.getElementById('root')!);

async function render() {
  const isAdmin = window.location.pathname.startsWith('/admin');
  await hydrate(isAdmin).catch((e) => console.error('API unavailable:', e));
  root.render(<React.StrictMode>{isAdmin ? <AdminPanel /> : <App />}</React.StrictMode>);
}

window.addEventListener('popstate', render);
render();
