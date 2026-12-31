// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBycVo1mirdS4vokfbP_KODEfVssJSwwPI",
  authDomain: "hadassa-lanches.firebaseapp.com",
  projectId: "hadassa-lanches",
  storageBucket: "hadassa-lanches.firebasestorage.app",
  messagingSenderId: "395591055826",
  appId: "1:395591055826:web:9baf46bc69e8215750300b",
  measurementId: "G-28FN1RZN9B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
