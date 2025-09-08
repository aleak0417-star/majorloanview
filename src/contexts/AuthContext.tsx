// src/contexts/AuthContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, type Auth, type User } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig, isFirebaseConfigValid } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';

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
  configValid: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<FirebaseServices | null>(null);
  const [configValid, setConfigValid] = useState(false);

  useEffect(() => {
    // This effect runs only on the client
    if (typeof window !== 'undefined') {
      const valid = isFirebaseConfigValid();
      setConfigValid(valid);

      if (valid) {
        console.log("Firebase config is valid. Initializing Firebase...");
        
        const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        const auth = getAuth(app);
        const db = getFirestore(app);
        const googleProvider = new GoogleAuthProvider();
        
        setServices({ app, auth, db, googleProvider });

        const unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user);
          setLoading(false);
        });
        
        return () => unsubscribe(); // Cleanup subscription
      } else {
        console.error("Firebase configuration is missing or invalid. Please check your .env.local file.");
        setLoading(false);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, services, configValid }}>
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
