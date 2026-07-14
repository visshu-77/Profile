import React from 'react';
import ReactDOM from 'react-dom/client';

import './index.css';

import App from './App';
import "./styles/variables.css";
import "./styles/global.css";

import { ThemeProvider } from './context/ThemeContext';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </ThemeProvider>
);
