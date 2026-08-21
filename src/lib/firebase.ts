import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, initializeFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  projectId: "gen-lang-client-0260821538",
  appId: "1:627912091228:web:5662acb38029ac349b6899",
  apiKey: "AIzaSyAaHLKDOeDvHogKY22PCjA8XfzRv-HXLqw",
  authDomain: "gen-lang-client-0260821538.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-visionnagevidomo-5a3e3337-1c00-46b1-b7bf-bcf2bebbc1c3",
  storageBucket: "gen-lang-client-0260821538.firebasestorage.app",
  messagingSenderId: "627912091228",
};

// Initialize Firebase App singleton
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with specific database ID if configured
export const db = firebaseConfig.firestoreDatabaseId
  ? initializeFirestore(app, {}, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export default app;
