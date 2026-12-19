import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

/**
 * PONTO DE ENTRADA DO REACT (main.jsx)
 *
 * Conceito de React: createRoot conecta a árvore de componentes React (<App />)
 * à <div id="root"> dentro do arquivo index.html.
 * StrictMode ajuda você a encontrar bugs comuns durante os estudos em desenvolvimento.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
