// OʻAHU TOGETHER — 2027년 2월 가족 하와이 여행 데이터
// 기준: 2027_하와이_가족여행_가이드 (일정 1차안, 2026.12.28)

window.HAWAII_TRIP_DATA = {
  meta: {
    brand: "OʻAHU TOGETHER",
    subtitleEn: "ALOHA, HAWAIʻI · FAMILY TRIP 2027",
    title: "우리들의 하와이",
    tagline: "푸른 바다에서 뛰놀고, 함께 떠나는 오아후의 여덟 날.",
    dateRange: "2027. 02. 08 – 02. 15",
    startDateISO: "2027-02-08T11:50:00-10:00",
    duration: "7박 8일",
    headcount: "11명",
    stays: "빌리지 & 가든인",
    version: "최종 투표 반영 · 2026.12.29",
    disclaimer: "11명 전원 투표 반영판 · 현지 하와이 시간 기준 · 유료체험은 예약 전 제안 일정이며, 날씨·참가 동의·잔여석에 따라 조정됩니다."
  },

  phases: [
    { days: "월–수", title: "빌리지 · 바다", desc: "휴식과 물놀이", range: [1, 2, 3] },
    { days: "목–금", title: "체험 투어", desc: "차량 1대", range: [4, 5] },
    { days: "토–일", title: "섬 일주", desc: "차량 2대 · 전원", range: [6, 7, 8] }
  ],

  members: [
    { name: "준영", arrival: "월 1차", stay: "빌리지", role: "총괄 기획 · 2호차 주 운전자" },
    { name: "건희", arrival: "월 1차", stay: "빌리지", role: "가족" },
    { name: "강희", arrival: "월 1차", stay: "빌리지", role: "가족" },
    { name: "서준", arrival: "월 1차", stay: "가든인", role: "가족" },
    { name: "서준맘", arrival: "월 1차", stay: "가든인", role: "가족" },
    { name: "브레드", arrival: "화 2차", stay: "빌리지", role: "가족" },
    { name: "은비", arrival: "화 2차", stay: "빌리지", role: "가족" },
    { name: "정소영", arrival: "화 2차", stay: "빌리지", role: "가족" },
    { name: "은민", arrival: "화 2차", stay: "빌리지", role: "가족" },
    { name: "은진", arrival: "화 2차", stay: "빌리지", role: "가족" },
    { name: "박광신", arrival: "목 3차", stay: "가든인", role: "1호차 주 운전자" }
  ],

  categories: [
    "일정 변경",
    "체험 추가",
    "교통·동선",
    "식사·쇼핑",
    "비용",
    "기타"
  ],

  statuses: {
    pending: { label: "검토 대기", short: "대기" },
    approved: { label: "반영 완료", short: "반영" },
    hold: { label: "논의 필요", short: "논의" }
  },

  days: [
    {
      day: 1,
      code: "DAY 01",
      shortLabel: "D1",
      weekdayShort: "월",
      dateLabel: "FEB 8 · 월요일",
      title: "첫 만남, 와이키키",
      subtitle: "하와이에 도착해 바다와 느린 오후를 만나는 날",
      summary: "5명 · 렌터카 없음",
      heroPhoto: "assets/photos/lagoon.jpg",
      guideNote: "장거리 비행 후에는 유료 체험을 잡지 않고 컨디션 회복에 집중합니다. 힐튼 빌리지 트로픽스 바 & 그릴(임시 휴업), 레인보우 라나이 조식 뷔페(2027-01-02 종료) 제외하고 대안 식당 이용.",
      items: [
        {
          id: "d1-airport",
          time: "11:50",
          period: "도착",
          title: "호놀룰루 공항 → 숙소",
          desc: "에어프레미아 도착 예정. 입국·수하물 수령 후 XL 차량이나 공항 셔틀로 빌리지 및 가든인 이동. 13:30 전후 점심.",
          participants: ["준영", "건희", "강희", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘",
          cost: "교통비 별도",
          link: "https://www.airpremia.com/a/ko/support/airport/USA/HNL",
          linkLabel: "공항 안내"
        },
        {
          id: "d1-lagoon",
          time: "14:30–16:00",
          period: "오후",
          title: "듀크 카하나모쿠 라군",
          desc: "짐을 보관하고 잔잔한 라군과 야자수, 해변 산책. 체크인 전 물놀이/시설 이용 가능 여부는 호텔 확인.",
          participants: ["준영", "건희", "강희", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘",
          cost: "공개 라군 무료",
          photo: "assets/photos/lagoon.jpg",
          link: "https://hiltonhawaiianvillage.com/experience/beach-and-lagoon/",
          linkLabel: "장소 안내"
        },
        {
          id: "d1-checkin",
          time: "16:00–18:30",
          period: "오후",
          title: "체크인 · 리조트 휴식",
          desc: "각자의 숙소 체크인 및 휴식. 17:45경 빌리지 앞 해변에서 일몰과 야경 구경.",
          participants: ["준영", "건희", "강희", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘",
          cost: "식비 별도",
          photo: "assets/photos/beach.jpg",
          link: "https://hiltonhawaiianvillage.com/experience/",
          linkLabel: "리조트 안내"
        },
        {
          id: "d1-dinner",
          time: "18:30–20:00",
          period: "저녁",
          title: "첫날 함께 저녁",
          desc: "식사 후 준영·건희·강희는 빌리지, 서준·서준맘은 힐튼 가든인으로 복귀.",
          participants: ["준영", "건희", "강희", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘",
          cost: "식비 별도"
        }
      ]
    },
    {
      day: 2,
      code: "DAY 02",
      shortLabel: "D2",
      weekdayShort: "화",
      dateLabel: "FEB 9 · 화요일",
      title: "라군과 두 번째 만남",
      subtitle: "정오 대한항공편으로 5명이 더 합류",
      summary: "5 → 10명 · 도보·버스",
      heroPhoto: "assets/photos/magic.jpg",
      guideNote: "가든인 투숙객도 공개 라군과 해변에서 함께할 수 있습니다. 빌리지 수영장은 등록 투숙객만 이용하는 것으로 계획합니다.",
      items: [
        {
          id: "d2-magic",
          time: "07:30–11:00",
          period: "오전",
          title: "매직 아일랜드 · 알라모아나 비치파크",
          desc: "아침 식사 후 빌리지 근처 요트 항구와 잔디 공원 산책. 가벼운 해변 물놀이, 사진 촬영.",
          participants: ["준영", "건희", "강희", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘",
          cost: "무료",
          photo: "assets/photos/magic.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Magic+Island+Honolulu",
          linkLabel: "지도 보기"
        },
        {
          id: "d2-ke-arrival",
          time: "12:00–14:30",
          period: "합류",
          title: "대한항공 5명 도착 → 공동 점심",
          desc: "대한항공 KE51(2/9 22:20 인천T2 → 2/9 현지 11:10 호놀룰루T2 착륙). 입국·수하물 수령 후 이동, 13:00 전후 숙소에서 기존 팀과 만남. 귀국은 KE52(2/15 14:25).",
          participants: ["브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "브레드 · 은비 · 정소영 · 은민 · 은진",
          cost: "교통·식비 별도"
        },
        {
          id: "d2-sup",
          time: "14:30–17:30",
          period: "오후",
          title: "라군 물놀이와 SUP",
          desc: "잔잔한 라군에서 모두 함께 물놀이. 준영·강희는 희망 시 패들보드 대여. 16:00 신규 투숙팀 체크인 및 휴식.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "10명 전원",
          cost: "라군 무료 / 장비 별도",
          photo: "assets/photos/sup.jpg",
          link: "https://waikikibeachactivities.com/activities/124964",
          linkLabel: "SUP 안내"
        },
        {
          id: "d2-dinner",
          time: "17:30–20:00",
          period: "저녁",
          title: "빌리지 주변 공동 저녁",
          desc: "해변 산책과 저녁식사. 수영장 이용 가능한 투숙객은 리조트에서 가족과 휴식.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "10명 전원",
          cost: "투숙객 시설 포함(조건 확인)",
          photo: "assets/photos/pool.jpg",
          link: "https://hiltonhawaiianvillage.com/experience/pools-and-waterslides/",
          linkLabel: "수영장 안내"
        }
      ]
    },
    {
      day: 3,
      code: "DAY 03",
      shortLabel: "D3",
      weekdayShort: "수",
      dateLabel: "FEB 10 · 수요일",
      title: "바다 위에서의 도전",
      subtitle: "서핑, 거북이, 하늘을 나는 경험, 그리고 저녁 쇼핑",
      summary: "10명 · 근거리 체험",
      heroPhoto: "assets/photos/surf.jpg",
      guideNote: "강희의 스노클링은 금요일 하나우마 베이로 배치. 패러세일링은 날씨·체중·부모 탑승 조건에 따라 최종 선택합니다.",
      items: [
        {
          id: "d3-surf",
          time: "09:00–11:30",
          period: "오전",
          team: "A팀",
          title: "와이키키 서핑",
          desc: "쌍둥이 초보 서핑 강습을 빌리지 해변에서 진행. 물에서 스스로 수영 가능해야 하며 실제 강습 자리 확인.",
          participants: ["준영", "건희", "강희"],
          participantsLabel: "준영(동행) · 건희 · 강희",
          cost: "강습 $110/인 수준",
          photo: "assets/photos/surf.jpg",
          link: "https://waikikibeachactivities.com/activities/124964",
          linkLabel: "강습 안내"
        },
        {
          id: "d3-turtle",
          time: "09:00–11:30",
          period: "동시간대",
          team: "B팀",
          title: "터틀 캐니언",
          desc: "가까운 선착장 Pink Sails 09:00 출항 목표. 약 1시간 30분 동안 거북이 수역 스노클링, 안전 지시 준수.",
          participants: ["서준", "서준맘"],
          participantsLabel: "서준 · 서준맘",
          cost: "$55/인부터",
          photo: "assets/photos/turtle.jpg",
          link: "https://www.pinksailswaikiki.com/tours-cruise-packages/turtle-snorkeling-adventure",
          linkLabel: "상품 안내"
        },
        {
          id: "d3-beach",
          time: "09:00–11:30",
          period: "동시간대",
          team: "C팀",
          title: "라군 · 해변 휴식",
          desc: "느긋한 아침, 공개 라군과 해변 물놀이. 11:30~13:30 모두 점심과 휴식.",
          participants: ["브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "브레드 · 은비 · 정소영 · 은민 · 은진",
          cost: "무료",
          photo: "assets/photos/beach.jpg"
        },
        {
          id: "d3-parasail",
          time: "14:00–16:00",
          period: "오후",
          team: "A팀",
          title: "패러세일링",
          desc: "보트로 해안 이동, 부모와 미성년 동반 탑승. 5~15세는 부모·보호자가 함께 비행해야 하므로 인원 및 조건 확인. 바람이 강하면 연기.",
          participants: ["준영", "강희", "은비", "서준", "서준맘"],
          participantsLabel: "준영 · 강희 · 은비 · 서준 · 서준맘",
          cost: "800ft $89/인+세금",
          photo: "assets/photos/parasail.jpg",
          link: "https://www.h2osportshawaii.com/parasail",
          linkLabel: "상품 안내"
        },
        {
          id: "d3-aquarium",
          time: "14:00–16:00",
          period: "동시간대",
          team: "B팀",
          title: "와이키키 아쿠아리움",
          desc: "버스/택시로 해양 생물 관람과 해변 산책. 건희 동행은 준영 동의하에 브레드가 담당.",
          participants: ["브레드", "건희", "정소영", "은민", "은진"],
          participantsLabel: "브레드 · 건희 · 정소영 · 은민 · 은진",
          cost: "일반 $12, 할인 별도",
          photo: "assets/photos/aquarium.jpg",
          link: "https://www.waikikiaquarium.org/visit/admission-information/",
          linkLabel: "입장 안내"
        },
        {
          id: "d3-alamoana",
          time: "17:00–20:00",
          period: "저녁",
          title: "알라모아나 센터",
          desc: "가족별 쇼핑과 푸드코트 저녁식사. 영업 종료 20:00 기준으로 여유 있게 이동.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "10명 전원",
          cost: "쇼핑·식비 별도",
          photo: "assets/photos/shopping.jpg",
          link: "https://www.alamoanacenter.com/ko/visit/",
          linkLabel: "센터 안내"
        }
      ]
    },
    {
      day: 4,
      code: "DAY 04",
      shortLabel: "D4",
      weekdayShort: "목",
      dateLabel: "FEB 11 · 목요일",
      title: "워터파크 & 마지막 합류",
      subtitle: "한 대의 미니밴으로 공항과 서부 동선을 연결",
      summary: "10 → 11명 · 1호차 인수",
      heroPhoto: "assets/photos/waterpark.jpg",
      guideNote: "1호차는 알라모 7인승 미니밴(11:30~11:30, 4일) 기준. 워터파크팀 복귀는 공항 픽업 지연 시 Uber XL로 전환합니다. 박광신 주 운전자 · 문준영 추가 운전자.",
      updateNotice: "반영 완료: 박광신님 대한항공 KE53(2/11 09:40 호놀룰루T2 도착), 1호차 11:30 인수 · 2호차 2/13 11:30 인수 확정(트립닷컴 알라모 7인승 미니밴 × 2대 기준).",
      items: [
        {
          id: "d4-diamond",
          time: "06:30–08:30",
          period: "이른 오전",
          title: "다이아몬드 헤드 선택 등반",
          desc: "이른 시간 입장 예약 목표. 이동은 더 일찍 출발, 나머지 6명 아침식사·휴식. 은진은 워터파크와 연속 체험이 부담되면 등반 생략. 정소영님은 워터파크 동행까지 연속 일정이라 체력 여건에 따라 선택 조정.",
          participants: ["준영", "은비", "은진", "브레드", "정소영"],
          participantsLabel: "준영 · 은비 · 은진 · 브레드 · 정소영",
          cost: "입장 $5/인 + 이동비",
          photo: "assets/photos/diamond.jpg",
          link: "https://gostateparks.hawaii.gov/diamondhead",
          linkLabel: "예약 안내"
        },
        {
          id: "d4-waterpark",
          time: "09:15–15:00",
          period: "체험",
          team: "A팀",
          title: "웻앤와일드 워터파크",
          desc: "09:15 Uber XL 편도 출발. 수상 슬라이드와 파도풀. 정소영 보호자 동행 제안. 공식 10:30~15:00 운영.(정소영님은 다이아몬드 헤드와 연속 일정 · 미투표 항목이므로 동행 여부 최종 확인)",
          participants: ["강희", "서준", "은민", "은진", "정소영"],
          participantsLabel: "강희 · 서준 · 은민 · 은진 · 정소영",
          cost: "할인가 가정 $44.76(11세) / $52.61(12세+)",
          photo: "assets/photos/waterpark.jpg",
          link: "https://wetnwildhawaii.com/tickets/",
          linkLabel: "티켓 안내"
        },
        {
          id: "d4-car1",
          time: "09:40–12:00",
          period: "동시간대",
          team: "B팀",
          title: "공항 합류 · 1호차 인수",
          desc: "대한항공 KE53(인천T2 20:50 → 호놀룰루T2 09:40) 도착. 준영과 공항에서 만나 무료 셔틀로 알라모 지점 이동, 11:30 1호차(7인승 미니밴) 인수. 박광신 주 운전자 · 문준영 추가 운전자 등록.",
          participants: ["준영", "박광신"],
          participantsLabel: "준영 → 박광신 합류",
          cost: "렌터카·보험 별도"
        },
        {
          id: "d4-lagoon",
          time: "09:15–15:00",
          period: "동시간대",
          team: "C팀",
          title: "빌리지 라군과 휴식",
          desc: "리조트 주변에서 물놀이, 함께 점심. 서준맘은 가든인 투숙이므로 수영장 대신 공개 해변 이용.",
          participants: ["건희", "브레드", "은비", "서준맘"],
          participantsLabel: "건희 · 브레드 · 은비 · 서준맘",
          cost: "무료",
          photo: "assets/photos/lagoon.jpg"
        },
        {
          id: "d4-kapolei",
          time: "15:00–17:30",
          period: "오후",
          title: "워터파크 픽업 · 카폴레이 쇼핑",
          desc: "워터파크 5명과 합류해 7명 탑승. 코스트코·월마트에서 간식과 생수 구매. 차량 짐 적재 한도 고려. 7인승 미니밴 정원 딱 7명(운전자 포함) 탑승이라 큰 짐 구매 시 적재 여유 유의.",
          participants: ["박광신", "준영", "강희", "서준", "은민", "은진", "정소영"],
          participantsLabel: "박광신 · 준영 · 강희 · 서준 · 은민 · 은진 · 정소영",
          cost: "구매비 별도",
          photo: "assets/photos/shopping.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Costco+Kapolei",
          linkLabel: "코스트코 지도"
        },
        {
          id: "d4-dinner",
          time: "18:30–20:00",
          period: "저녁",
          title: "완전체 11명 첫 식사",
          desc: "리조트에서 다시 모여 저녁. 늦어지면 식사시간 조정.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "식비 별도"
        }
      ]
    },
    {
      day: 5,
      code: "DAY 05",
      shortLabel: "D5",
      weekdayShort: "금",
      dateLabel: "FEB 12 · 금요일",
      title: "산호 바다와 금요일 불꽃",
      subtitle: "하나우마 베이와 진주만, 오후에는 바다 위 혹등고래",
      summary: "11명 · 1호차",
      heroPhoto: "assets/photos/hanauma.jpg",
      guideNote: "금요일 오전 하나우마 베이·진주만 분리. 주의: 7인승 미니밴은 운전자 포함 7명 정원이라 박광신이 7명을 드롭(총 8명)하면 정원 초과입니다(1명 별도 이동 또는 8인승 업그레이드 검토). 정소영님은 하나우마 베이·진주만 둘 다 투표해 한 곳 선택 필요.",
      items: [
        {
          id: "d5-hanauma",
          time: "07:00–13:00",
          period: "오전",
          team: "A팀",
          title: "하나우마 베이 (7명)",
          desc: "1호차로 박광신이 7명 드롭(8인승 최대 8명). 08:00 입장 목표, 교육 후 스노클링, 해변 휴식. 12:00 전후 복귀는 차량 2대 또는 7인 탑승 셔틀/대형 차량 비교. ※ 7인승 미니밴 기준 박광신 운전 드롭 시 6명만 탑승 가능(7명 전원 탑승 시 8인승 업그레이드 필요). 정소영님도 희망 투표해 진주만과 최종 선택 필요.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "은비", "브레드"],
          participantsLabel: "준영 · 건희 · 강희 · 서준 · 서준맘 · 은비 · 브레드",
          cost: "13세+ $25+수수료 / 12세 이하 무료",
          photo: "assets/photos/hanauma.jpg",
          link: "https://honolulu.gov/dpr/hanauma-bay-nature-preserve",
          linkLabel: "예약 안내"
        },
        {
          id: "d5-pearl",
          time: "09:00–13:00",
          period: "동시간대",
          team: "B팀",
          title: "진주만 (4명)",
          desc: "하나우마 드롭 후 1호차로 호텔 복귀, 09:00 전후 진주만 출발. 방문자센터와 역사 전시 중심. USS Arizona Memorial 보트는 별도 예약 가능할 때만. (정소영님은 하나우마 베이와 동시간대 중복 투표 — 최종 선택 필요)",
          participants: ["박광신", "정소영", "은민", "은진"],
          participantsLabel: "박광신 · 정소영 · 은민 · 은진",
          cost: "방문자센터 무료 / 주차·승선 별도",
          photo: "assets/photos/pearl.jpg",
          link: "https://www.nps.gov/perl/uss-arizona-memorial-programs.htm",
          linkLabel: "공식 안내"
        },
        {
          id: "d5-whale",
          time: "14:30–16:30",
          period: "오후",
          team: "A팀",
          title: "혹등고래 관찰 크루즈",
          desc: "※ 하나우마 베이(13:00 복귀)와 선착장 체크인(14:00) 간격이 1시간으로 촉박합니다. 14:00 선착장 체크인 목표. 2월은 혹등고래 관찰 시즌. 가족 동반 제안, 실제 출항과 좌석 확인.",
          participants: ["준영", "건희", "강희", "박광신", "서준", "서준맘"],
          participantsLabel: "준영 · 건희 · 강희 · 박광신 · 서준 · 서준맘",
          cost: "$47/인부터",
          photo: "assets/photos/whale.jpg",
          link: "https://www.pinksailswaikiki.com/tours-cruise-packages/whale-watching",
          linkLabel: "크루즈 안내"
        },
        {
          id: "d5-resort",
          time: "14:30–16:30",
          period: "동시간대",
          team: "B팀",
          title: "해변 · 리조트 물놀이",
          desc: "라군과 해변 중심으로 휴식. 빌리지 등록 투숙객은 수영장 이용.",
          participants: ["브레드", "은비", "정소영", "은민", "은진"],
          participantsLabel: "브레드 · 은비 · 정소영 · 은민 · 은진",
          cost: "무료 또는 숙박 포함",
          photo: "assets/photos/pool.jpg"
        },
        {
          id: "d5-fireworks",
          time: "17:30–20:00",
          period: "저녁",
          title: "훌리훌리 치킨 & 해변 불꽃놀이",
          desc: "Village Green에서 훌리훌리 치킨 저녁. 19:15 관람 위치 확보, 19:45 빌리지 불꽃놀이. 바람·기상에 따라 변경 가능.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "불꽃 관람 무료 / 식비 별도",
          photo: "assets/photos/fireworks.jpg",
          link: "https://hiltonhawaiianvillage.com/events/friday-night-fireworks/",
          linkLabel: "불꽃놀이 안내"
        }
      ]
    },
    {
      day: 6,
      code: "DAY 06",
      shortLabel: "D6",
      weekdayShort: "토",
      dateLabel: "FEB 13 · 토요일",
      title: "노스쇼어, 북쪽 해안을 따라",
      subtitle: "11명 전원이 함께 자연·맛집·일몰을 즐기는 드라이브",
      summary: "11명 · 2호차 추가",
      heroPhoto: "assets/photos/sunset.jpg",
      guideNote: "두 차는 같은 경로로 이동합니다. 지연 시 돌 농장 열차를 생략하고 노스쇼어 일몰을 우선합니다.",
      items: [
        {
          id: "d6-car2",
          time: "08:00–12:30",
          period: "오전",
          title: "2호차 인수 및 출발",
          desc: "아침·라군·휴식. 11:30 공항 알라모 지점에서 2호차(7인승 미니밴, 2일) 인수(주 운전자 문준영). 11:30~11:30 24시간 단위 과금으로 1일치 절약. 12:30 모두 함께 북부 출발.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "렌터카·보험 별도"
        },
        {
          id: "d6-dole",
          time: "13:15–14:15",
          period: "오후",
          title: "돌 파인애플 농장",
          desc: "파인애플 아이스크림, 기념사진, 대기시간이 짧으면 열차 체험. 09:30~17:30 운영.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "입장 무료 / 체험 별도",
          photo: "assets/photos/dole.jpg",
          link: "https://www.doleplantation.com/tours/",
          linkLabel: "농장 안내"
        },
        {
          id: "d6-haleiwa",
          time: "14:40–15:40",
          period: "오후",
          title: "할레이바 · 지오반니 새우트럭",
          desc: "노스쇼어의 작은 마을에서 마늘새우 점심과 상점 구경. 늦으면 대기 줄·마감시간 고려해 대체 식당.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "식비 별도",
          photo: "assets/photos/haleiwa.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Giovanni+Shrimp+Truck+Haleiwa",
          linkLabel: "지도 보기"
        },
        {
          id: "d6-waimea",
          time: "16:00–16:40",
          period: "오후",
          title: "와이메아 베이",
          desc: "웅장한 겨울 파도와 북부 해안 경관을 육상에서 감상. 높은 파도·해류로 수영하지 않는 일정.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "무료",
          photo: "assets/photos/waimea.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Waimea+Bay+Oahu",
          linkLabel: "지도 보기"
        },
        {
          id: "d6-sunset",
          time: "17:00–18:30",
          period: "저녁",
          title: "선셋비치 일몰",
          desc: "가족 단체사진과 오아후 북쪽 바다 일몰. 이후 19:30~20:30 와이키키 복귀, 간단한 저녁.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "무료",
          photo: "assets/photos/sunset.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Sunset+Beach+Oahu",
          linkLabel: "지도 보기"
        }
      ]
    },
    {
      day: 7,
      code: "DAY 07",
      shortLabel: "D7",
      weekdayShort: "일",
      dateLabel: "FEB 14 · 일요일",
      title: "영화 속 풍경과 동부 해안",
      subtitle: "드라마틱한 쿠알로아 산맥, 푸른 라니카이, 마지막 가족 저녁",
      summary: "11명 · 차량 2대 공동 이동",
      heroPhoto: "assets/photos/kualoa.jpg",
      guideNote: "기본 2팀 또는 짚라인 3팀 중 하나만 시행합니다. 쿠알로아 이외에는 전원이 차량 2대로 공동 동선을 유지합니다.",
      items: [
        {
          id: "d7-movie",
          time: "07:30–12:30",
          period: "오전",
          team: "A팀",
          title: "영화 촬영지 투어 (6명)",
          desc: "07:30 출발, 08:30 랜치 도착. 09:15 전후 90분 영화 촬영지 투어 희망. 쥬라기 월드의 자연과 촬영지 배경.",
          participants: ["준영", "건희", "강희", "정소영", "은민", "은진"],
          participantsLabel: "준영 · 건희 · 강희 · 정소영 · 은민 · 은진",
          cost: "13세+ $59.95 / 12세 이하 $39.95",
          photo: "assets/photos/kualoa.jpg",
          link: "https://www.kualoa.com/tours-and-activities/movie-sites-ranch-tour",
          linkLabel: "투어 안내"
        },
        {
          id: "d7-utv",
          time: "07:30–12:30",
          period: "동시간대",
          team: "B팀",
          title: "UTV 투어 (5명)",
          desc: "2시간 셀프 UTV 투어, 다섯 명 한 차량 가능 여부 확인. 비용 부담이 크면 브레드·서준맘 2명만 UTV, 나머지 9명 영화 투어.",
          participants: ["브레드", "은비", "박광신", "서준맘", "서준"],
          participantsLabel: "브레드 · 은비 · 박광신 · 서준맘 · 서준",
          cost: "13세+ $154.95 / 5~12세 $69.95",
          photo: "assets/photos/utv.jpg",
          link: "https://www.kualoa.com/tours-and-activities/utv-raptor-tour",
          linkLabel: "UTV 안내"
        },
        {
          id: "d7-zip",
          time: "07:30–12:30",
          period: "선택 옵션",
          team: "대체안",
          isOptional: true,
          title: "대체 옵션 · 짚라인",
          desc: "두 아이가 짚라인을 꼭 원할 경우만 3팀 전환: 짚라인 4, UTV 브레드·은비·서준맘 3, 영화 건희·정소영·은민·은진 4. 보호자 동의 및 신장 142cm·체중 32kg 등 조건 확인.",
          participants: ["준영", "강희", "박광신", "서준"],
          participantsLabel: "준영 · 강희 · 박광신 · 서준",
          cost: "성인 $184.95 / 10~12세 $134.95",
          photo: "assets/photos/zip.jpg",
          link: "https://www.kualoa.com/tours-and-activities/zipline-tour",
          linkLabel: "짚라인 안내"
        },
        {
          id: "d7-lanikai",
          time: "12:30–15:30",
          period: "오후",
          title: "목장 공동 점심 → 카일루아·라니카이",
          desc: "같은 랜치에서 전원 다시 모여 점심 후 동부 해변으로 이동. 주차 상황에 따라 카일루아 중심 산책과 해변 휴식.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "해변 무료 / 식비 별도",
          photo: "assets/photos/lanikai.jpg",
          link: "https://www.google.com/maps/search/?api=1&query=Lanikai+Beach+Oahu",
          linkLabel: "지도 보기"
        },
        {
          id: "d7-makapuu",
          time: "16:00–17:45",
          period: "오후",
          title: "마카푸우 전망대 · 동부 드라이브",
          desc: "해안의 높은 전망대에서 바다 감상. 돌아오는 길 카파훌루 레너즈 베이커리 말라사다 구매(대기시간 허용 시).",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "무료 / 구매비 별도",
          photo: "assets/photos/makapuu.jpg",
          link: "https://leonardshawaii.com/locations/",
          linkLabel: "레너즈 안내"
        },
        {
          id: "d7-last-dinner",
          time: "18:30–20:30",
          period: "저녁",
          title: "마지막 가족 저녁",
          desc: "테디스 버거 또는 가족들이 원한 식당에서 마지막 밤을 함께 보내기.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "식비 별도",
          link: "https://www.google.com/maps/search/?api=1&query=Teddys+Bigger+Burgers+Waikiki",
          linkLabel: "테디스 버거"
        }
      ]
    },
    {
      day: 8,
      code: "DAY 08",
      shortLabel: "D8",
      weekdayShort: "월",
      dateLabel: "FEB 15 · 월요일",
      title: "안녕, 하와이",
      subtitle: "아쉬움을 남기고 한국으로 돌아오는 날",
      summary: "11명 · 차량 2대 반납",
      heroPhoto: "assets/photos/beach.jpg",
      guideNote: "여행가방까지 고려해 차량 두 대 모두 미니밴 우선 비교. 공항에 여유 있게 도착하는 것이 마지막 날 최우선입니다.",
      items: [
        {
          id: "d8-checkout",
          time: "07:30–09:30",
          period: "오전",
          title: "마지막 아침 · 체크아웃",
          desc: "아침식사 후 짐 정리, 예정 체크아웃보다 조금 일찍 출발 준비.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "식비 별도",
          photo: "assets/photos/lagoon.jpg"
        },
        {
          id: "d8-return",
          time: "09:45–11:30",
          period: "이동",
          title: "공항 이동 및 차량 반납",
          desc: "09:45~10:30 공항으로 이동해 일행과 짐 먼저 하차. 박광신·준영은 차량 두 대 반납 후 셔틀로 출국 터미널 합류. 2/15 미국 공휴일 운영 확인.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "차량 반납"
        },
        {
          id: "d8-flight",
          time: "11:30–14:20",
          period: "출국",
          title: "호놀룰루 공항 → 인천",
          desc: "탑승수속, 수하물, 보안검색, 간단한 식사. 14:20 에어프레미아 YP152(준영·건희·강희) / 14:25 대한항공 KE52(브레드·은비·정소영·은민·은진), 같은 T2 출발.",
          participants: ["준영", "건희", "강희", "서준", "서준맘", "브레드", "은비", "정소영", "은민", "은진", "박광신"],
          participantsLabel: "11명 전원",
          cost: "항공권 확인",
          link: "https://www.airpremia.com/a/ko/support/airport/USA/HNL",
          linkLabel: "출국 안내"
        }
      ]
    }
  ],

  vehicles: [
    {
      num: "01",
      title: "목요일부터 1호차",
      period: "2/11(목) 11:30 ~ 2/15(월) 11:30 · 4일 · 알라모 7인승 미니밴",
      drivers: "주 운전자 박광신 · 추가 운전자 문준영",
      note: "트립닷컴 쿠폰 적용 424,498원(완전자차·추가 운전자 1명 무료). 주차: 알라와이 공영주차장($1/시간, 24h 최대 $24). 정원 7명(운전자 포함) — 8명 탑승 시 8인승 오딧세이 검토."
    },
    {
      num: "02",
      title: "토요일부터 2호차",
      period: "2/13(토) 11:30 ~ 2/15(월) 11:30 · 2일 · 알라모 7인승 미니밴",
      drivers: "주 운전자 문준영",
      note: "트립닷컴 230,130원(2대 합계 654,628원). 토·일 11명(6명+5명) 전원 공동 이동, 월요일 11:30 공항 반납."
    }
  ],

  bookings: [
    {
      id: "bk-diamond",
      when: "1/12부터",
      title: "다이아몬드 헤드",
      detail: "2/11 입장 · 30일 전 예약",
      url: "https://gostateparks.hawaii.gov/diamondhead"
    },
    {
      id: "bk-hanauma",
      when: "2/10",
      title: "하나우마 베이",
      detail: "2/12 입장 · 현지 2일 전 직접예약",
      url: "https://honolulu.gov/dpr/hanauma-bay-nature-preserve"
    },
    {
      id: "bk-kualoa",
      when: "사전",
      title: "쿠알로아 랜치",
      detail: "영화·UTV·짚라인 중 선택",
      url: "https://booking.kualoa.com/en"
    },
    {
      id: "bk-water",
      when: "사전",
      title: "워터파크 · 해양체험",
      detail: "참가자·보호자·날씨·최종 요금 확인",
      url: "https://wetnwildhawaii.com/tickets/"
    },
    {
      id: "bk-arizona",
      when: "선택",
      title: "USS Arizona Memorial",
      detail: "승선만 별도 예약 · 방문자센터 무료",
      url: "https://www.nps.gov/perl/uss-arizona-memorial-programs.htm"
    }
  ],

  photoCredits: [
    { label: "POOL / LAGOON / FIREWORKS", credit: "Hilton Hawaiian Village 공식 참고 사진" },
    { label: "BEACH", credit: "Bernard Spragg. NZ · CC0" },
    { label: "MAGIC", credit: "angelcandy.baby · CC BY 2.0" },
    { label: "SURF / WAIMEA / DIAMOND", credit: "Daniel Ramirez · CC BY 2.0" },
    { label: "SUP / PARASAIL", credit: "운영사 공식 참고 사진" },
    { label: "TURTLE / WHALE", credit: "Pink Sails 공식 참고 사진" },
    { label: "WATERPARK", credit: "Wet’n’Wild 공식 참고 사진" },
    { label: "KUALOA", credit: "Prayitno · CC BY 2.0" },
    { label: "UTV / ZIP", credit: "Kualoa Ranch 공식 참고 사진" },
    { label: "DOLE", credit: "Kristina D.C. Hoeppner · CC BY-SA 2.0" },
    { label: "HALEIWA", credit: "Anthony Quintano · CC BY 2.0" },
    { label: "SUNSET", credit: "The Eloquent Peasant · CC BY-SA 4.0" },
    { label: "MAKAPUU", credit: "Ewen Roberts · CC BY 2.0" },
    { label: "HANAUMA", credit: "ErgoSum88 · Public Domain" },
    { label: "LANIKAI", credit: "Cristo Vlahos · CC BY-SA 3.0" },
    { label: "PEARL", credit: "Victor-ny · CC BY-SA 3.0" },
    { label: "AQUARIUM", credit: "Meowmeow10 · CC BY-SA 3.0" },
    { label: "SHOPPING", credit: "Myasuda · CC BY-SA 4.0" }
  ],

  // 처음 화면을 열었을 때 가족 댓글과 기획자 대시보드 동작을 바로 체감할 수 있는 예시 데이터
  sampleComments: [
    {
      id: "c-seed-1",
      day: 3,
      itemId: "d3-parasail",
      itemTitle: "패러세일링",
      author: "서준맘",
      category: "체험 추가",
      text: "서준이가 패러세일링 정말 기대하고 있어요! 혹시 사진/영상 패키지도 현장에서 추가할 수 있는지 미리 알아보면 좋을 것 같아요.",
      status: "pending",
      adminNote: "",
      createdAt: "2026-12-28T10:15:00+09:00",
      isSample: true
    },
    {
      id: "c-seed-2",
      day: 4,
      itemId: "d4-car1",
      itemTitle: "공항 합류 · 1호차 인수",
      author: "박광신",
      category: "교통·동선",
      text: "2/11 09:40 도착으로 확정돼서 렌터카 픽업 시간을 10:30~11:00 사이로 당기면 점심 먹고 카폴레이 쪽으로 여유롭게 넘어갈 수 있을 듯합니다.",
      status: "approved",
      adminNote: "도착 시간 09:40 반영 완료! 렌터카 예약도 10:30 픽업 기준으로 맞추겠습니다.",
      createdAt: "2026-12-28T13:40:00+09:00",
      isSample: true
    },
    {
      id: "c-seed-3",
      day: 5,
      itemId: "d5-hanauma",
      itemTitle: "하나우마 베이 (7명)",
      author: "은비",
      category: "교통·동선",
      text: "돌아올 때 7명이 한 번에 움직이려면 Uber XL 2대 부르는 게 편할까요, 아니면 공식 셔틀이 나을까요? 젖은 옷 상태로 타는 것도 체크해야 할 것 같아요.",
      status: "hold",
      adminNote: "비치 타월 여분 챙기고, 셔틀 vs Uber 2대 요금 비교해서 1월 중 안내할게요.",
      createdAt: "2026-12-28T16:05:00+09:00",
      isSample: true
    },
    {
      id: "c-seed-4",
      day: 7,
      itemId: "d7-zip",
      itemTitle: "대체 옵션 · 짚라인",
      author: "강희",
      category: "일정 변경",
      text: "저 짚라인 꼭 타보고 싶어요! 키랑 몸무게 조건 다 되니까 서준이랑 같이 3팀으로 가면 좋겠습니다!",
      status: "pending",
      adminNote: "",
      createdAt: "2026-12-28T18:20:00+09:00",
      isSample: true
    },
    {
      id: "c-seed-5",
      day: 7,
      itemId: "d7-last-dinner",
      itemTitle: "마지막 가족 저녁",
      author: "정소영",
      category: "식사·쇼핑",
      text: "마지막 날 저녁은 버거도 좋지만 11명 단체 예약이 되는 해산물이나 스테이크 식당도 후보로 하나 같이 보면 어떨까요?",
      status: "pending",
      adminNote: "",
      createdAt: "2026-12-28T20:10:00+09:00",
      isSample: true
    }
  ]
};
