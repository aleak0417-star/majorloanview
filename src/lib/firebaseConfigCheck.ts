// src/lib/firebaseConfigCheck.ts

// This message is exported and can be used in UI components
export const firebaseConfigError =
  "Your Firebase configuration is not set correctly. Please copy the credentials from your Firebase project settings into the `.env.local` file.";

/**
 * Checks if the essential Firebase client-side environment variables are set
 * and are not the placeholder values.
 * @returns {boolean} True if the configuration is valid, false otherwise.
 */
export function isFirebaseConfigValid(): boolean {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  // Check for presence
  if (!apiKey || !authDomain || !projectId) {
    return false;
  }

  // Check for placeholder values
  if (
    apiKey.startsWith("YOUR_") ||
    apiKey === "AIzaSy..." || // Common placeholder
    authDomain.startsWith("YOUR_") ||
    projectId.startsWith("YOUR_")
  ) {
    return false;
  }

  return true;
}
