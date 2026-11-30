import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/critical.css';
import './styles/kveld.min.css';
import App from './App.jsx';

// No StrictMode: the engine bundle mounts once and runs one-shot intro timelines.
createRoot(document.getElementById('root')).render(<App />);
