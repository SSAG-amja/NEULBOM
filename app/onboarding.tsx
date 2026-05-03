import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // ================= 1단계: 자녀 및 경제활동 상태 =================
  const [childStatus, setChildStatus] = useState("");
  const [childDate, setChildDate] = useState(""); // 생년월일 또는 출산예정일
  const [economicStatus, setEconomicStatus] = useState("");

  // ================= 2단계: 소득 및 자산 정보 =================
  const [healthInsurance, setHealthInsurance] = useState("");
  const [familySize, setFamilySize] = useState(3);
  const familyOptions = [1, 2, 3, 4, 5, 6];
  const [housing, setHousing] = useState("");
  const [hasCar, setHasCar] = useState<boolean | null>(null);

  // ================= 3단계: 거주 지역 =================
  const [sido, setSido] = useState("");
  const [sigungu, setSigungu] = useState("");

  // ================= 4단계: 심화 온보딩 (추가 혜택) =================
  const [welfareType, setWelfareType] = useState("");
  const [householdChars, setHouseholdChars] = useState<string[]>([]);

  // 다중 선택(가구 특성) 토글 함수
  const toggleChar = (char: string) => {
    setHouseholdChars((prev) =>
      prev.includes(char) ? prev.filter((c) => c !== char) : [...prev, char],
    );
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const finishOnboarding = () => {
    router.replace("/(tabs)");
  };

  // 다음 버튼 활성화 조건
  const isNextDisabled = () => {
    if (step === 1)
      return (
        !childStatus ||
        !economicStatus ||
        (childStatus !== "계획 중이에요" && !childDate)
      );
    if (step === 2) return !healthInsurance || !housing || hasCar === null;
    if (step === 3) return !sido || !sigungu;
    return false; // 4단계는 선택사항이므로 바로 넘어갈 수 있음
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* 상단 프로그레스 바 & 네비게이션 */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={prevStep}
            style={styles.iconButton}
            disabled={step === 1 || step === totalSteps}
          >
            {step > 1 && step < totalSteps && (
              <Ionicons name="chevron-back" size={28} color="#1E293B" />
            )}
          </TouchableOpacity>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(step / totalSteps) * 100}%` },
              ]}
            />
          </View>

          <View style={styles.iconButton} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ==================== 1단계: 필수 온보딩 (자녀/경제활동) ==================== */}
          {step === 1 && (
            <View style={styles.stepContainer}>
              <View style={styles.titleArea}>
                <Text style={styles.stepBadge}>필수 1/3</Text>
                <Text style={styles.title}>현재 아이를 키우고 계신가요?</Text>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.chipContainer}>
                  {["아이가 있어요", "임신 중이에요", "계획 중이에요"].map(
                    (item) => (
                      <TouchableOpacity
                        key={item}
                        style={[
                          styles.chip,
                          childStatus === item && styles.chipActive,
                        ]}
                        onPress={() => {
                          setChildStatus(item);
                          setChildDate(""); // 상태 변경 시 날짜 초기화
                        }}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            childStatus === item && styles.chipTextActive,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    ),
                  )}
                </View>
              </View>

              {/* 자녀 유무에 따른 추가 입력창 노출 */}
              {childStatus === "아이가 있어요" && (
                <View style={[styles.inputCard, styles.fadeIn]}>
                  <Text style={styles.label}>
                    자녀(들)의 생년월일{" "}
                    <Text style={styles.required}>*필수</Text>
                  </Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="예: 2020-05-12, 2022-11-05"
                    placeholderTextColor="#94A3B8"
                    value={childDate}
                    onChangeText={setChildDate}
                  />
                </View>
              )}
              {childStatus === "임신 중이에요" && (
                <View style={[styles.inputCard, styles.fadeIn]}>
                  <Text style={styles.label}>
                    출산 예정일 <Text style={styles.required}>*필수</Text>
                  </Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="예: 2024-10-20"
                    placeholderTextColor="#94A3B8"
                    value={childDate}
                    onChangeText={setChildDate}
                  />
                </View>
              )}

              <View style={styles.divider} />

              <View style={styles.titleArea}>
                <Text style={styles.title}>
                  현재 경제활동 상태는 어떠신가요?
                </Text>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.chipContainer}>
                  {["맞벌이", "외벌이", "휴직/구직중"].map((item) => (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.chip,
                        economicStatus === item && styles.chipActive,
                      ]}
                      onPress={() => setEconomicStatus(item)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          economicStatus === item && styles.chipTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* ==================== 2단계: 필수 온보딩 (소득/자산) ==================== */}
          {step === 2 && (
            <View style={styles.stepContainer}>
              <View style={styles.titleArea}>
                <Text style={styles.stepBadge}>필수 2/3</Text>
                <Text style={styles.title}>
                  정확한 혜택 계산을 위해{"\n"}가구의 소득·자산 정보를
                  알려주세요
                </Text>
              </View>

              <View style={styles.inputCard}>
                <Text style={styles.label}>
                  가구원 수 <Text style={styles.required}>*필수</Text>
                </Text>
                <View style={styles.numberSelectContainer}>
                  {familyOptions.map((num) => (
                    <TouchableOpacity
                      key={num}
                      style={[
                        styles.numberBubble,
                        familySize === num && styles.numberBubbleActive,
                      ]}
                      onPress={() => setFamilySize(num)}
                    >
                      <Text
                        style={[
                          styles.numberText,
                          familySize === num && styles.numberTextActive,
                        ]}
                      >
                        {num}
                        {num === 6 ? "+" : ""}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputCard}>
                <Text style={styles.label}>
                  월 건강보험료 (원) <Text style={styles.required}>*필수</Text>
                </Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="예: 150000"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  value={healthInsurance}
                  onChangeText={setHealthInsurance}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  주거 형태 <Text style={styles.required}>*필수</Text>
                </Text>
                <View style={styles.chipContainer}>
                  {["자가", "전세", "월세"].map((item) => (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.chip,
                        housing === item && styles.chipActive,
                      ]}
                      onPress={() => setHousing(item)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          housing === item && styles.chipTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  차량 보유 여부 <Text style={styles.required}>*필수</Text>
                </Text>
                <View style={styles.chipContainer}>
                  {[true, false].map((val) => (
                    <TouchableOpacity
                      key={val.toString()}
                      style={[styles.chip, hasCar === val && styles.chipActive]}
                      onPress={() => setHasCar(val)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          hasCar === val && styles.chipTextActive,
                        ]}
                      >
                        {val ? "있음" : "없음"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* ==================== 3단계: 필수 온보딩 (지역) ==================== */}
          {step === 3 && (
            <View style={styles.stepContainer}>
              <View style={styles.titleArea}>
                <Text style={styles.stepBadge}>필수 3/3</Text>
                <Text style={styles.title}>거주하시는 지역을 알려주세요</Text>
                <Text style={styles.subtitle}>
                  지자체별 맞춤 지원금을 찾기 위해 필요해요.
                </Text>
              </View>

              <View style={styles.inputCard}>
                <Text style={styles.label}>
                  시/도 (예: 서울특별시){" "}
                  <Text style={styles.required}>*필수</Text>
                </Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="예: 강원특별자치도"
                  placeholderTextColor="#94A3B8"
                  value={sido}
                  onChangeText={setSido}
                />
              </View>

              <View style={styles.inputCard}>
                <Text style={styles.label}>
                  시/군/구 (예: 서초구){" "}
                  <Text style={styles.required}>*필수</Text>
                </Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="예: 춘천시"
                  placeholderTextColor="#94A3B8"
                  value={sigungu}
                  onChangeText={setSigungu}
                />
              </View>
            </View>
          )}

          {/* ==================== 4단계: 심화 온보딩 (추가 혜택 매칭) ==================== */}
          {step === 4 && (
            <View style={styles.stepContainer}>
              <View style={styles.titleArea}>
                <Text style={styles.stepBadge}>심화 (선택)</Text>
                <Text style={styles.title}>더 많은 혜택을 찾아볼까요?</Text>
                <Text style={styles.subtitle}>
                  선택 사항이며, 건너뛰셔도 좋습니다.
                </Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  해당하는 복지 지원 유형이 있나요? (단일 선택)
                </Text>
                <View style={styles.chipContainer}>
                  {[
                    "기초생활수급자",
                    "차상위계층",
                    "한부모가족",
                    "해당 없음",
                  ].map((item) => (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.chip,
                        welfareType === item && styles.chipActive,
                      ]}
                      onPress={() => setWelfareType(item)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          welfareType === item && styles.chipTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  해당하는 가구 특성을 모두 골라주세요 (복수 선택)
                </Text>
                <View style={styles.chipContainer}>
                  {[
                    "다자녀(2명 이상)",
                    "다문화가구",
                    "장애인가구",
                    "조손가구",
                  ].map((item) => {
                    const isSelected = householdChars.includes(item);
                    return (
                      <TouchableOpacity
                        key={item}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => toggleChar(item)}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            isSelected && styles.chipTextActive,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          )}

          {/* ==================== 5단계: 분석 결과 ==================== */}
          {step === 5 && (
            <View
              style={[
                styles.stepContainer,
                { justifyContent: "center", paddingBottom: 50 },
              ]}
            >
              <View style={styles.resultBox}>
                <View style={styles.iconCircle}>
                  <Image
                    source={require("../assets/images/neulbom.png")}
                    style={{ width: 100, height: 100 }}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.resultTitle}>분석 완료</Text>
                <Text style={styles.resultSubtitle}>
                  회원님의 추정 소득 구간
                </Text>

                <View style={styles.highlightBadge}>
                  <Text style={styles.highlightText}>
                    중위소득 80~100% 이하 구간
                  </Text>
                </View>

                <Text style={styles.resultDesc}>
                  입력해주신 데이터를 바탕으로 시스템이 산출했습니다.{"\n"}이제
                  해당 조건에 맞는 맞춤 혜택만 모아서 보여드릴게요.
                </Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* 하단 고정 버튼 */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              isNextDisabled() && styles.primaryButtonDisabled,
            ]}
            onPress={step === totalSteps ? finishOnboarding : nextStep}
            disabled={isNextDisabled()}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              {step === totalSteps
                ? "늘봄 시작하기"
                : step === 4
                  ? "건너뛰기 / 결과 확인"
                  : "다음 단계로"}
            </Text>
            {step < totalSteps && (
              <Ionicons
                name="arrow-forward"
                size={20}
                color="#fff"
                style={{ marginLeft: 8 }}
              />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? 10 : 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: "#F1F5F9",
    borderRadius: 2,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#00B4D8", borderRadius: 2 },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
    flexGrow: 1,
  },
  stepContainer: { flex: 1 },

  titleArea: { marginBottom: 32 },
  stepBadge: {
    fontSize: 13,
    fontWeight: "700",
    color: "#00B4D8",
    textTransform: "uppercase",
    marginBottom: 8,
    letterSpacing: 1,
  },
  title: { fontSize: 24, fontWeight: "800", color: "#0F172A", lineHeight: 34 },
  subtitle: { fontSize: 15, color: "#64748B", marginTop: 8, lineHeight: 22 },

  divider: { height: 1, backgroundColor: "#E2E8F0", marginVertical: 32 },
  fadeIn: { animationDuration: "0.3s", animationName: "fadeIn" },

  inputCard: { marginBottom: 28 },
  inputGroup: { marginBottom: 24 },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 12,
  },
  required: { color: "#00B4D8", fontSize: 13, fontWeight: "500" },
  textInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    padding: 18,
    fontSize: 16,
    color: "#0F172A",
  },

  numberSelectContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  numberBubble: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  numberBubbleActive: {
    backgroundColor: "#F0F9FF",
    borderColor: "#00B4D8",
    shadowColor: "#00B4D8",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  numberText: { fontSize: 16, fontWeight: "600", color: "#64748B" },
  numberTextActive: { color: "#0096B4", fontWeight: "800", fontSize: 18 },

  chipContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  chipActive: {
    borderColor: "#00B4D8",
    backgroundColor: "#F0F9FF",
    shadowColor: "#00B4D8",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  chipText: { fontSize: 15, color: "#64748B", fontWeight: "600" },
  chipTextActive: { color: "#0096B4", fontWeight: "800" },

  resultBox: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F0F9FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  resultSubtitle: { fontSize: 15, color: "#64748B", marginBottom: 24 },
  highlightBadge: {
    backgroundColor: "#00B4D8",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 100,
    marginBottom: 24,
  },
  highlightText: { fontSize: 18, fontWeight: "bold", color: "#FFFFFF" },
  resultDesc: {
    fontSize: 15,
    color: "#475569",
    textAlign: "center",
    lineHeight: 24,
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === "ios" ? 34 : 24,
    paddingTop: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  primaryButton: {
    flexDirection: "row",
    backgroundColor: "#00B4D8",
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#00B4D8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonDisabled: {
    backgroundColor: "#CBD5E1",
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
});
