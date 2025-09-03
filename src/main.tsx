import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  // ✅ REMOVED StrictMode to prevent double API calls in development
  <App />
);