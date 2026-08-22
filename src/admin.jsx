import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AdminPanel from './components/AdminPanel';

createRoot(document.getElementById('admin-root')).render(
  <StrictMode>
    <AdminPanel />
  </StrictMode>,
);
