import React from "react";
import { createNavigationContainerRef, NavigationContainer, StackActions } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { AppNavigationParamList } from "../types/app-navigation";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import DetailProduct from "../screens/products/DetailScreen";

const Stack = createNativeStackNavigator<AppNavigationParamList>();

export const navigationRef = createNavigationContainerRef<AppNavigationParamList>();

function withReady(fn: () => void) {
  if (navigationRef.isReady()) fn();
}

export function navigate<T extends keyof AppNavigationParamList>(
  screen: T,
  params?: AppNavigationParamList[T]
) {
  withReady(() => navigationRef.navigate(screen as any, params as any));
}

export function replace<T extends keyof AppNavigationParamList>(
  screen: T,
  params?: AppNavigationParamList[T]
) {
  withReady(() =>
    navigationRef.dispatch(StackActions.replace(screen as string, params))
  );
}

export function goBack() {
  withReady(() => navigationRef.goBack());
}

export default function Navigator() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false, animation: "fade", }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="DetailProduct" component={DetailProduct} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
