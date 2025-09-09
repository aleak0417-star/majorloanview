// src/contexts/AuthContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import app, { isFirebaseConfigValid } from '@/lib/firebase';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, type Auth, type User } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

interface FirebaseServices {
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
  const configValid = isFirebaseConfigValid();

  useEffect(() => {
    if (configValid) {
      const auth = getAuth(app);
      const db = getFirestore(app);
      const googleProvider = new GoogleAuthProvider();
      
      setServices({ auth, db, googleProvider });

      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setLoading(false);
      });
      
      return () => unsubscribe();
    } else {
      console.warn("Firebase configuration is missing or invalid. Auth features will be disabled.");
      setLoading(false);
    }
  }, [configValid]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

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
