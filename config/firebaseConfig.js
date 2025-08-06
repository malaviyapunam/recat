import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";  
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0ZmU_-y3kATAp-HHMSdQFZ_BQo1teV98",
  authDomain: "movie-collection-23366.firebaseapp.com",
  projectId: "movie-collection-23366",
  storageBucket: "movie-collection-23366.firebasestorage.app",
  messagingSenderId: "248093085956",
  appId: "1:248093085956:web:35812d001363d9232ec051"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db =getFirestore(app);
export const auth = getAuth(app);