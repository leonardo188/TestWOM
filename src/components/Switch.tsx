import React from "react";
import { View, Text, Switch as RNSwitch } from "react-native";
import { useThemeColors } from "../providers/ThemeColors";
import Button from "../components/Button";

interface SwitchProps {
  value: boolean;
  onValueChange: (val: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export default function Switch({
  value,
  onValueChange,
  label,
  disabled = false,
}: SwitchProps) {
  const colors = useThemeColors();

  return (
    <View className="flex-row items-center justify-between py-2">
      {label && (
        <Button
          variant="text"
          disabled={disabled}
          onPress={() => !disabled && onValueChange(!value)}
        >
          <Text
            className="font-medium"
            style={{
              color: disabled ? colors.disabledText : colors.text,
            }}
          >
            {label}
          </Text>
        </Button>
      )}

      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        thumbColor={value ? colors.surface : colors.disabledBg}
        trackColor={{
          false: colors.border,
          true: colors.accent,
        }}
      />
    </View>
  );
}
