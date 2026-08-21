// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBI11Rh-8dYFDnjDhr7PL9rPcJUUtkzDxU",
  authDomain: "enerflux-1406a.firebaseapp.com",
  projectId: "enerflux-1406a",
  storageBucket: "enerflux-1406a.firebasestorage.app",
  messagingSenderId: "47193988716",
  appId: "1:47193988716:web:9472edd1170ba141480249",
  measurementId: "G-NWNFKZKCBV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
