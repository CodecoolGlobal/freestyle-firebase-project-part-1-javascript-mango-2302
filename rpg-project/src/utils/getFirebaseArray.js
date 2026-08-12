export default function getFirebaseArray(data) {
  if (!data) {
    return [];
  }

  return Object.entries(data).map(([firebaseKey, value]) => ({
    firebaseKey,
    ...value,
  }));
}
