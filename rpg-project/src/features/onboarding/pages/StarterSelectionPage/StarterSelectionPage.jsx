import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import useAuth from "../../../auth/hooks/useAuth.js";
import { getCharacters } from "../../../characters/services/characterService.js";
import { getCharacterImage } from "../../../characters/utils/characterImages.js";
import { chooseStarterCharacter } from "../../../profile/services/playerProfileService.js";

import "./StarterSelectionPage.css";

function StarterSelectionPage() {
  const navigate = useNavigate();
  const {
    user,
    profile,
    authLoading,
    profileLoading,
    profileError,
    refreshProfile,
  } = useAuth();

  const [characters, setCharacters] = useState([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState(null);
  const [charactersLoading, setCharactersLoading] = useState(true);
  const [choosing, setChoosing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadStarterCharacters() {
      if (!profile || profile.onboardingComplete) {
        return;
      }

      try {
        setCharactersLoading(true);
        setError("");

        const allCharacters = await getCharacters();
        const starterIds = new Set((profile.starterOptions ?? []).map(String));

        const starterCharacters = allCharacters.filter((character) =>
          starterIds.has(String(character.id)),
        );

        if (starterCharacters.length !== 3) {
          throw new Error("The three starter heroes could not be loaded.");
        }

        if (isActive) {
          setCharacters(starterCharacters);
        }
      } catch (loadError) {
        if (isActive) {
          setError(loadError.message);
        }
      } finally {
        if (isActive) {
          setCharactersLoading(false);
        }
      }
    }

    loadStarterCharacters();

    return () => {
      isActive = false;
    };
  }, [profile]);

  if (authLoading || profileLoading || charactersLoading) {
    return (
      <div className="starter-loading">
        <div className="starter-loading__rune">ᛉ</div>
        <p>The fates are choosing your champions...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (profile?.onboardingComplete) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleConfirmSelection() {
    if (!selectedCharacterId) {
      return;
    }

    try {
      setChoosing(true);
      setError("");

      await chooseStarterCharacter(user.uid, selectedCharacterId);
      await refreshProfile();

      navigate("/dashboard", { replace: true });
    } catch (selectionError) {
      setError(selectionError.message);
    } finally {
      setChoosing(false);
    }
  }

  return (
    <main className="starter-page">
      <div className="starter-page__mist starter-page__mist--left" />
      <div className="starter-page__mist starter-page__mist--right" />

      <header className="starter-header">
        <p className="starter-header__eyebrow">The first chapter</p>
        <h1>Choose Your Champion</h1>
        <p>
          Three souls have answered your call. Choose wisely—the selected hero
          will carry your name into the Shattered Realm.
        </p>
      </header>

      {(error || profileError) && (
        <p className="starter-page__error">{error || profileError}</p>
      )}

      <section className="starter-grid" aria-label="Starter characters">
        {characters.map((character) => {
          const characterId = String(character.id);
          const isSelected = selectedCharacterId === characterId;
          const anotherIsSelected = selectedCharacterId && !isSelected;

          return (
            <button
              key={character.id}
              type="button"
              className={[
                "starter-card",
                isSelected ? "starter-card--selected" : "",
                anotherIsSelected ? "starter-card--dimmed" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => setSelectedCharacterId(characterId)}
              aria-pressed={isSelected}
            >
              <span className="starter-card__aura" />

              <img
                className="starter-card__image"
                src={getCharacterImage(character.id, "full")}
                alt={`${character.name}, ${character.class}`}
              />

              <span className="starter-card__shadow" />

              <span className="starter-card__content">
                <span className="starter-card__level">Level 1</span>
                <strong>{character.name}</strong>
                <span className="starter-card__class">{character.class}</span>
                <span className="starter-card__story">
                  A chosen {character.class?.toLowerCase()} standing at the
                  threshold of darkness, ready to forge a new legend.
                </span>
                <span className="starter-card__choice">
                  {isSelected ? "Chosen by fate" : "Choose this hero"}
                </span>
              </span>
            </button>
          );
        })}
      </section>

      <footer className="starter-actions">
        <p>
          Your other heroes will remain locked until you earn their allegiance.
        </p>

        <button
          type="button"
          onClick={handleConfirmSelection}
          disabled={!selectedCharacterId || choosing}
        >
          {choosing ? "Binding your fate..." : "Begin the adventure"}
        </button>
      </footer>
    </main>
  );
}

export default StarterSelectionPage;
