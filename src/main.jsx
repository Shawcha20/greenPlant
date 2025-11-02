import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; 
import './app.css';
import { RouterProvider } from 'react-router-dom';

import AuthProvider from './context/AuthProvider.jsx';
import router from './Routes/Router.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);