'use client';

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

// --- Config ---
const firebaseConfig = {
  "projectId": "loanview-8n3ln",
  "appId": "1:775219495700:web:edd4ff248e0420a303f801",
  "apiKey": "AIzaSyDZbu7qGnxdekVwDTcrh0e_ueFzxPB7TxM",
  "authDomain": "loanview-8n3ln.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "775219495700"
};

// --- Initialization ---
let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

if (getApps().length > 0) {
  firebaseApp = getApp();
} else {
  try {
    // This will use the Firebase Hosting config on the server
    firebaseApp = initializeApp();
  } catch (e) {
    // Fallback to local config for client-side and local dev
    firebaseApp = initializeApp(firebaseConfig);
  }
}

auth = getAuth(firebaseApp);
firestore = getFirestore(firebaseApp);

// --- Exports ---
export { firebaseApp, auth, firestore };

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';