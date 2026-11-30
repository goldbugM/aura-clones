import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/original.css';
import './styles/critical.css';
import './styles/boot.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
