import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, getDocFromServer, doc } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// @ts-ignore
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Test Firestore connection
async function testConnection() {
  try {
    // Attempt to read a non-existent document from the server
    await getDocFromServer(doc(db, '__aistudio_internal__', 'connection_test'));
    console.log("Firestore connection test: SUCCESS");
  } catch (error: any) {
    if (error.message && error.message.includes('the client is offline')) {
      console.error("Firestore connection test: FAILED - The client is offline. This usually means the Firestore database has not been created in the Firebase Console or the Project ID is incorrect.");
    } else {
      // Other errors (like permission denied) are fine for a connection test
      console.log("Firestore connection test: REACHABLE (but limited access)");
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

export default app;
