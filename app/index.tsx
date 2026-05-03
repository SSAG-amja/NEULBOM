import { Redirect } from "expo-router";
import React from "react";

export default function StartPage() {
  // 앱 실행 시 첫 화면을 /onboarding으로 강제 이동시킵니다.
  // 나중에 '로그인 여부'나 '최초 방문 여부'를 체크하는 로직을 여기에 넣으면 됩니다.
  return <Redirect href="/onboarding" />;
}
