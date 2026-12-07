import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { GuiaApp } from './GuiaApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GuiaApp />
  </StrictMode>
);
