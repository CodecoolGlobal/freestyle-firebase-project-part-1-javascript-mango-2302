import {
  browserSessionPersistence,
  getAuth,
  setPersistence,
} from "firebase/auth";

import { firebaseApp } from "./firebaseConfig.js";

export const auth = getAuth(firebaseApp);

export const authPersistenceReady = setPersistence(
  auth,
  browserSessionPersistence,
);
