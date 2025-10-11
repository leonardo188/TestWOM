import React from "react";
import { View, Text } from "react-native";
import { Home, User } from "lucide-react-native";
import { navigate } from "../navigation/AppNavigator";
import { useThemeColors } from "../providers/ThemeColors";
import Button from "../components/Button";

export default function Navbar() {
  const colors = useThemeColors();

  const menu = [
    { label: "Home", icon: Home, route: "Home" },
    { label: "Profile", icon: User, route: "Profile" },
  ];

  return (
    <View
      className="flex-row justify-around py-2 border-t"
      style={{
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
      }}
    >
      {menu.map((item) => {
        const Icon = item.icon;
        return (
          <View key={item.route} className="items-center">
            <Button
              variant="icon"
              onPress={() => navigate(item.route as any)}
              className="p-0"
            >
              <Icon size={22} color={colors.text} />
            </Button>
            <Text
              className="text-xs mt-0.5"
              style={{ color: colors.text }}
            >
              {item.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
