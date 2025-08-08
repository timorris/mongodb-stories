import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { getEnvValue } from '../config/env.ts';
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = { 
  apiKey: getEnvValue('VITE_FIREBASE'),
  authDomain: getEnvValue('VITE_FIREBASE_AUTHDOMAIN'),
  projectId: getEnvValue('VITE_FIREBASE_PROJECTID'),
  storageBucket: getEnvValue('VITE_FIREBASE_STORAGEBUCKET'),
  messagingSenderId: getEnvValue('VITE_FIREBASE_MESSAGINGSENDERID'),
  appId: getEnvValue('VITE_FIREBASE_APPID')
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
