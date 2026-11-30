import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/c2-on-loan-v3.css';
import App from './App.jsx';

// No StrictMode: the engine bundle mounts once.
createRoot(document.getElementById('root')).render(<App />);
