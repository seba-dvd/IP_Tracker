/* main.jsx - punctul de pornire: afiseaza <App /> in elementul #root (M v2.0.0) */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // inaintea componentelor, ca stilurile lor sa aiba prioritate
import App from './App';

// M v2.0.0: porneste React in #root; StrictMode cauta in dezvoltare efectele fara curatare
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
