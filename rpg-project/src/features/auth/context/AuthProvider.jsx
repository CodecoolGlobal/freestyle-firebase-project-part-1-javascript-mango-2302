import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { auth, authPersistenceReady } from "../../../firebase/auth.js";
import {
  ensurePlayerProfile,
  getPlayerProfile,
} from "../../profile/services/playerProfileService.js";
import AuthContext from "./AuthContext.js";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");

  const refreshProfile = useCallback(async () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      setProfile(null);
      return null;
    }

    setProfileLoading(true);
    setProfileError("");

    try {
      const currentProfile = await getPlayerProfile(currentUser.uid);
      setProfile(currentProfile);
      return currentProfile;
    } catch (error) {
      setProfileError(error.message);
      throw error;
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;
    let unsubscribe = () => {};

    authPersistenceReady
      .catch(() => undefined)
      .then(() => {
        if (!isActive) {
          return;
        }

        unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          if (!isActive) {
            return;
          }

          setUser(currentUser);
          setProfileError("");

          if (!currentUser) {
            setProfile(null);
            setProfileLoading(false);
            setAuthLoading(false);
            return;
          }

          setProfileLoading(true);

          try {
            const currentProfile = await ensurePlayerProfile(currentUser);

            if (isActive) {
              setProfile(currentProfile);
            }
          } catch (error) {
            if (isActive) {
              setProfileError(error.message);
            }
          } finally {
            if (isActive) {
              setProfileLoading(false);
              setAuthLoading(false);
            }
          }
        });
      });

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authLoading,
        profileLoading,
        profileError,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
