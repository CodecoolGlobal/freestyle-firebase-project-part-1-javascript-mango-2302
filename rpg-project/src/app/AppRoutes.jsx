import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "../layout/Layout";

import { CharactersPage, CharacterDetailsPage } from "../features/characters";
import StarterSelectionPage from "../features/onboarding/pages/StarterSelectionPage/StarterSelectionPage.jsx";
import AuthPage from "../features/auth/pages/AuthPage/AuthPage.jsx";
import ProtectedRoute from "../features/auth/components/ProtectedRoute/ProtectedRoute.jsx";
import DungeonsPage from "../features/dungeons/pages/DungeonsPage/DungeonsPage.jsx";
import DungeonDetailsPage from "../features/dungeons/pages/DungeonDetailsPage/DungeonDetailsPage.jsx";
import WorldMapPage from "../features/worldMap/pages/WorldMapPage/WorldMapPage.jsx";
import AdventureHistoryPage from "../features/adventureHistory/pages/AdventureHistoryPage/AdventureHistoryPage.jsx";
import QuestsPage from "../features/quests/pages/QuestsPage/QuestsPage.jsx";
import EventsPage from "../features/events/pages/EventsPage/EventsPage.jsx";
import DashboardPage from "../features/dashboard/pages/DashboardPage/DashboardPage.jsx";
import ShopPage from "../features/shop/pages/ShopPage/ShopPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/choose-hero"
        element={
          <ProtectedRoute requireOnboarding={false}>
            <StarterSelectionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />

        <Route path="characters" element={<CharactersPage />} />
        <Route
          path="characters/:characterId"
          element={<CharacterDetailsPage />}
        />

        <Route path="dungeons" element={<DungeonsPage />} />
        <Route path="dungeons/:dungeonId" element={<DungeonDetailsPage />} />
        <Route path="world-map" element={<WorldMapPage />} />
        <Route path="adventure-history" element={<AdventureHistoryPage />} />
        <Route path="quests" element={<QuestsPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="shop" element={<ShopPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
