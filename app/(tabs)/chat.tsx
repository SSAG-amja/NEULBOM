import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ChatScreen() {
  const quickActions = ["신청 방법", "주변 시설 더보기", "예상 지원금 확인"];

  return (
    <SafeAreaView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={styles.aiIconContainer}>
          <Ionicons name="robot-outline" size={24} color="#00B4D8" />
          <View style={styles.onlineBadge} />
        </View>
        <View>
          <Text style={styles.headerTitle}>AI 맞춤 돌봄 상담사</Text>
          <Text style={styles.headerSubtitle}>온라인</Text>
        </View>
      </View>

      {/* 채팅 영역 */}
      <ScrollView contentContainerStyle={styles.chatContainer}>
        {/* AI 메시지 */}
        <View style={styles.messageRow}>
          <View style={styles.aiIconSmall}>
            <Ionicons name="robot-outline" size={16} color="#fff" />
          </View>
          <View style={styles.aiBubble}>
            <Text style={styles.aiText}>
              안녕하세요! 곰두리맘님 가정을 위한 맞춤형 돌봄 상담사입니다.
              온보딩 데이터를 기반으로 주변 시설의 잔여 정원이나 지원금 정보를
              바로 알려드릴 수 있어요. 무엇이 궁금하신가요?
            </Text>
          </View>
        </View>

        {/* 사용자 메시지 */}
        <View style={[styles.messageRow, { justifyContent: "flex-end" }]}>
          <View style={styles.userBubble}>
            <Text style={styles.userText}>
              우리 아이 4시에 하원하고 갈 수 있는 근처 다함께돌봄센터가 있을까?
              빈자리도 같이 알려줘.
            </Text>
          </View>
        </View>

        {/* AI 메시지 */}
        <View style={styles.messageRow}>
          <View style={styles.aiIconSmall}>
            <Ionicons name="robot-outline" size={16} color="#fff" />
          </View>
          <View style={styles.aiBubble}>
            <Text style={styles.aiText}>
              네, 현재 거주하시는 곳 근처 '별빛 다함께돌봄센터'에 4시 이후 이용
              가능한 자리가 2석 있습니다. 댁의 소득 구간에서는 월 50,000원만
              부담하시면 됩니다. 신청 링크를 보내드릴까요?
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 하단 입력 영역 */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.bottomArea}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickActionScroll}
          >
            {quickActions.map((action) => (
              <TouchableOpacity key={action} style={styles.quickActionButton}>
                <Text style={styles.quickActionText}>{action}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputContainer}>
            <TouchableOpacity>
              <Ionicons name="add" size={24} color="#868E96" />
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder="궁금한 점을 물어보세요..."
              placeholderTextColor="#868E96"
            />
            <TouchableOpacity style={{ marginRight: 10 }}>
              <Ionicons name="mic-outline" size={24} color="#868E96" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="send" size={24} color="#adb5bd" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
    gap: 12,
  },
  aiIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#E0F7FA",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  onlineBadge: {
    width: 10,
    height: 10,
    backgroundColor: "#4CAF50",
    borderRadius: 5,
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: "#fff",
  },
  headerTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  headerSubtitle: { fontSize: 12, color: "#4CAF50", marginTop: 2 },
  chatContainer: { padding: 20, gap: 20 },
  messageRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  aiIconSmall: {
    width: 28,
    height: 28,
    backgroundColor: "#00B4D8",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  aiBubble: {
    backgroundColor: "#F1F3F5",
    padding: 16,
    borderRadius: 20,
    borderTopLeftRadius: 4,
    maxWidth: "80%",
  },
  aiText: { fontSize: 14, color: "#333", lineHeight: 22 },
  userBubble: {
    backgroundColor: "#00B4D8",
    padding: 16,
    borderRadius: 20,
    borderTopRightRadius: 4,
    maxWidth: "80%",
  },
  userText: { fontSize: 14, color: "#fff", lineHeight: 22 },
  bottomArea: { backgroundColor: "#F8F9FA", paddingBottom: 20 },
  quickActionScroll: { paddingHorizontal: 20, marginBottom: 10 },
  quickActionButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DEE2E6",
    marginRight: 8,
  },
  quickActionText: { color: "#495057", fontSize: 13 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#DEE2E6",
  },
  input: { flex: 1, fontSize: 14, color: "#333", paddingHorizontal: 10 },
});
