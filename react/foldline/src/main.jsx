import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/fold_1.css';
import './styles/fold_2.css';
import App from './App.jsx';

// No StrictMode: the opaque engine boots once and binds to the document-level nodes.
createRoot(document.getElementById('root')).render(<App />);
