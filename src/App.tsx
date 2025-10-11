import React, { useState } from "react";
import { ThemeProvider, useThemeProvider } from "./providers/ThemeProvider";
import AppNavigator, { replace } from "./navigation/AppNavigator";
import CustomModal from "./components/CustomModal";
import useAuthWatcher from "./hooks/useAuthWatcher";
import { removeToken } from "./utils/storage";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useThemeColors } from "./providers/ThemeColors";
import { Platform, StatusBar, View } from "react-native";

function ThemedStatusBar() {
  const colors = useThemeColors();
  const STATUS_BAR_HEIGHT = Platform.OS === "android" ? 24 : 44;

  return (
    <>
      <View style={{ height: STATUS_BAR_HEIGHT, backgroundColor: colors.accent }} />
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.accent}
        translucent={false}
      />
    </>
  )
}

export default function App() {
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  useAuthWatcher(() => setShowExpiredModal(true));

  const handleLoginAgain = async () => {
    await removeToken();
    setShowExpiredModal(false);
    replace("Login");
  };
  
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <ThemedStatusBar />
        <AppNavigator />
        <CustomModal
          visible={showExpiredModal}
          title="Session Expired"
          message="Your login session has expired. Please login again to continue."
          rightText="Login Again"
          onRightPress={handleLoginAgain}
        />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
