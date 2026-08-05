import { getDatabase } from "firebase/database";
import { firebaseApp } from "./firebaseConfig.js";

export const database = getDatabase(firebaseApp);
