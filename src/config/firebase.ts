import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';
// Note: Firebase Messaging is not available in React Native
// import { getMessaging } from 'firebase/messaging';

// Firebase configuration for TerraX
const firebaseConfig = {
  apiKey: "AIzaSyCU5CxktuAAnXK6kIxxUOIiv4JxGc0QR-I",
  authDomain: "terrax-6b204.firebaseapp.com",
  projectId: "terrax-6b204",
  storageBucket: "terrax-6b204.firebasestorage.app",
  messagingSenderId: "653904647660",
  appId: "1:653904647660:android:12736306e7eea2299d9cc9" // Using Android app ID for now
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);

export default app;
