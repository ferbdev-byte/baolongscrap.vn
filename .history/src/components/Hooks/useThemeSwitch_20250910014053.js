import { useEffect, useState } from "react";

const useThemeSwitch = () => {
  // Initialize with undefined to match server render
  const [mode, setMode] = useState(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Mark that we're on client
    setIsClient(true);
    
    // Always enforce dark theme
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      
      // Also set localStorage to dark to prevent any switching
      localStorage.setItem("theme", "dark");
      
      // Set mode after DOM operations
      setMode("dark");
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

  // Return dark by default but undefined until client-side hydration
  return [isClient ? mode : "dark", enforcedSetMode];
};

export default useThemeSwitch;
