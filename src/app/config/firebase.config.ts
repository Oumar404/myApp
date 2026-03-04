import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyD1n3XZ6gKkT8RmIfKxrmSYiBJoV4P4fdw",
  authDomain: "myapp-e907d.firebaseapp.com",
  projectId: "myapp-e907d",
  storageBucket: "myapp-e907d.firebasestorage.app",
  messagingSenderId: "488665708383",
  appId: "1:488665708383:web:abd686b871ff2374ca68ea",
  measurementId: "G-WYW5MJR707"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);
