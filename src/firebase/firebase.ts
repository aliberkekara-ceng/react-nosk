import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 🔐 Firebase config (console'dan gelen)
const firebaseConfig = {
  apiKey: "AIzaSyClD8BdP9srVf4oYljJuOlZbZfn-rF0res",
  authDomain: "task-note-app-a834a.firebaseapp.com",
  projectId: "task-note-app-a834a",
  storageBucket: "task-note-app-a834a.firebasestorage.app",
  messagingSenderId: "379020662538",
  appId: "1:379020662538:web:ceb1d257910c5b0e980cf3"
};

// 🚀 Firebase initialize (SADECE 1 KEZ)
const app = initializeApp(firebaseConfig);

// 🔥 Firestore instance (asıl kullanacağımız şey)
export const db = getFirestore(app);
