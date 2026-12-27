import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './pages/constants/App.jsx'
/*const API_BASE = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

if (import.meta.env.PROD && API_BASE) {
  const originalFetch = window.fetch.bind(window);
  window.fetch = (input, options) =>
    originalFetch(
      typeof input === 'string' && input.startsWith('/api/')
        ? API_BASE + input
        : input,
      options
    );
}*/

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
