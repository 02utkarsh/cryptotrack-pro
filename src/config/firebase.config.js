// src/config/firebase.config.js
// ─────────────────────────────────────────────────────────────────────────────
// Replace the .env values with your actual Firebase project credentials.
// Get them from: https://console.firebase.google.com → Project Settings → Your Apps
// ─────────────────────────────────────────────────────────────────────────────

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAy-HrYgSDxFi_U8j9xyzMFWySPaN0jQRY",
  authDomain: "cryptotracker-18310.firebaseapp.com",
  projectId: "cryptotracker-18310",
  storageBucket: "cryptotracker-18310.firebasestorage.app",
  messagingSenderId: "519512050079",
  appId: "1:519512050079:web:54661812b09ae3363f55aa",
  measurementId: "G-GQ52FHR31P"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
