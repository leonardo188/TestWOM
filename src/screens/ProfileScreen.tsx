import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Image, ActivityIndicator } from "react-native";
import { decodePayload } from "@/services/auth";
import { getToken, removeToken } from "@/utils/storage";
import { replace } from "@/navigation/AppNavigator";
import { useThemeColors } from "@/providers/ThemeColors";
import MainLayout from "@/layout/MainLayout";
import Button from "@/components/Button";
import { LogOut, User, Mail, Moon, Sun } from "lucide-react-native";
import { useThemeProvider } from "@/providers/ThemeProvider";

export default function ProfileScreen() {
  const colors = useThemeColors();
  const { theme, colorScheme, setTheme } = useThemeProvider();

  const [email, setEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState("Guest");
  const [isSwitchingTheme, setIsSwitchingTheme] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = await getToken();
        if (!token) return;
        const payload = await decodePayload(token);
        setEmail(payload?.email || null);
        setUserName(payload?.email?.split("@")[0] || "User");
      } catch (err) {
        console.error("Failed to decode user:", err);
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await removeToken();
    replace("Login");
  };

  const isDark =
    theme === "dark" || (theme === "system" && colorScheme === "dark");

  const handleToggleTheme = async () => {
    setIsSwitchingTheme(true);
    try {
      await new Promise((r) => setTimeout(r, 400));
      setTheme(isDark ? "light" : "dark");
    } finally {
      setTimeout(() => setIsSwitchingTheme(false), 400);
    }
  };

  return (
    <MainLayout title="Profile" hideNavbar={false}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow p-5 pb-10"
        style={{ backgroundColor: colors.background }}
      >
        <View className="gap-3.5">
          <Text
            className="text-base font-semibold mb-1"
            style={{ color: colors.text }}
          >
            Account
          </Text>

          <Button variant="text" disabled>
            <User size={18} color={colors.disabledText} />
            <Text
              className="ml-2"
              style={{ color: colors.disabledText }}
            >
              {userName}
            </Text>
          </Button>

          <Button variant="text" disabled>
            <Mail size={18} color={colors.disabledText} />
            <Text
              className="ml-2"
              style={{ color: colors.disabledText }}
            >
              {email || "-"}
            </Text>
          </Button>

          <View
            className="my-3"
            style={{ height: 1, backgroundColor: colors.border }}
          />

          <View className="gap-3">
            <Text
              className="text-base font-semibold mb-1"
              style={{ color: colors.text }}
            >
              Preferences
            </Text>

            <Button variant="text" onPress={handleToggleTheme} disabled={isSwitchingTheme}>
              {isSwitchingTheme ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : isDark ? (
                <>
                  <Sun size={18} color={colors.text} />
                  <Text className="ml-2" style={{ color: colors.text }}>
                    Switch to Light Mode
                  </Text>
                </>
              ) : (
                <>
                  <Moon size={18} color={colors.text} />
                  <Text className="ml-2" style={{ color: colors.text }}>
                    Switch to Dark Mode
                  </Text>
                </>
              )}
            </Button>
          </View>

          <View className="mt-4">
            <Button
              variant="default"
              color={colors.red}
              onPress={handleLogout}
            >
              <LogOut size={18} color={colors.background} />
              <Text
                className="ml-2 font-semibold"
                style={{ color: colors.background }}
              >
                Logout
              </Text>
            </Button>
          </View>
        </View>
      </ScrollView>
    </MainLayout>
  );
}
