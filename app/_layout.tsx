import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      {/* screenOptions에서 headerShown: false를 주어 상단 헤더를 일괄적으로 숨깁니다. */}
      <Stack screenOptions={{ headerShown: false }}>
        {/* 1. 시작 페이지 (index.tsx) */}
        <Stack.Screen name="index" />

        {/* 2. 온보딩 화면 (onboarding.tsx) */}
        <Stack.Screen name="onboarding" />

        {/* 3. 메인 탭 화면 ((tabs) 폴더) */}
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
