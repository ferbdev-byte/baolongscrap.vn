import { useEffect, useState } from "react";

const useThemeSwitch = () => {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    // Always enforce dark theme
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      
      // Also set localStorage to dark to prevent any switching
      localStorage.setItem("theme", "dark");
    }
  }, []);

  // Override setMode to always keep dark theme
  const enforcedSetMode = (newMode) => {
    // Ignore any attempts to change theme - always stay dark
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setMode("dark"); // Always return dark
  };

  return [mode, enforcedSetMode];
};

export default useThemeSwitch;
