import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context"; // 1. 안전 영역 라이브러리 추가

export default function TabLayout() {
  return (
    // 2. SafeAreaView로 Tabs 전체를 감싸줍니다.
    // edges={['top']}을 주면 기기 상단바(노치) 영역만 피하고, 하단 탭 바는 정상적으로 바닥에 붙습니다.
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }} edges={["top"]}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#00B4D8",
          tabBarInactiveTintColor: "#868E96",
          headerShown: false,
          tabBarStyle: {
            height: 65,
            paddingBottom: 10,
            paddingTop: 5,
            backgroundColor: "#ffffff",
            borderTopWidth: 1,
            borderTopColor: "#E9ECEF",
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "500",
            marginTop: 2,
          },
        }}
      >
        {/* 기존의 Tabs.Screen 코드들 그대로 유지 */}
        <Tabs.Screen
          name="index"
          options={{
            title: "지도",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "location" : "location-outline"}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="benefits"
          options={{
            title: "혜택",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "gift" : "gift-outline"}
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: "AI 상담",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={
                  focused
                    ? "chatbubble-ellipses"
                    : "chatbubble-ellipses-outline"
                }
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{ href: null }} // explore 탭 숨기기
        />
      </Tabs>
    </SafeAreaView>
  );
}
