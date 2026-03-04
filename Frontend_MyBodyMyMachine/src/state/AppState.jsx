import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_BADGES, ORGANS, seedDemoData } from "../state/data.jsx";

const AppCtx = createContext(null);

const LS_KEYS = {
  USERS: "mbmm_users_v1",
  SESSION: "mbmm_session_v1",
  SCORES: "mbmm_scores_v1",
  BADGES: "mbmm_badges_v1",
  SUGG: "mbmm_suggestions_v1",
  GAME: "mbmm_game_v1",
};

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function nowIso() {
  return new Date().toISOString();
}

function fmtDateTime(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} - ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => safeParse(localStorage.getItem(LS_KEYS.USERS), null));
  const [session, setSession] = useState(() => safeParse(localStorage.getItem(LS_KEYS.SESSION), null));
  const [scores, setScores] = useState(() => safeParse(localStorage.getItem(LS_KEYS.SCORES), []));
  const [badges, setBadges] = useState(() => safeParse(localStorage.getItem(LS_KEYS.BADGES), null));
  const [suggestions, setSuggestions] = useState(() => safeParse(localStorage.getItem(LS_KEYS.SUGG), []));
  const [game, setGame] = useState(() => safeParse(localStorage.getItem(LS_KEYS.GAME), null));

  // seed demo dacă e prima rulare
  useEffect(() => {
    if (!users || !badges) {
      const seeded = seedDemoData();
      setUsers(seeded.users);
      setBadges(seeded.badges);
      setScores(seeded.scores);
      setSuggestions(seeded.suggestions);
      setSession(null);
      setGame(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => localStorage.setItem(LS_KEYS.USERS, JSON.stringify(users ?? [])), [users]);
  useEffect(() => localStorage.setItem(LS_KEYS.SESSION, JSON.stringify(session ?? null)), [session]);
  useEffect(() => localStorage.setItem(LS_KEYS.SCORES, JSON.stringify(scores ?? [])), [scores]);
  useEffect(() => localStorage.setItem(LS_KEYS.BADGES, JSON.stringify(badges ?? DEFAULT_BADGES)), [badges]);
  useEffect(() => localStorage.setItem(LS_KEYS.SUGG, JSON.stringify(suggestions ?? [])), [suggestions]);
  useEffect(() => localStorage.setItem(LS_KEYS.GAME, JSON.stringify(game ?? null)), [game]);

  const api = useMemo(() => {
    function login({ username, password, role }) {
      const u = (users ?? []).find(
        (x) => x.username.toLowerCase() === username.toLowerCase() && x.password === password && x.role === role
      );
      if (!u) return { ok: false, message: "Username/parolă greșite sau rolul nu corespunde." };

      setSession({
        isAuthed: true,
        userId: u.id,
        username: u.username,
        role: u.role,
      });
      return { ok: true };
    }

    function logout() {
      setSession(null);
      setGame(null);
    }

    function register({ username, password, role }) {
      const exists = (users ?? []).some((x) => x.username.toLowerCase() === username.toLowerCase());
      if (exists) return { ok: false, message: "Există deja un cont cu acest username." };

      const newUser = {
        id: crypto.randomUUID(),
        username,
        password,
        role,
      };
      setUsers([...(users ?? []), newUser]);

      // badge/insigne default pentru user nou
      setBadges((prev) => ({
        ...(prev ?? DEFAULT_BADGES),
        [newUser.id]: {
          progress: [],
          performance: [],
          rare: [],
          discovery: [],
          motivation: [],
        },
      }));

      return { ok: true };
    }

    function currentUser() {
      if (!session?.isAuthed) return null;
      return (users ?? []).find((x) => x.id === session.userId) ?? null;
    }

    function listStudents() {
      return (users ?? []).filter((x) => x.role === "STUDENT");
    }

    function addScore({ userId, score, details }) {
      const entry = { id: crypto.randomUUID(), userId, score, details, createdAt: nowIso() };
      setScores((prev) => [entry, ...(prev ?? [])]);
      // insigne simple (demo)
      awardBadgesForScore(userId, score);
      return entry;
    }

    function awardBadgesForScore(userId, score) {
      setBadges((prev) => {
        const all = { ...(prev ?? DEFAULT_BADGES) };
        const userB = all[userId] ?? { progress: [], performance: [], rare: [], discovery: [], motivation: [] };

        const addUnique = (arr, badgeKey) => (arr.includes(badgeKey) ? arr : [...arr, badgeKey]);

        // progress
        if (score > 0) userB.progress = addUnique(userB.progress, "first_level");
        if (score >= 50) userB.progress = addUnique(userB.progress, "nice_progress");
        // performance
        if (score >= 70) userB.performance = addUnique(userB.performance, "top_performance");
        if (score >= 88) userB.performance = addUnique(userB.performance, "exceptional");
        // motivation
        userB.motivation = addUnique(userB.motivation, "keep_going");

        all[userId] = userB;
        return all;
      });
    }

    function getScoresFor(userId) {
      return (scores ?? []).filter((s) => s.userId === userId);
    }

    function getBadgesFor(userId) {
      return (badges ?? DEFAULT_BADGES)[userId] ?? {
        progress: [],
        performance: [],
        rare: [],
        discovery: [],
        motivation: [],
      };
    }

    function addSuggestion({ fromTeacherId, toStudentId, organKey, text }) {
      const entry = {
        id: crypto.randomUUID(),
        fromTeacherId,
        toStudentId,
        organKey,
        text,
        createdAt: nowIso(),
      };
      setSuggestions((prev) => [entry, ...(prev ?? [])]);
      return entry;
    }

    function suggestionsForStudent(studentId) {
      return (suggestions ?? []).filter((s) => s.toStudentId === studentId);
    }

    function startNewGame() {
      const organKeys = Object.keys(ORGANS);
      const state = {
        id: crypto.randomUUID(),
        startedAt: nowIso(),
        currentIndex: 0,
        organKeys,
        answers: [], // { organKey, pickedOrganKey, pickedStatements: [], correctStatements: [] }
        score: 0,
      };
      setGame(state);
      return state;
    }

    function updateGame(partial) {
      setGame((prev) => ({ ...(prev ?? {}), ...(partial ?? {}) }));
    }

    function resetGame() {
      setGame(null);
    }

    return {
      session,
      users,
      fmtDateTime,

      login,
      logout,
      register,
      currentUser,

      listStudents,
      addScore,
      getScoresFor,

      getBadgesFor,
      addSuggestion,
      suggestionsForStudent,

      game,
      startNewGame,
      updateGame,
      resetGame,
    };
  }, [users, session, scores, badges, suggestions, game]);

  return <AppCtx.Provider value={api}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error("useApp trebuie folosit în AppProvider");
  return v;
}
