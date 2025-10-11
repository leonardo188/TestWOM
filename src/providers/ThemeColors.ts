import { useThemeProvider } from "./ThemeProvider";

export const lightPalette = {
  background: "#FFFFFF", 
  surface: "#F7F7F7",
  border: "#E0E0E0",
  primary: "#111111",
  text: "#1C1C1E", 
  accent: "#007AFF",
  green: "#34C759",
  red: "#FF3B30",
  disabledBg: "#E5E5EA",
  disabledText: "#A1A1AA",
  spinner: "#111111",
};

export const darkPalette = {
  background: "#000000",
  surface: "#1C1C1E",
  border: "#2C2C2E",
  primary: "#FFFFFF",
  text: "#F2F2F7",
  accent: "#0A84FF",
  green: "#30D158",
  red: "#FF453A",
  disabledBg: "#2A2A2A",
  disabledText: "#8E8E93",
  spinner: "#FFFFFF",
};


export function useThemeColors() {
  const { colorScheme } = useThemeProvider();
  return colorScheme === "dark" ? darkPalette : lightPalette;
}
