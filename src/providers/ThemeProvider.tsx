import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";

type ThemeType = "light" | "dark" | "system";

interface ThemeContextProps {
  theme: ThemeType;
  colorScheme: "light" | "dark";
  setTheme: (t: ThemeType) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: "system",
  colorScheme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { colorScheme: nativeWindScheme, setColorScheme } =
    useNativeWindColorScheme();
  const [theme, setThemeState] = useState<ThemeType>("system");

  const setTheme = async (newTheme: ThemeType) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem("theme", newTheme);

    if (newTheme === "system") {
      const systemScheme = nativeWindScheme === "dark" ? "dark" : "light";
      setColorScheme(systemScheme);
    } else {
      setColorScheme(newTheme);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    (async () => {
      const stored = (await AsyncStorage.getItem("theme")) as ThemeType | null;
      if (stored) {
        setTheme(stored);
      } else {
        setTheme("system");
      }
    })();
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colorScheme: nativeWindScheme === "dark" ? "dark" : "light",
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeProvider = () => useContext(ThemeContext);
