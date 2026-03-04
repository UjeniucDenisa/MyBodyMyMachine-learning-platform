import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppProvider, useApp } from "./state/AppState.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

import UserMenu from "./pages/UserMenu.jsx";
import TeacherMenu from "./pages/TeacherMenu.jsx";

import LearningMenu from "./pages/LearningMenu.jsx";
import OrganInfo from "./pages/OrganInfo.jsx";
import SuggestionsInbox from "./pages/SuggestionsInbox.jsx";
import TeacherSuggestions from "./pages/TeacherSuggestions.jsx";

import Badges from "./pages/Badges.jsx";
import Scores from "./pages/Scores.jsx";
import TeacherPickStudent from "./pages/TeacherPickStudent.jsx";

import GameStart from "./pages/GameStart.jsx";
import GamePlay from "./pages/GamePlay.jsx";
import GameResult from "./pages/GameResult.jsx";
import GameFinal from "./pages/GameFinal.jsx";

function Protected({ children }) {
  const { session } = useApp();
  if (!session?.isAuthed) return <Navigate to="/login" replace />;
  return children;
}

function HomeRedirect() {
  const { session } = useApp();
  if (!session?.isAuthed) return <Navigate to="/login" replace />;
  return session.role === "TEACHER" ? (
    <Navigate to="/teacher" replace />
  ) : (
    <Navigate to="/user" replace />
  );
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/user"
          element={
            <Protected>
              <UserMenu />
            </Protected>
          }
        />
        <Route
          path="/teacher"
          element={
            <Protected>
              <TeacherMenu />
            </Protected>
          }
        />

        <Route
          path="/scores"
          element={
            <Protected>
              <Scores />
            </Protected>
          }
        />
        <Route
          path="/badges"
          element={
            <Protected>
              <Badges />
            </Protected>
          }
        />

        <Route
          path="/learn"
          element={
            <Protected>
              <LearningMenu />
            </Protected>
          }
        />
        <Route
          path="/learn/:organKey"
          element={
            <Protected>
              <OrganInfo />
            </Protected>
          }
        />
        <Route
          path="/suggestions"
          element={
            <Protected>
              <SuggestionsInbox />
            </Protected>
          }
        />

        <Route
          path="/game"
          element={
            <Protected>
              <GameStart />
            </Protected>
          }
        />
        <Route
          path="/game/play"
          element={
            <Protected>
              <GamePlay />
            </Protected>
          }
        />
        <Route
          path="/game/result"
          element={
            <Protected>
              <GameResult />
            </Protected>
          }
        />
        <Route
          path="/game/final"
          element={
            <Protected>
              <GameFinal />
            </Protected>
          }
        />

        <Route
          path="/teacher/pick-student"
          element={
            <Protected>
              <TeacherPickStudent />
            </Protected>
          }
        />
        <Route
          path="/teacher/suggestions"
          element={
            <Protected>
              <TeacherSuggestions />
            </Protected>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  );
}
