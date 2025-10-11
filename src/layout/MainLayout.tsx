import { goBack } from "@/navigation/AppNavigator";
import AppBar from "../components/AppBar";
import Navbar from "../components/NavBar";
import React from "react";
import { View } from "react-native";

type Props = {
  children: React.ReactNode;
  hideAppBar?: boolean;
  hideNavbar?: boolean;
  showBackButton?: boolean;
  title?: string;
};

export default function MainLayout({
  children,
  hideAppBar = false,
  hideNavbar = false,
  showBackButton = false, 
  title = "",
}: Props) {
  return (
    <View className="flex-1 bg-white dark:bg-black">
      {!hideAppBar && <AppBar title={title} showBackButton={showBackButton} onBackPress={() => goBack()} />}
      <View className="flex-1">{children}</View>
      {!hideNavbar && <Navbar />}
    </View>
  );
}
