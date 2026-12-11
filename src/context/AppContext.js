import React, { createContext, useContext, useState } from "react";

const INITIAL_TRACKS = [
  { id: "1", name: "Morning Park Loop", distance: "3.2 km", duration: "18 min" },
  { id: "2", name: "Riverside Trail", distance: "5.8 km", duration: "34 min" },
  { id: "3", name: "Hilltop Sprint", distance: "2.1 km", duration: "12 min" },
];

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [userEmail, setUserEmail] = useState(null);
  const [tracks, setTracks] = useState(INITIAL_TRACKS);

  const signIn = (email) => {
    setUserEmail(email?.trim() || "demo@tracks.app");
  };

  const signUp = (email) => {
    setUserEmail(email?.trim() || "demo@tracks.app");
  };

  const signOut = () => {
    setUserEmail(null);
  };

  const addTrack = (name) => {
    const trimmed = name?.trim();
    if (!trimmed) return null;
    const newTrack = {
      id: String(Date.now()),
      name: trimmed,
      distance: "1.0 km",
      duration: "6 min",
    };
    setTracks((prev) => [newTrack, ...prev]);
    return newTrack;
  };

  return (
    <AppContext.Provider
      value={{
        isSignedIn: Boolean(userEmail),
        userEmail,
        tracks,
        signIn,
        signUp,
        signOut,
        addTrack,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return ctx;
};
