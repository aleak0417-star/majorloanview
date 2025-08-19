// scripts/seed-firestore.ts
import { collection, writeBatch, getDocs } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import { BANKS_DATA } from '../src/constants/appConstants';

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
      // Firestore will auto-generate an ID if we don't specify one
      // but using the bank's id from our constant is better for consistency
      const docRef = collection(db, 'banks').doc(bank.id);
      batch.set(docRef, bank);
    });

    // Commit the batch
    await batch.commit();
    console.log(`Successfully seeded ${BANKS_DATA.length} banks to Firestore.`);

  } catch (error) {
    console.error('Error seeding Firestore:', error);
  }
}

seedFirestore().then(() => {
  console.log('Seeding process finished.');
  // The script will hang if the connection is kept open. We don't have a simple way
  // to close the Firestore connection, so we just exit the process.
  process.exit(0);
});
