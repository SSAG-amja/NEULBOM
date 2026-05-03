import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// 이전 화면들과 동일하게 노치/상태바 영역을 안전하게 피하기 위해 context 기반 SafeAreaView 사용
import { SafeAreaView } from "react-native-safe-area-context";

export default function BenefitsScreen() {
  const [activeFilter, setActiveFilter] = useState("전체");
  const filters = ["전체", "현금 지원", "바우처", "서비스"];

  // 팝업(Modal) 상태 관리
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBenefit, setSelectedBenefit] = useState<any>(null);

  // 하드코딩된 혜택 데이터 (상세 내용 및 링크 추가)
  const benefits = [
    {
      id: 1,
      title: "부모급여",
      source: "보건복지부",
      amount: "월 700,000원~1,000,000원",
      status: "지원 중",
      category: "현금 지원",
      icon: "cash-outline",
      color: "#F5B041",
      target: "0~23개월 아동을 양육하는 부모",
      description:
        "영아기 돌봄에 집중할 수 있도록 부모에게 지원금을 지급하는 제도입니다. (0~11개월 월 100만원, 12~23개월 월 50만원)",
      applyLink: "https://www.bokjiro.go.kr",
    },
    {
      id: 2,
      title: "아동수당",
      source: "보건복지부",
      amount: "월 100,000원 지급",
      status: "지원 중",
      category: "현금 지원",
      icon: "wallet-outline",
      color: "#4CAF50",
      target: "만 8세 미만 모든 아동",
      description:
        "아동의 건강한 성장과 발달을 돕기 위해 만 8세 미만 모든 아동에게 매월 10만원씩 지급합니다.",
      applyLink: "https://www.bokjiro.go.kr",
    },
    {
      id: 3,
      title: "강원특별자치도 육아기본수당",
      source: "강원도청",
      amount: "월 200,000원 지급",
      status: "신청 가능",
      category: "현금 지원",
      icon: "leaf-outline",
      color: "#8BC34A",
      target: "강원도 내 1~5세 아동",
      description:
        "강원특별자치도 내 거주하는 영유아 양육 가정을 위해 도에서 추가로 지원하는 육아 기본 수당입니다.",
      applyLink: "https://www.gov.kr",
    },
    {
      id: 4,
      title: "다함께돌봄센터",
      source: "춘천시청",
      amount: "월 100,000원 이용권",
      status: "신청 가능",
      category: "바우처",
      icon: "home-outline",
      color: "#9C27B0",
      target: "방과 후 돌봄이 필요한 초등학생",
      description:
        "초등학생을 대상으로 정규교육 이외의 시간 동안 돌봄 서비스를 제공하는 지자체 시설입니다.",
      applyLink: "https://www.chuncheon.go.kr",
    },
    {
      id: 5,
      title: "첫만남이용권",
      source: "국민행복카드",
      amount: "2,000,000원 포인트",
      status: "지급 완료",
      category: "바우처",
      icon: "card-outline",
      color: "#E91E63",
      target: "출생 아동 (주민등록번호 부여 기준)",
      description:
        "출산 초기 양육 부담을 덜어주기 위해 국민행복카드 바우처(포인트) 형태로 200만원을 1회 지급합니다.",
      applyLink: "https://www.voucher.go.kr",
    },
    {
      id: 6,
      title: "아이돌봄서비스",
      source: "여성가족부",
      amount: "시간당 지원 (소득별 차등)",
      status: "신청 가능",
      category: "서비스",
      icon: "ticket-outline",
      color: "#00BCD4",
      target: "만 12세 이하 아동 (맞벌이 등 양육 공백 가정)",
      description:
        "아이돌보미가 가정으로 직접 방문하여 안전하게 아이를 돌봐주는 서비스입니다. 소득에 따라 정부지원금이 차등 적용됩니다.",
      applyLink: "https://idolbom.go.kr",
    },
    {
      id: 7,
      title: "장난감 도서관 무료 대여",
      source: "춘천시 육아종합지원센터",
      amount: "연회비 면제",
      status: "이용 가능",
      category: "서비스",
      icon: "bicycle-outline",
      color: "#FF9800",
      target: "춘천시 거주 영유아 양육 가정",
      description:
        "연령에 맞는 다양한 장난감과 도서를 대여하여 부모의 경제적 부담을 경감하는 서비스입니다.",
      applyLink: "https://www.cceeducare.or.kr",
    },
  ];

  const filteredBenefits =
    activeFilter === "전체"
      ? benefits
      : benefits.filter((item) => item.category === activeFilter);

  // 팝업 열기
  const openBenefitDetail = (benefit: any) => {
    setSelectedBenefit(benefit);
    setModalVisible(true);
  };

  // 링크 이동 (웹 브라우저 열기)
  const handleApplyLink = (url: string) => {
    if (!url) {
      Alert.alert("알림", "온라인 신청 링크가 제공되지 않는 혜택입니다.");
      return;
    }
    Linking.openURL(url).catch((err) =>
      Alert.alert("오류", "링크를 열 수 없습니다."),
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* ================= 팝업 (Modal) ================= */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          {selectedBenefit && (
            <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
              <View style={styles.modalHeader}>
                <View style={styles.modalTitleRow}>
                  <View
                    style={[
                      styles.modalIconBox,
                      { backgroundColor: `${selectedBenefit.color}15` },
                    ]}
                  >
                    <Ionicons
                      name={selectedBenefit.icon as any}
                      size={28}
                      color={selectedBenefit.color}
                    />
                  </View>
                  <View>
                    <Text style={styles.modalTitle}>
                      {selectedBenefit.title}
                    </Text>
                    <Text style={styles.modalSource}>
                      {selectedBenefit.source} · {selectedBenefit.category}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color="#64748B" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalAmountBox}>
                <Text style={styles.modalAmountLabel}>지원 금액</Text>
                <Text
                  style={[
                    styles.modalAmountValue,
                    { color: selectedBenefit.color },
                  ]}
                >
                  {selectedBenefit.amount}
                </Text>
              </View>

              <ScrollView
                style={styles.modalBody}
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.infoSection}>
                  <Text style={styles.infoTitle}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#00B4D8"
                    />{" "}
                    지원 대상
                  </Text>
                  <Text style={styles.infoText}>{selectedBenefit.target}</Text>
                </View>

                <View style={styles.infoSection}>
                  <Text style={styles.infoTitle}>
                    <Ionicons name="document-text" size={16} color="#00B4D8" />{" "}
                    상세 내용
                  </Text>
                  <Text style={styles.infoText}>
                    {selectedBenefit.description}
                  </Text>
                </View>
              </ScrollView>

              <View style={styles.modalButtonRow}>
                <TouchableOpacity
                  style={styles.cancelModalButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelModalButtonText}>닫기</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.applyModalButton}
                  onPress={() => handleApplyLink(selectedBenefit.applyLink)}
                >
                  <Text style={styles.applyModalButtonText}>신청하러 가기</Text>
                  <Ionicons
                    name="open-outline"
                    size={18}
                    color="#fff"
                    style={{ marginLeft: 6 }}
                  />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </Modal>

      {/* ================= 메인 화면 ================= */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>우리 아이 맞춤 혜택</Text>
        <View style={styles.profileBadge}>
          <Ionicons name="person-outline" size={12} color="#666" />
          <Text style={styles.profileBadgeText}>4세, 외벌이 가정</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.totalAmountCard}>
          <Text style={styles.totalAmountTitle}>
            이번 달 받을 수 있는 현금 혜택
          </Text>
          <Text style={styles.totalAmountValue}>총 1,000,000 원</Text>
          <View style={styles.totalAmountFooter}>
            <Ionicons name="alert-circle" size={14} color="#FFF" />
            <Text style={styles.totalAmountSubText}>
              신청 가능한 혜택이 3건 대기 중이에요!
            </Text>
          </View>
        </View>

        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  activeFilter === filter && styles.filterButtonActive,
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === filter && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.listContainer}>
          {filteredBenefits.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => openBenefitDetail(item)} // 카드 클릭 시 모달 오픈
              activeOpacity={0.8}
            >
              <View style={styles.cardTop}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: `${item.color}15` },
                  ]}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={24}
                    color={item.color}
                  />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardSource}>
                    {item.source} · {item.category}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === "지원 중" ||
                    item.status === "지급 완료" ||
                    item.status === "이용 가능"
                      ? styles.statusActive
                      : styles.statusAvailable,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === "지원 중" ||
                      item.status === "지급 완료" ||
                      item.status === "이용 가능"
                        ? styles.statusTextActive
                        : styles.statusTextAvailable,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
              <View style={styles.cardBottom}>
                <Text style={styles.amountText}>{item.amount}</Text>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingBottom: 15,
  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#333" },
  profileBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E9ECEF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  profileBadgeText: { fontSize: 13, color: "#495057", fontWeight: "500" },

  totalAmountCard: {
    backgroundColor: "#00B4D8",
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#00B4D8",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  totalAmountTitle: {
    color: "#E0F7FA",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  totalAmountValue: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "900",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  totalAmountFooter: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignSelf: "flex-start",
    gap: 6,
  },
  totalAmountSubText: { color: "#FFFFFF", fontSize: 13, fontWeight: "600" },

  filterContainer: { paddingHorizontal: 20, paddingBottom: 16 },
  filterButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: "#F1F3F5",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  filterButtonActive: { backgroundColor: "#00B4D8", borderColor: "#00B4D8" },
  filterText: { color: "#495057", fontSize: 15, fontWeight: "600" },
  filterTextActive: { color: "#fff", fontWeight: "700" },

  listContainer: { paddingHorizontal: 20, paddingBottom: 30 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F1F3F5",
  },
  cardTop: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardInfo: { flex: 1 },
  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  cardSource: { fontSize: 13, color: "#64748B" },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 8,
  },
  statusAvailable: { backgroundColor: "#FFF8E1" },
  statusActive: { backgroundColor: "#E3F2FD" },
  statusText: { fontSize: 12, fontWeight: "700" },
  statusTextAvailable: { color: "#F57F17" },
  statusTextActive: { color: "#1E88E5" },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  amountText: { fontSize: 18, fontWeight: "800", color: "#00B4D8" },

  // 모달(팝업) 관련 스타일
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    maxHeight: "80%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  modalTitleRow: { flexDirection: "row", alignItems: "center" },
  modalIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 4,
  },
  modalSource: { fontSize: 13, color: "#64748B" },
  closeButton: { padding: 4 },

  modalAmountBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  modalAmountLabel: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
    marginBottom: 4,
  },
  modalAmountValue: { fontSize: 22, fontWeight: "900" },

  modalBody: { marginBottom: 20 },
  infoSection: { marginBottom: 16 },
  infoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#334155",
    marginBottom: 8,
  },
  infoText: { fontSize: 14, color: "#475569", lineHeight: 22, paddingLeft: 4 },

  modalButtonRow: { flexDirection: "row", gap: 12 },
  cancelModalButton: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  cancelModalButtonText: { color: "#475569", fontSize: 16, fontWeight: "700" },
  applyModalButton: {
    flex: 2,
    flexDirection: "row",
    backgroundColor: "#00B4D8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  applyModalButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
