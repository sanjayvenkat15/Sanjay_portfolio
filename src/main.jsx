import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/animations.css';

// StrictMode is intentionally omitted: it double-invokes effects in dev,
// which conflicts with GSAP timelines (e.g. the preloader counter and hero
// intro would run twice). Production behaviour is unaffected.
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
