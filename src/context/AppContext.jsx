import { createContext, useContext, useEffect, useState } from "react";

export const initialProfile = {
  name: "Guest",
  age: 25,
  weight: 75,
  height: 170,
  goal: "Balanced eating",
  activity: "Moderate",
  diet: "Any",
  conditions: [],
  allergies: [],
};

const AppContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem("nutricare");
    if (raw) return JSON.parse(raw);
  } catch {
    // لو التخزين مش متاح نكمل بالقيم الافتراضية
  }
  return { profile: initialProfile, signedIn: false };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem("nutricare", JSON.stringify(state));
    } catch {
      // تجاهل
    }
  }, [state]);

  const signIn = (name) =>
    setState((s) => ({
      signedIn: true,
      profile: { ...s.profile, name: name.trim() || "Guest" },
    }));

  const signOut = () => setState({ profile: initialProfile, signedIn: false });

  const updateProfile = (patch) =>
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }));

  const value = {
    profile: state.profile,
    signedIn: state.signedIn,
    signIn,
    signOut,
    updateProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
