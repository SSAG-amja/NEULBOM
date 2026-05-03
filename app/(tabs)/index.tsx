import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

export default function MapScreen() {
  const KAKAO_JS_KEY = "3e75b29ca76c22e3c711230c948306d8";
  const [activeFilter, setActiveFilter] = useState("전체");
  const [isScrollEnabled, setIsScrollEnabled] = useState(true);

  // 팝업(Modal) 상태 관리
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<any>(null);

  const filters = ["전체", "돌봄시설", "신청·상담·연계", "관리·지원시설"];

  const facilities = [
    {
      id: 1,
      name: "시립석사어린이집",
      lat: 37.854,
      lng: 127.7471,
      type: "돌봄시설",
      dist: "320m",
      address: "춘천시 후석로 10",
      phone: "033-262-5522",
      operatingHours: "평일 07:30~19:30",
      dataSource: "보건복지부 정보공개포털",
      icon: "home",
    },
    {
      id: 2,
      name: "성림어린이집",
      lat: 37.8592,
      lng: 127.7495,
      type: "돌봄시설",
      dist: "650m",
      address: "춘천시 벌말길 118",
      phone: "033-261-1234",
      operatingHours: "평일 07:30~19:30",
      dataSource: "보건복지부 정보공개포털",
      icon: "home",
    },
    {
      id: 3,
      name: "석사 다함께돌봄센터",
      lat: 37.8555,
      lng: 127.742,
      type: "돌봄시설",
      dist: "450m",
      address: "석사동 행정복지센터 2층",
      phone: "033-244-0102",
      operatingHours: "14:00~20:00 (방학 09:00~18:00)",
      dataSource: "춘천시청 아동보육과",
      icon: "sunny",
    },
    {
      id: 4,
      name: "봄내초등학교 병설유치원",
      lat: 37.851,
      lng: 127.748,
      type: "돌봄시설",
      dist: "800m",
      address: "춘천시 벌말길 90",
      phone: "033-264-9102",
      operatingHours: "평일 09:00~17:00",
      dataSource: "교육부 학교알리미",
      icon: "school",
    },
    {
      id: 5,
      name: "석사동 행정복지센터",
      lat: 37.8588,
      lng: 127.7452,
      type: "신청·상담·연계",
      dist: "150m",
      address: "춘천시 후석로 14",
      phone: "033-245-5604",
      operatingHours: "평일 09:00~18:00",
      dataSource: "행정안전부",
      icon: "document-text",
    },
    {
      id: 6,
      name: "춘천시 육아종합지원센터",
      lat: 37.8535,
      lng: 127.7432,
      type: "신청·상담·연계",
      dist: "500m",
      address: "춘천시 우석로 100",
      phone: "033-244-5511",
      operatingHours: "평일 09:00~18:00 (월 휴관)",
      dataSource: "춘천시 육아종합지원센터",
      icon: "chatbubbles",
    },
    {
      id: 7,
      name: "춘천시 가족센터",
      lat: 37.8632,
      lng: 127.7385,
      type: "신청·상담·연계",
      dist: "1.1km",
      address: "춘천시 공지로 283",
      phone: "033-251-2800",
      operatingHours: "평일 09:00~18:00",
      dataSource: "여성가족부 가족센터",
      icon: "people",
    },
    {
      id: 8,
      name: "강원특별자치도 여성가족연구원",
      lat: 37.8558,
      lng: 127.746,
      type: "관리·지원시설",
      dist: "400m",
      address: "춘천시 외솔길 25",
      phone: "033-248-6300",
      operatingHours: "평일 09:00~18:00",
      dataSource: "강원특별자치도청",
      icon: "analytics",
    },
    {
      id: 9,
      name: "춘천시청 (보육아동과)",
      lat: 37.8813,
      lng: 127.7298,
      type: "관리·지원시설",
      dist: "2.8km",
      address: "춘천시 시청길 11",
      phone: "033-250-3114",
      operatingHours: "평일 09:00~18:00",
      dataSource: "춘천시청 홈페이지",
      icon: "business",
    },
  ];

  const filteredFacilities =
    activeFilter === "전체"
      ? facilities
      : facilities.filter((fac) => fac.type === activeFilter);

  const getThemeColor = (type: string) => {
    switch (type) {
      case "돌봄시설":
        return "#FF9F43";
      case "신청·상담·연계":
        return "#00B4D8";
      case "관리·지원시설":
        return "#9C27B0";
      default:
        return "#333";
    }
  };

  // 상세 팝업 열기 함수
  const openFacilityDetail = (facility: any) => {
    setSelectedFacility(facility);
    setModalVisible(true);
  };

  // 전화 걸기 기능 함수
  const handleCall = (phone: string) => {
    if (!phone || phone === "정보 없음") {
      Alert.alert("알림", "등록된 전화번호가 없습니다.");
      return;
    }
    const url = `tel:${phone}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Alert.alert("알림", "현재 기기에서 전화 걸기를 지원하지 않습니다.");
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const kakaoMapHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
        <script type="text/javascript" src="https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_JS_KEY}"></script>
        <style>
          html, body { margin: 0; padding: 0; width: 100%; height: 100%; }
          #map { width: 100%; height: 100%; }
          .marker-wrapper { position: relative; display: flex; flex-direction: column; align-items: center; }
          .marker-label { position: absolute; bottom: 25px; display: none; background: #fff; padding: 6px 10px; border-radius: 12px; font-size: 12px; font-weight: 800; color: #333; border: 1px solid #E2E8F0; box-shadow: 0 4px 6px rgba(0,0,0,0.1); white-space: nowrap; z-index: 10; cursor: pointer; }
          .marker-label::after { content: ''; position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); border-width: 5px 5px 0; border-style: solid; border-color: #fff transparent transparent transparent; }
          .marker-dot { width: 20px; height: 20px; border-radius: 50%; border: 2.5px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.3); cursor: pointer; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          // 스크롤 제어를 위해 통신 데이터 형식을 JSON으로 통일합니다.
          document.addEventListener('touchstart', function() {
            if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'TOUCH_START' }));
          }, { passive: true });
          
          document.addEventListener('touchend', function() {
            if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'TOUCH_END' }));
          }, { passive: true });
          
          document.addEventListener('touchcancel', function() {
            if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'TOUCH_END' }));
          }, { passive: true });

          kakao.maps.load(function() {
            var mapContainer = document.getElementById('map');
            var mapOption = { center: new kakao.maps.LatLng(37.8576, 127.7445), level: 6 };
            var map = new kakao.maps.Map(mapContainer, mapOption);
            var facilities = ${JSON.stringify(filteredFacilities)};
            
            kakao.maps.event.addListener(map, 'click', function() {
              var allLabels = document.querySelectorAll('.marker-label');
              allLabels.forEach(function(label) { label.style.display = 'none'; });
            });

            facilities.forEach(function(fac) {
              var position = new kakao.maps.LatLng(fac.lat, fac.lng);
              var color = fac.type === '돌봄시설' ? '#FF9F43' : fac.type === '신청·상담·연계' ? '#00B4D8' : '#9C27B0';
              
              var wrapper = document.createElement('div');
              wrapper.className = 'marker-wrapper';

              var label = document.createElement('div');
              label.className = 'marker-label';
              // 클릭 유도를 위해 아이콘 이모지 추가
              label.innerHTML = fac.name + " <span style='color:#00B4D8;'>ℹ️</span>";

              var dot = document.createElement('div');
              dot.className = 'marker-dot';
              dot.style.backgroundColor = color;

              // 마커(동그라미) 클릭 시 말풍선 표시
              dot.onclick = function(e) {
                e.stopPropagation(); // 맵 클릭 이벤트 방지
                var allLabels = document.querySelectorAll('.marker-label');
                allLabels.forEach(function(el) { el.style.display = 'none'; });
                label.style.display = 'block';
              };

              // 말풍선(이름) 클릭 시 React Native로 시설 ID 전송
              label.onclick = function(e) {
                e.stopPropagation();
                if (window.ReactNativeWebView) {
                  window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', id: fac.id }));
                }
              };

              wrapper.appendChild(label);
              wrapper.appendChild(dot);

              new kakao.maps.CustomOverlay({ position: position, content: wrapper, yAnchor: 1, clickable: true }).setMap(map);
            });
          });
        </script>
      </body>
    </html>
  `;

  return (
    <SafeAreaView style={styles.container}>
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
          {selectedFacility && (
            <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
              <View style={styles.modalHeader}>
                <View
                  style={[
                    styles.typeBadge,
                    {
                      backgroundColor: `${getThemeColor(selectedFacility.type)}15`,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.typeBadgeText,
                      { color: getThemeColor(selectedFacility.type) },
                    ]}
                  >
                    {selectedFacility.type}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color="#64748B" />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalTitle}>{selectedFacility.name}</Text>
              <Text style={styles.modalDistance}>
                내 위치에서 {selectedFacility.dist}
              </Text>

              <View style={styles.modalInfoBox}>
                <View style={styles.modalInfoRow}>
                  <Ionicons
                    name="location"
                    size={16}
                    color="#00B4D8"
                    style={styles.modalIcon}
                  />
                  <Text style={styles.modalInfoText}>
                    {selectedFacility.address}
                  </Text>
                </View>
                <View style={styles.modalInfoRow}>
                  <Ionicons
                    name="time"
                    size={16}
                    color="#00B4D8"
                    style={styles.modalIcon}
                  />
                  <Text style={styles.modalInfoText}>
                    {selectedFacility.operatingHours}
                  </Text>
                </View>
                <View style={styles.modalInfoRow}>
                  <Ionicons
                    name="call"
                    size={16}
                    color="#00B4D8"
                    style={styles.modalIcon}
                  />
                  <Text style={styles.modalInfoText}>
                    {selectedFacility.phone}
                  </Text>
                </View>
              </View>

              <Text style={styles.modalSource}>
                출처: {selectedFacility.dataSource}
              </Text>

              {/* 닫기 / 전화걸기 버튼 영역 */}
              <View style={styles.modalButtonRow}>
                <TouchableOpacity
                  style={styles.cancelModalButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelModalButtonText}>닫기</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.callModalButton}
                  onPress={() => handleCall(selectedFacility.phone)}
                >
                  <Ionicons name="call" size={18} color="#fff" />
                  <Text style={styles.callModalButtonText}>전화걸기</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </Modal>

      {/* ================= 메인 화면 ================= */}
      <View style={styles.topSection}>
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={20} color="#00B4D8" />
            <Text style={styles.locationText}>춘천시 석사동</Text>
            <Ionicons name="chevron-down" size={16} color="#333" />
          </View>
          <Ionicons name="notifications-outline" size={24} color="#333" />
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#868E96" />
          <TextInput
            style={styles.searchInput}
            placeholder="시설명 또는 동네를 검색하세요"
            placeholderTextColor="#868E96"
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={isScrollEnabled}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterBadge,
                activeFilter === filter && styles.filterBadgeActive,
              ]}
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

        <View style={styles.mapWrapper}>
          <WebView
            key={activeFilter}
            originWhitelist={["*"]}
            source={{ html: kakaoMapHtml, baseUrl: "https://localhost" }}
            style={{ flex: 1 }}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            bounces={false}
            overScrollMode="never"
            onMessage={(event) => {
              try {
                const data = JSON.parse(event.nativeEvent.data);

                if (data.type === "TOUCH_START") setIsScrollEnabled(false);
                else if (data.type === "TOUCH_END") setIsScrollEnabled(true);
                else if (data.type === "MARKER_CLICK") {
                  const clickedFacility = facilities.find(
                    (f) => f.id === data.id,
                  );
                  if (clickedFacility) {
                    openFacilityDetail(clickedFacility);
                  }
                }
              } catch (e) {
                console.log("메시지 파싱 에러", e);
              }
            }}
          />
          <TouchableOpacity style={styles.myLocationBtn}>
            <Ionicons name="locate" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>
              {activeFilter === "전체"
                ? "내 주변 추천 시설"
                : `추천 ${activeFilter}`}
            </Text>
            <Text style={styles.countText}>{filteredFacilities.length}곳</Text>
          </View>

          {filteredFacilities.map((fac) => (
            <TouchableOpacity
              key={fac.id}
              style={styles.facilityCard}
              onPress={() => openFacilityDetail(fac)}
            >
              <View
                style={[
                  styles.facilityIcon,
                  { backgroundColor: `${getThemeColor(fac.type)}15` },
                ]}
              >
                <Ionicons
                  name={fac.icon as any}
                  size={24}
                  color={getThemeColor(fac.type)}
                />
              </View>
              <View style={styles.facilityInfo}>
                <View style={styles.titleRow}>
                  <View
                    style={[
                      styles.typeBadge,
                      { backgroundColor: `${getThemeColor(fac.type)}15` },
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeBadgeText,
                        { color: getThemeColor(fac.type) },
                      ]}
                    >
                      {fac.type}
                    </Text>
                  </View>
                  <Text style={styles.distanceBadge}>{fac.dist}</Text>
                </View>

                <Text style={styles.facilityName}>{fac.name}</Text>

                <View style={styles.detailRow}>
                  <Ionicons name="location" size={12} color="#94A3B8" />
                  <Text style={styles.facilityDetail} numberOfLines={1}>
                    {fac.address || "정보 없음"}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="time" size={12} color="#94A3B8" />
                  <Text style={styles.facilityDetail} numberOfLines={1}>
                    {fac.operatingHours || "정보 없음"}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="call" size={12} color="#94A3B8" />
                  <Text style={styles.facilityDetail}>
                    {fac.phone || "정보 없음"}
                  </Text>
                </View>

                <Text style={styles.facilitySource}>
                  출처: {fac.dataSource || "알 수 없음"}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  locationContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
  locationText: { fontSize: 18, fontWeight: "bold", color: "#333" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F5",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: "#333" },
  scrollContent: { paddingBottom: 30 },
  filterScroll: { marginBottom: 10 },
  filterContainer: { paddingHorizontal: 20, gap: 8 },
  filterBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#DEE2E6",
  },
  filterBadgeActive: { backgroundColor: "#00B4D8", borderColor: "#00B4D8" },
  filterText: { fontSize: 14, color: "#495057", fontWeight: "600" },
  filterTextActive: { color: "#fff" },
  mapWrapper: {
    height: 400,
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#E0F2F1",
    position: "relative",
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  myLocationBtn: {
    position: "absolute",
    bottom: 15,
    right: 15,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  listSection: { padding: 20 },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  countText: { fontSize: 14, color: "#00B4D8", fontWeight: "600" },

  facilityCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F8FAFC",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  facilityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    marginTop: 4,
  },
  facilityInfo: { flex: 1 },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  typeBadge: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6 },
  typeBadgeText: { fontSize: 10, fontWeight: "800" },
  distanceBadge: { fontSize: 12, fontWeight: "600", color: "#64748B" },
  facilityName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  facilityDetail: { fontSize: 13, color: "#475569" },
  facilitySource: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 8,
    fontStyle: "italic",
  },

  // 모달(팝업) 관련 스타일
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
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
    marginBottom: 16,
  },
  closeButton: { padding: 4 },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 4,
  },
  modalDistance: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 20,
    fontWeight: "500",
  },
  modalInfoBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  modalInfoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  modalIcon: { width: 20, textAlign: "center" },
  modalInfoText: { flex: 1, fontSize: 15, color: "#334155", lineHeight: 22 },
  modalSource: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 16,
    marginBottom: 24,
    textAlign: "right",
    fontStyle: "italic",
  },

  // 팝업 하단 버튼 영역 스타일
  modalButtonRow: {
    flexDirection: "row",
    gap: 12,
  },
  cancelModalButton: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  cancelModalButtonText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "700",
  },
  callModalButton: {
    flex: 2,
    flexDirection: "row",
    backgroundColor: "#00B4D8",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  callModalButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
