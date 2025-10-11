import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Animated,
  TouchableOpacity,
  TextInputProps,
} from "react-native";
import * as LucideIcons from "lucide-react-native";
import { useThemeColors } from "../providers/ThemeColors";

type InputProps = TextInputProps & {
  label?: string;
  type?: "text" | "email" | "password" | "number" | "textArea";
  leftIcon?: keyof typeof LucideIcons;
  rightIcon?: keyof typeof LucideIcons;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  rows?: number;
};

export default function Input({
  label,
  type = "text",
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  rows = 4,
  value,
  ...rest
}: InputProps) {
  const colors = useThemeColors();
  const [secure, setSecure] = useState(type === "password");
  const [isFocused, setFocused] = useState(false);
  const [animatedValue] = useState(new Animated.Value(value ? 1 : 0));

  const LeftIcon = leftIcon ? (LucideIcons[leftIcon] as React.ElementType) : null;
  const RightIcon = rightIcon ? (LucideIcons[rightIcon] as React.ElementType) : null;

  const handlePasswordToggle = () => setSecure((prev) => !prev);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || !!value ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelTranslateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [16, -10],
  });

  const labelFontSize = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 12],
  });

  const labelLeftOffset = leftIcon ? 40 : 16;

  return (
    <View className="w-full mb-4">
      <View
        style={{
          borderWidth: 1,
          borderColor: isFocused ? colors.accent : colors.border,
          backgroundColor: colors.surface,
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}
      >
        {label && (
          <Animated.Text
            style={{
              position: "absolute",
              left: labelLeftOffset, 
              top: labelTranslateY,
              fontSize: labelFontSize,
              color: isFocused ? colors.accent : colors.disabledText,
              backgroundColor: colors.surface,
              paddingHorizontal: 4,
            }}
          >
            {label}
          </Animated.Text>
        )}

        <View className="flex-row items-center">
          {LeftIcon && (
            <TouchableOpacity
              onPress={onLeftPress}
              activeOpacity={onLeftPress ? 0.7 : 1}
              className="mr-2"
              style={{ marginLeft: 2 }}
            >
              <LeftIcon size={20} color={colors.disabledText} />
            </TouchableOpacity>
          )}

          <TextInput
            {...rest}
            value={value}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            secureTextEntry={type === "password" ? secure : false}
            autoCapitalize={type === "email" ? "none" : "sentences"}
            keyboardType={
              type === "email"
                ? "email-address"
                : type === "number"
                ? "numeric"
                : "default"
            }
            multiline={type === "textArea"}
            numberOfLines={type === "textArea" ? rows : 1}
            textAlignVertical={type === "textArea" ? "top" : "center"}
            placeholder=""
            style={{
              flex: 1,
              fontSize: 16,
              color: colors.text,
              paddingVertical: type === "textArea" ? 8 : 4,
            }}
          />

          {type === "password" ? (
            <TouchableOpacity onPress={handlePasswordToggle}>
              {secure ? (
                <LucideIcons.EyeOff size={20} color={colors.disabledText} />
              ) : (
                <LucideIcons.Eye size={20} color={colors.disabledText} />
              )}
            </TouchableOpacity>
          ) : (
            RightIcon && (
              <TouchableOpacity
                onPress={onRightPress}
                activeOpacity={onRightPress ? 0.7 : 1}
              >
                <RightIcon size={20} color={colors.disabledText} />
              </TouchableOpacity>
            )
          )}
        </View>
      </View>
    </View>
  );
}
