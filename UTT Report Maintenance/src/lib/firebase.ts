import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkhsPf9KzIq9B7L_P33g-6wN3M7QHXCbs",
  authDomain: "report-utt.firebaseapp.com",
  projectId: "report-utt",
  storageBucket: "report-utt.firebasestorage.app",
  messagingSenderId: "596883644201",
  appId: "1:596883644201:web:51912abf37c85e1136e138",
  measurementId: "G-XHB9S7NBF9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);