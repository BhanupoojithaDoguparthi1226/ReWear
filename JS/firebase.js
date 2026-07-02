import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyALsiSPWDsBgNo4Jxo7eW1VLeY6ZJ6vGfw",
  authDomain: "rewear-9e901.firebaseapp.com",
  projectId: "rewear-9e901",
  storageBucket: "rewear-9e901.firebasestorage.app",
  messagingSenderId: "781229441334",
  appId: "1:781229441334:web:6e41b1491d59de2d797397"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);