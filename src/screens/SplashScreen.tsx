import React, { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { replace } from "../navigation/AppNavigator";
import { getStoredUser } from "../services";
import LottieView from "lottie-react-native";

export default function SplashScreen() {
  useEffect(() => {
    const init = async () => {
      try {
        const user = await getStoredUser();
        if (user) replace("Home");
        else replace("Login");
      } catch (err) {
        console.error("Auth check failed:", err);
        replace("Login");
      }
    };

    const delay = setTimeout(init, 3210);
    return () => clearTimeout(delay);
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-white dark:bg-black">
      <LottieView source={require("../assets/animations/login.json")} autoPlay loop style={{ width: 400, height: 400 }} />
    </View>
  );
}
