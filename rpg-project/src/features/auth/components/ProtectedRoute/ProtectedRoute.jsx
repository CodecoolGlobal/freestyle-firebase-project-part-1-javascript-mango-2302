import { Navigate } from "react-router-dom";

import UserMenu from "../UserMenu/UserMenu.jsx";
import useAuth from "../../hooks/useAuth.js";

function ProtectedRoute({ children, requireOnboarding = true }) {
  const { user, profile, authLoading, profileLoading, profileError } =
    useAuth();

  if (authLoading || profileLoading) {
    return (
      <div className="auth-loading">
        <div className="auth-loading__rune">ᛉ</div>
        <p>Opening the gates...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (profileError) {
    return (
      <>
        <UserMenu />

        <div className="auth-loading">
          <p>Unable to load your saved game: {profileError}</p>
        </div>
      </>
    );
  }

  if (requireOnboarding && !profile?.onboardingComplete) {
    return <Navigate to="/choose-hero" replace />;
  }

  if (!requireOnboarding && profile?.onboardingComplete) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <UserMenu />
      {children}
    </>
  );
}

export default ProtectedRoute;
