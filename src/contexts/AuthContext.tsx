// src/contexts/AuthContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { type User } from 'firebase/auth';

interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  googleProvider: GoogleAuthProvider;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  services: FirebaseServices | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to check if Firebase config keys are present and not placeholders
const isFirebaseConfigValid = () => {
  const requiredKeys = [
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  ];
  return requiredKeys.every(key => key && !key.startsWith('your-'));
};

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<FirebaseServices | null>(null);
  const [configValid, setConfigValid] = useState(false);

  useEffect(() => {
    // This effect runs only on the client
    if (typeof window !== 'undefined') {
      if (isFirebaseConfigValid()) {
        console.log("Firebase config is valid. Initializing Firebase...");
        const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        const auth = getAuth(app);
        const db = getFirestore(app);
        const googleProvider = new GoogleAuthProvider();
        setServices({ app, auth, db, googleProvider });
        setConfigValid(true);

        const unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user);
          setLoading(false);
        });
        
        return () => unsubscribe(); // Cleanup subscription
      } else {
        console.error("Firebase configuration is missing or invalid. Please check your .env.local file.");
        setConfigValid(false);
        setLoading(false);
      }
    }
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If config is invalid, we can show a message to the user.
  // The login page will handle a more specific message.
  if (!configValid && !loading) {
     // We render children so the login page can show the specific error.
     return (
        <AuthContext.Provider value={{ user: null, loading: false, services: null }}>
          {children}
        </AuthContext.Provider>
     );
  }

  return (
    <AuthContext.Provider value={{ user, loading, services }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
