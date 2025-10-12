import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import Input from "../components/Input";
import Button from "../components/Button";
import Switch from "../components/Switch";
import { useThemeProvider } from "../providers/ThemeProvider";
import { useThemeColors } from "../providers/ThemeColors";
import { saveToken, getToken } from "../utils/storage";
import { replace } from "../navigation/AppNavigator";
import { generateJWT, signInWithGoogle, verifyJWT } from "../services";

export default function LoginScreen() {
  const { theme, colorScheme, setTheme } = useThemeProvider();
  const colors = useThemeColors();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      if (token && (await verifyJWT(token))) {
        replace("Home");
      }
    };
    checkAuth();
  }, []);

  const isDark =
    theme === "dark" || (theme === "system" && colorScheme === "dark");

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s..]+..[^\s..]+\.[^\s..]+$/;
    if (!value) return "Email tidak boleh kosong";
    if (!emailRegex.test(value)) return "Format email tidak valid";
    return "";
  };

  const validatePassword = (value: string) => {
    if (!value) return "Password tidak boleh kosong";
    return "";
  };

  const handleLogin = async () => {
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    setEmailError(emailErr);
    setPasswordError(passwordErr);

    if (emailErr || passwordErr) return;

    try {
      setLoading(true);
      const token = await generateJWT(email);
      if (token) {
        await saveToken(token);
        Alert.alert("Login success!");
        replace("Home");
      } else {
        Alert.alert("Login dibatalkan");
      }
    } catch {
      Alert.alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleByGoogleLogin = async () => {
    try {
      setLoading(true);
      const token = await signInWithGoogle();
      console.error('Google Sign-In Error:', token);
      if (token) {
        await saveToken(token);
        Alert.alert("Login success!");
        replace("Home");
      } else {
        Alert.alert("Login dibatalkan");
      }
    } catch {
      Alert.alert("Login dengan Google gagal");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    email.length > 0 &&
    password.length > 0 &&
    !validateEmail(email) &&
    !validatePassword(password);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 justify-center px-6"
      style={{ backgroundColor: colors.background }}
    >
      <View className="items-center mb-10">
        <Text
          className="text-4xl font-bold"
          style={{ color: colors.text }}
        >
          Welcome
        </Text>
        <Text
          className="mt-1"
          style={{ color: colors.disabledText }}
        >
          Please log in to continue
        </Text>
      </View>

      <Input
        label="Email"
        type="email"
        leftIcon="Mail"
        value={email}
        onChangeText={(val) => {
          setEmail(val);
          if (emailError) setEmailError("");
        }}
      />
      {emailError && (
        <Text
          className="text-sm mb-1.5"
          style={{ color: colors.red }}
        >
          {emailError}
        </Text>
      )}

      <Input
        label="Password"
        type="password"
        leftIcon="LockKeyhole"
        rightIcon="Lock"
        value={password}
        onChangeText={(val) => {
          setPassword(val);
          if (passwordError) setPasswordError("");
        }}
      />
      {passwordError && (
        <Text
          className="text-sm mb-1.5"
          style={{ color: colors.red }}
        >
          {passwordError}
        </Text>
      )}

      <Button
        onPress={handleLogin}
        loading={loading}
        disabled={!isFormValid}
        className="mt-1"
      >
        Login
      </Button>

      <Button
        variant="outlined"
        color={colors.accent}
        loading={loading}
        onPress={handleByGoogleLogin}
        className="mt-3"
      >
        Continue with Google
      </Button>

      <View
        className="mt-10 pt-4 border-t"
        style={{ borderTopColor: colors.border }}
      >
        <Switch
          label="Dark Mode"
          value={isDark}
          onValueChange={(val) => setTheme(val ? "dark" : "light")}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
