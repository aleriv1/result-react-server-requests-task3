// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdFSQkBnYf0nDkGA4TkokTg-Zr6uHb60g",
  authDomain: "resultreactserverrequeststask3.firebaseapp.com",
  databaseURL:
    "https://resultreactserverrequeststask3-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "resultreactserverrequeststask3",
  storageBucket: "resultreactserverrequeststask3.firebasestorage.app",
  messagingSenderId: "81580814222",
  appId: "1:81580814222:web:73581b8c0a842c3804bedf",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
