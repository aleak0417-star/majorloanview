// src/app/login/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider
} from "firebase/auth";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { LogIn, Loader2, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.6 1.84-4.84 1.84-5.84 0-10.62-4.78-10.62-10.62s4.78-10.62 10.62-10.62c3.32 0 5.62 1.36 6.94 2.62l2.5-2.5C20.46 1.25 17.02 0 12.48 0 5.6 0 0 5.6 0 12.5S5.6 25 12.48 25c7.02 0 11.92-4.81 11.92-12.02 0-.8-.08-1.56-.2-2.32H12.48z" />
    </svg>
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, loading, services, configValid } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);

  const handleAuthAction = async (action: 'signup' | 'login' | 'google') => {
    if (!services) {
        toast({ title: "Authentication Error", description: "Authentication services are not available.", variant: "destructive" });
        return;
    }
    const { auth } = services;
    setIsSubmitting(true);
    try {
      if (action === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Signup successful!", description: "You have been logged in." });
      } else if (action === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Login successful!" });
      } else if (action === 'google') {
        const googleProvider = new GoogleAuthProvider();
        await signInWithPopup(auth, googleProvider);
        toast({ title: "Google Login successful!" });
      }
      router.push('/');
    } catch (error: any) {
      toast({ title: "Authentication Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // This page should not be visible to logged-in users, but this is a fallback while redirecting.
  if (user) {
    return (
       <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!configValid) {
      return (
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)] p-4">
              <Card className="w-full max-w-2xl shadow-xl">
                  <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                          <AlertTriangle className="h-6 w-6 text-destructive" />
                          Firebase Configuration Error
                      </CardTitle>
                      <CardDescription>Authentication is unavailable until your app is configured.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <Alert variant="destructive">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle>Action Required</AlertTitle>
                          <AlertDescription>
                              Your Firebase environment variables are missing or incorrect. Please create a <strong>.env.local</strong> file in the root of your project and add your web app's Firebase configuration from the Firebase Console.
                          </AlertDescription>
                      </Alert>
                      <div className="mt-4 p-4 bg-muted rounded-md text-sm text-muted-foreground overflow-auto">
                          <p className="font-semibold mb-2">Your `.env.local` file should look like this:</p>
                          <pre className="text-xs">
                              <code>
                                  {`NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key\n`}
                                  {`NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain\n`}
                                  {`NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id\n`}
                                  {`NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket\n`}
                                  {`NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id\n`}
                                  {`NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id`}
                              </code>
                          </pre>
                      </div>
                  </CardContent>
                   <CardFooter>
                       <p className="text-xs text-muted-foreground">After creating or updating the .env.local file, you must restart the development server for the changes to take effect.</p>
                   </CardFooter>
              </Card>
          </div>
      );
  }


  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-2">
            <LogIn className="h-6 w-6 text-primary"/>
            <CardTitle>Authentication</CardTitle>
          </div>
          <CardDescription>Enter your credentials to login or sign up.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
           <div className="flex justify-between">
              <Button variant="outline" onClick={() => handleAuthAction('signup')} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign Up
              </Button>
              <Button onClick={() => handleAuthAction('login')} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
            </div>
            
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                    </span>
                </div>
            </div>

            <Button variant="outline" className="w-full" onClick={() => handleAuthAction('google')} disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <GoogleIcon className="mr-2 h-4 w-4" />
                )}
                Sign in with Google
            </Button>

        </CardContent>
      </Card>
    </div>
  );
};
