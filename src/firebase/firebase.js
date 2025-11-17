import { intializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

//Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHxEbxfS3EPfl_jfuDV6QsLhfroffsJos",
  authDomain: "auth-bb4cb.firebaseapp.com",
  projectId: "auth-bb4cb",
  storageBucket: "auth-bb4cb.firebasestorage.app",
  messagingSenderId: "494495768122",
  appId: "1:494495768122:web:d2b165e86b4526d14ddf03",
  measurementId: "G-3N2DEZ2XSX"
};

//Initialize Firebase
const app = intializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };