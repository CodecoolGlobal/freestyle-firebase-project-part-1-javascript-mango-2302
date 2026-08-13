import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth.js";
import {
  loginUser,
  loginWithGoogle,
  registerUser,
} from "../../services/authService.js";

import "./AuthPage.css";

function getErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "This email already belongs to another hero.",
    "auth/invalid-credential": "Incorrect email address or password.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "The password must contain at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
  };

  return messages[error.code] || "The gates did not open. Please try again.";
}

function AuthPage() {
  const navigate = useNavigate();
  const { user, authLoading } = useAuth();

  const [isRegistering, setIsRegistering] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState("");

  if (!authLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (isRegistering && !displayName.trim()) {
      setError("Choose a name for your hero.");
      return;
    }

    if (password.length < 6) {
      setError("The password must contain at least 6 characters.");
      return;
    }

    try {
      setFormLoading(true);

      if (isRegistering) {
        await registerUser(email, password, displayName.trim());
      } else {
        await loginUser(email, password);
      }

      navigate("/dashboard", { replace: true });
    } catch (authError) {
      setError(getErrorMessage(authError));
    } finally {
      setFormLoading(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      setError("");
      setFormLoading(true);
      await loginWithGoogle();
      navigate("/dashboard", { replace: true });
    } catch (authError) {
      setError(getErrorMessage(authError));
    } finally {
      setFormLoading(false);
    }
  }

  function changeMode() {
    setIsRegistering((currentMode) => !currentMode);
    setError("");
  }

  return (
    <main className="auth-page">
      <div className="auth-page__fog auth-page__fog--one" />
      <div className="auth-page__fog auth-page__fog--two" />

      <section className="auth-hero">
        <p className="auth-hero__eyebrow">Dungeon Manager</p>

        <h1>
          Enter the
          <span> Shattered Realm</span>
        </h1>

        <p className="auth-hero__description">
          Forge your legend, choose your champion and conquer the darkness
          waiting beyond the gates.
        </p>

        <div className="auth-hero__features">
          <span>⚔ Build your hero</span>
          <span>♜ Conquer dungeons</span>
          <span>✦ Unlock forbidden realms</span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-panel__rune">ᛉ</div>

        <p className="auth-panel__eyebrow">
          {isRegistering ? "Begin your legend" : "The realm awaits"}
        </p>

        <h2>{isRegistering ? "Create your profile" : "Welcome back"}</h2>

        <p className="auth-panel__subtitle">
          {isRegistering
            ? "Create an account before choosing your first champion."
            : "Sign in and continue your dark fantasy adventure."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegistering && (
            <label>
              Hero name
              <input
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Choose your name"
                autoComplete="nickname"
                disabled={formLoading}
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="hero@realm.com"
              autoComplete="email"
              required
              disabled={formLoading}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              required
              disabled={formLoading}
            />
          </label>

          {error && <p className="auth-form__error">{error}</p>}

          <button
            className="auth-form__submit"
            type="submit"
            disabled={formLoading}
          >
            {formLoading
              ? "Opening the gates..."
              : isRegistering
                ? "Create profile"
                : "Enter the realm"}
          </button>
        </form>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <button
          className="auth-google"
          type="button"
          onClick={handleGoogleLogin}
          disabled={formLoading}
        >
          <span>G</span>
          Continue with Google
        </button>

        <button className="auth-mode-button" type="button" onClick={changeMode}>
          {isRegistering
            ? "Already have a profile? Sign in"
            : "New to the realm? Create a profile"}
        </button>
      </section>
    </main>
  );
}

export default AuthPage;
