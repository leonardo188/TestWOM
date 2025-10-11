import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AppNavigationParamList } from "./app-navigation";

export type AppNavigation<T extends keyof AppNavigationParamList> =
  NativeStackNavigationProp<AppNavigationParamList, T>;
