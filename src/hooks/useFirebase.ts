// src/hooks/useFirebase.ts
"use client";

import { useState, useEffect } from 'react';
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Helper to check if Firebase config keys are present and not placeholders
const isFirebaseConfigValid = () => {
  const valid = (
    !!firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes('your-') &&
    !!firebaseConfig.projectId &&
    !firebaseConfig.projectId.includes('your-')
  );

  if (valid) {
    console.log("Firebase config found and appears valid.");
    console.log("Firebase config (debug) -> apiKey:", firebaseConfig.apiKey ? 'loaded' : 'missing');
    console.log("authDomain:", firebaseConfig.authDomain);
    console.log("projectId:", firebaseConfig.projectId);
  } else {
    console.warn("Firebase configuration is missing or contains placeholder values in .env.local. Firebase services will be unavailable.");
  }
  return valid;
};

interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}

interface UseFirebaseReturn {
    services: FirebaseServices | null;
    configValid: boolean;
}

export function useFirebase(): UseFirebaseReturn {
  const [services, setServices] = useState<FirebaseServices | null>(null);
  const [configValid, setConfigValid] = useState(false);

  useEffect(() => {
    // This effect runs only on the client
    const configIsValid = isFirebaseConfigValid();
    setConfigValid(configIsValid);

    if (configIsValid) {
      if (getApps().length === 0) {
        try {
          const app = initializeApp(firebaseConfig);
          const auth = getAuth(app);
          const db = getFirestore(app);
          setServices({ app, auth, db });
        } catch (error) {
            console.error("Firebase initialization error:", error);
            setServices(null);
        }
      } else {
        const app = getApps()[0];
        const auth = getAuth(app);
        const db = getFirestore(app);
        setServices({ app, auth, db });
      }
    } else {
        setServices(null);
    }
  }, []); // Empty dependency array ensures this runs once on mount on the client

  return { services, configValid };
}
