import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { SignupProvider } from './context/SignupContext.jsx';
import './styles/globals.css';
import './styles/components.css';
import './styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SignupProvider>
        <App />
      </SignupProvider>
    </BrowserRouter>
  </React.StrictMode>
);
