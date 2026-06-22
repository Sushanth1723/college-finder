import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Global Context Providers
import { AuthProvider } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';

// The entry point mounts the App component into the #root element in index.html
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Global state providers wrap the application to share data across the tree */}
    <AuthProvider>
      <CompareProvider>
        <App />
      </CompareProvider>
    </AuthProvider>
  </React.StrictMode>
);
