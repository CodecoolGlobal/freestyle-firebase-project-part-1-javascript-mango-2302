import { get, ref, runTransaction, update } from "firebase/database";

import { database } from "../../../firebase/database.js";
import { getCharacters } from "../../characters/services/characterService.js";

const PROFILE_COLLECTION = "playerProfiles";
const STARTER_COUNT = 3;

function getProfileReference(userId) {
  return ref(database, `${PROFILE_COLLECTION}/${userId}`);
}

function selectRandomCharacterIds(characters) {
  const shuffledCharacters = [...characters];

  for (let index = shuffledCharacters.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [shuffledCharacters[index], shuffledCharacters[randomIndex]] = [
      shuffledCharacters[randomIndex],
      shuffledCharacters[index],
    ];
  }

  return shuffledCharacters
    .slice(0, STARTER_COUNT)
    .map((character) => String(character.id));
}

export async function getPlayerProfile(userId) {
  const snapshot = await get(getProfileReference(userId));

  return snapshot.exists() ? snapshot.val() : null;
}

export async function ensurePlayerProfile(user) {
  const existingProfile = await getPlayerProfile(user.uid);

  if (existingProfile) {
    return existingProfile;
  }

  const characters = await getCharacters();

  if (characters.length < STARTER_COUNT) {
    throw new Error("At least three characters are required.");
  }

  const starterOptions = selectRandomCharacterIds(characters);
  const timestamp = Date.now();

  const newProfile = {
    uid: user.uid,
    email: user.email ?? "",
    displayName: user.displayName ?? user.email?.split("@")[0] ?? "Hero",
    starterOptions,
    selectedCharacterId: null,
    unlockedCharacterIds: {},
    characterProgress: {},
    onboardingComplete: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  const transactionResult = await runTransaction(
    getProfileReference(user.uid),
    (currentProfile) => currentProfile ?? newProfile,
    {
      applyLocally: false,
    },
  );

  return transactionResult.snapshot.val();
}

export async function chooseStarterCharacter(userId, characterId) {
  const profile = await getPlayerProfile(userId);

  if (!profile) {
    throw new Error("Player profile was not found.");
  }

  if (profile.onboardingComplete) {
    return profile;
  }

  const normalizedCharacterId = String(characterId);
  const starterOptions = (profile.starterOptions ?? []).map(String);

  if (!starterOptions.includes(normalizedCharacterId)) {
    throw new Error("This character is not one of your starter options.");
  }

  const timestamp = Date.now();

  await update(getProfileReference(userId), {
    selectedCharacterId: normalizedCharacterId,
    unlockedCharacterIds: {
      [normalizedCharacterId]: true,
    },
    characterProgress: {
      [normalizedCharacterId]: {
        level: 1,
        xp: 0,
        gold: 0,
        damageDealt: 0,
        dungeonsCompleted: 0,
      },
    },
    onboardingComplete: true,
    updatedAt: timestamp,
  });

  return getPlayerProfile(userId);
}
