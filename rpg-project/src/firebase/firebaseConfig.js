// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCobhvWRBM_OcFU2JLLtWnPqHNKM7KV0_4",
  authDomain: "rpg-project-database.firebaseapp.com",
  databaseURL:
    "https://rpg-project-database-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "rpg-project-database",
  storageBucket: "rpg-project-database.firebasestorage.app",
  messagingSenderId: "889410337605",
  appId: "1:889410337605:web:bd8cceca1043f0bac11c2c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const firebaseApp = initializeApp(firebaseConfig);
