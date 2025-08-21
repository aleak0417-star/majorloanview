// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "loanview-8n3ln",
  appId: "1:775219495700:web:edd4ff248e0420a303f801",
  storageBucket: "loanview-8n3ln.firebasestorage.app",
  apiKey: "AIzaSyDZbu7qGnxdekVwDTcrh0e_ueFzxPB7TxM",
  authDomain: "loanview-8n3ln.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "775219495700"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);


export { db, auth };
