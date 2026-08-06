import { initializeApp } from "firebase/app";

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

export const firebaseApp = initializeApp(firebaseConfig);
