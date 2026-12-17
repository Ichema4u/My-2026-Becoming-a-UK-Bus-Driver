import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css'; // Links styles.css
import App from './BusDriverYearInReview.jsx'; // Links BusDriverYearInReview.jsx

// Optional: load vanilla JS helpers from script.js if used in a bundler (Vite/CRA)
// import './script.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);