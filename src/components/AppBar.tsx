import React from "react";
import { View, Text } from "react-native";
import { useThemeColors } from "../providers/ThemeColors";
import Button from "../components/Button";
import { ChevronLeft } from "lucide-react-native";

type AppBarProps = {
  showBackButton?: boolean;
  onBackPress?: () => void;
  title?: string;
};

export default function AppBar({ 
  showBackButton = false, 
  onBackPress, 
  title = "Welcome" 
}: AppBarProps) {

  const colors = useThemeColors();

  return (
    <View 
      className="flex-row items-center border-b px-4 pt-2 pb-3"
      style={{ 
        backgroundColor: colors.surface, 
        borderBottomColor: colors.border 
      }} 
    >
      
      {showBackButton && (
        <Button variant="icon" onPress={onBackPress}>
          <ChevronLeft size={28} color={colors.text} />
        </Button>
      )}

      <Text 
        numberOfLines={1} 
        className="font-semibold text-lg flex-shrink ml-3"
        style={{ 
          color: colors.text, 
          marginLeft: showBackButton ? 12 : 0 
        }} 
      >
        {title}
      </Text>
    </View>
  );
}
