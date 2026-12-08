import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './frontend_react_app';
import AdminPanel from '../admin/page';

const isAdminRoute = window.location.pathname.startsWith('/admin');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isAdminRoute ? <AdminPanel /> : <App />}
  </React.StrictMode>
);