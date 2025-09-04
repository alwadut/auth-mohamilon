// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWMn9YhrCJrAHzn9LAAUACx1j3jZKG2UY",
  authDomain: "auth-mohamilon-30e64.firebaseapp.com",
  projectId: "auth-mohamilon-30e64",
  storageBucket: "auth-mohamilon-30e64.firebasestorage.app",
  messagingSenderId: "339024641420",
  appId: "1:339024641420:web:3627fb4aa1c92bddd1eaa9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//initialize the auth 
export const auth = getAuth()