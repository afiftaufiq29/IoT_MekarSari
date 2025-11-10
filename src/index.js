// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Pertahankan file CSS ini
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);