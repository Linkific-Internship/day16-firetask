import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAKUhkTVpHdxln_1JzGQ5NXjr1O_VRTcvY",
  authDomain: "firetask-17469.firebaseapp.com",
  projectId: "firetask-17469",
  storageBucket: "firetask-17469.firebasestorage.app",
  messagingSenderId: "204112152098",
  appId: "1:204112152098:web:d5a8572c111608c17aec7b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);