import React from "react";
import { Modal, View, Text } from "react-native";
import { useThemeColors } from "../providers/ThemeColors";
import Button from "../components/Button";

type Props = {
  visible: boolean;
  title?: string;
  message?: string;
  leftText?: string;
  rightText?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
};

export default function CustomModal({
  visible,
  title,
  message,
  leftText,
  rightText,
  onLeftPress,
  onRightPress,
}: Props) {
  const colors = useThemeColors();
  if (!visible) return null;

  const hasLeft = !!leftText;
  const hasRight = !!rightText;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 justify-center items-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
        <View
          className="w-full rounded-2xl border p-5"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          {title && (
            <Text className="text-lg font-semibold mb-2" style={{ color: colors.text }}>
              {title}
            </Text>
          )}

          {message && (
            <Text className="text-base mb-5 opacity-80" style={{ color: colors.text }}>
              {message}
            </Text>
          )}

          <View
            className="flex-row gap-3"
            style={{
              justifyContent: hasLeft && hasRight ? "space-between" : "center",
            }}
          >
            {hasLeft && (
              <View className="flex-1">
                <Button variant="outlined" color={colors.red} onPress={onLeftPress}>
                  {leftText}
                </Button>
              </View>
            )}
            {hasRight && (
              <View className="flex-1">
                <Button variant="default" color={colors.accent} onPress={onRightPress}>
                  {rightText}
                </Button>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}
