// scripts/seed-firestore.ts
// This script now requires environment variables to be loaded to connect to Firebase.
// You must run it with a tool that loads .env files, e.g., using `dotenv` package.
// Example command: `npm install -g dotenv-cli` then `dotenv -e .env.local tsx scripts/seed-firestore.ts`

import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getFirestore, collection, writeBatch, getDocs, terminate, doc } from 'firebase/firestore';
import { BANKS_DATA } from '../src/constants/appConstants';

// Manually load environment variables for the script
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });


const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || firebaseConfig.apiKey.includes('your-')) {
    console.error("Firebase configuration is missing or invalid in .env.local. Seeding cannot proceed.");
    process.exit(1);
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);


async function seedFirestore() {
  console.log('Starting to seed Firestore...');
  const banksCollectionRef = collection(db, 'banks');

  try {
    // Optional: Clear existing data to prevent duplicates on re-runs
    console.log('Checking for existing data to clear...');
    const existingDocsSnapshot = await getDocs(banksCollectionRef);
    if (!existingDocsSnapshot.empty) {
      const deleteBatch = writeBatch(db);
      existingDocsSnapshot.docs.forEach(doc => {
        deleteBatch.delete(doc.ref);
      });
      await deleteBatch.commit();
      console.log('Successfully cleared existing bank data.');
    } else {
      console.log('No existing data to clear.');
    }

    // Create a new batch
    const batch = writeBatch(db);

    // Add each bank from the constant to the batch
    BANKS_DATA.forEach(bank => {
      // Using the bank's id from our constant is better for consistency
      const docRef = doc(db, 'banks', bank.id);
      const { id, ...bankData } = bank; // Exclude id from the data being set
      batch.set(docRef, bankData);
    });

    // Commit the batch
    await batch.commit();
    console.log(`Successfully seeded ${BANKS_DATA.length} banks to Firestore.`);

  } catch (error) {
    console.error('Error seeding Firestore:', error);
  }
}

seedFirestore().then(async () => {
  console.log('Seeding process finished.');
  // Terminate Firestore to allow the script to exit gracefully.
  await terminate(db);
  process.exit(0);
});
