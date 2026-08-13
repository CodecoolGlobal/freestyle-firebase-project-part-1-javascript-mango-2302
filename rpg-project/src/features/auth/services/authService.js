import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth, authPersistenceReady } from "../../../firebase/auth.js";

const googleProvider = new GoogleAuthProvider();

export async function registerUser(email, password, displayName) {
  await authPersistenceReady;

  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await updateProfile(credential.user, { displayName });

  return credential.user;
}

export async function loginUser(email, password) {
  await authPersistenceReady;

  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function loginWithGoogle() {
  await authPersistenceReady;

  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function logoutUser() {
  await signOut(auth);
}
