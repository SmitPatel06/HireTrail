import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';
import App from './App.jsx';
import {MotionConfig} from "motion/react";
import { ToastProvider } from './context/ToastContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <AuthProvider>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <App />
          </ToastProvider>
        </MotionConfig>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
