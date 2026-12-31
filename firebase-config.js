import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBycVo1mirdS4vokfbP_KODEfVssJSwwPI",
  authDomain: "hadassa-lanches.firebaseapp.com",
  projectId: "hadassa-lanches",
  storageBucket: "hadassa-lanches.firebasestorage.app",
  messagingSenderId: "395591055826",
  appId: "1:395591055826:web:9baf46bc69e8215750300b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
