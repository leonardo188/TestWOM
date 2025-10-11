import React from "react";
import {
  TouchableOpacity,
  ActivityIndicator,
  Text,
  View,
  TouchableOpacityProps,
} from "react-native";
import { useThemeColors } from "../providers/ThemeColors";

type Variant = "default" | "outlined" | "text" | "icon";

interface ButtonProps extends TouchableOpacityProps {
  loading?: boolean;
  disabled?: boolean;
  variant?: Variant;
  color?: string;
  children?: React.ReactNode;
  size?: number;
}

export default function Button({
  loading = false,
  disabled = false,
  variant = "default",
  color,
  children,
  className,
  size = 44,
  ...rest
}: ButtonProps) {
  const colors = useThemeColors();
  const baseColor = color || colors.accent;

  const getStyle = () => {
    const disabledStyle = {
      bg: colors.disabledBg,
      border: colors.disabledBg,
      text: colors.disabledText,
    };

    if (disabled) return disabledStyle;

    switch (variant) {
      case "outlined":
        return { bg: "transparent", border: baseColor, text: baseColor };
      case "text":
        return { bg: "transparent", border: "transparent", text: baseColor };
      case "icon":
        return { bg: "transparent", border: "transparent", text: color || colors.text };
      default:
        return { bg: baseColor, border: baseColor, text: colors.background };
    }
  };

  const style = getStyle();
  const isIconOnly = variant === "icon";

  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.8}
      disabled={disabled || loading}
      className={`flex-row items-center justify-center border ${
        isIconOnly ? "rounded-full" : "rounded-xl"
      } ${className ?? ""}`}
      style={{
        backgroundColor: style.bg,
        borderColor: style.border,
        width: isIconOnly ? size : undefined,
        height: isIconOnly ? size : undefined,
        paddingVertical: isIconOnly ? 8 : 12,
        paddingHorizontal: isIconOnly ? 8 : 16,
        opacity: disabled ? 0.7 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={style.text} />
      ) : (
        <View className="flex-row items-center justify-center">
          {typeof children === "string" ? (
            <Text className="font-semibold" style={{ color: style.text }}>
              {children}
            </Text>
          ) : (
            children
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}
