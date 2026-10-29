/**
 * 이 파일에는 문구와 단어만 둡니다.
 * 타입은 `lib/schema.dto.ts`, 화면 구조와 스타일은 `components/`에 있습니다.
 * 화면에 보이는 글자를 고치려면 이 파일만 고치면 됩니다.
 */
import type { HeroCopy, SiteCopy, TimelineCopy } from "./schema.dto";

/* ================================================================== *
 * 사이트 전체
 * ================================================================== */

export const site: SiteCopy = {
  name: "이승환",
  role: "Frontend Engineer",
  email: "seunghwanly@gmail.com",
  skipToContent: "본문으로 건너뛰기",
  metadata: {
    defaultTitle: "이승환 — Frontend Engineer",
    titleTemplate: "%s · 이승환",
    description:
      "Flutter 앱과 React 웹을 만들고 Kotlin·Swift 연동부터 빌드·배포 자동화와 운영 중 오류 추적까지 맡아 온 Frontend Engineer 이승환의 포트폴리오입니다.",
    applicationName: "Seunghwan Lee Portfolio",
    keywords: [
      "Frontend Engineer",
      "Mobile",
      "Flutter",
      "React",
      "TypeScript",
      "Kotlin",
      "Swift",
      "Client Platform",
      "Observability",
    ],
    shareTitle: "이승환 — Frontend Engineer",
    shareDescription:
      "모바일과 웹을 오가며 서비스를 만들고 운영한 이승환의 대표 작업.",
    ogImageAlt:
      "이승환 · Frontend Engineer · 모바일과 웹을 오가며 서비스를 만들고 운영해왔습니다.",
  },
};

/* ================================================================== *
 * Home (`/`) — 나를 만드는 키워드
 * 키워드와 연결은 `lib/keyword-graph.ts`(볼트에서 생성)에 있습니다.
 * ================================================================== */

export const hero: HeroCopy = {
  graphTitle: "나를 만드는 키워드",
  graphHint: "마우스로 휘저어 보세요",
  graphAriaLabel: "경험에서 함께 쓰인 키워드",
  groupLabels: {
    principle: "원칙",
    area: "영역",
    company: "회사",
    service: "서비스",
    tech: "기술",
  },
};

/* ================================================================== *
 * Home (`/`) — Flutter에서 웹으로
 * ================================================================== */

export const timeline: TimelineCopy = {
  title: "Flutter에서 웹으로",
  linkLabel: "자세히 보기",
  stackLabels: {
    flutter: "Flutter 앱",
    flutterWeb: "Flutter Web",
    react: "React 웹",
  },
  steps: [
    {
      id: "relay",
      date: "2020.11",
      title: "봉사로 만든 첫 Flutter 앱",
      summary:
        "동국대와 미국 고등학교 북 셰어링 클럽이 함께 연 기부 마라톤의 참가·기록 앱을 다섯 명이 Flutter와 Firebase로 만들었습니다. 저장소를 공개했고, 커밋의 절반 이상을 맡았습니다.",
      stack: ["flutter"],
      href: "https://github.com/seunghwanly/minimarathon",
    },
    {
      id: "lab",
      date: "2021.04",
      title: "처음 운영에 내보낸 Flutter",
      summary:
        "연세대학교 Fintech Center 홈페이지를 Flutter Web으로 만들어, 처음으로 Flutter를 운영 환경에 배포했습니다.",
      stack: ["flutterWeb"],
      href: "https://github.com/ysfintech/ysfintech",
    },
    {
      id: "first-app",
      date: "2022.08",
      title: "첫 앱 출시",
      summary:
        "Databank에서 TOEFL 학습 서비스 TestGlider의 첫 iOS·Android 앱을 출시하고, 같은 달 모바일 파트를 맡았습니다.",
      stack: ["flutter"],
    },
    {
      id: "bloc-testglider",
      date: "2023.04",
      title: "첫 GetX → Bloc",
      summary:
        "GetX로 짜인 TestGlider 앱을 2023년 4월부터 두 달 동안 Bloc으로 옮겼습니다. 같은 전환을 윙크 앱에서 한 번 더 하게 됩니다.",
      stack: ["flutter"],
    },
    {
      id: "types",
      date: "2023.09",
      title: "타입부터 선언",
      summary:
        "PPB Studios에서 맡은 윙크 앱에는 타입 선언이 없었습니다. 함수의 인자와 반환 타입을 코드 전체에 적어, 실행해야 보이던 오류를 코드에서 보이게 했고, 구독이 쌓이던 Event Bus도 걷어내기 시작했습니다.",
      stack: ["flutter"],
    },
    {
      id: "bloc",
      date: "2024.02",
      title: "두 번째 GetX → Bloc",
      summary:
        "윙크 앱도 멤버십부터 Bloc을 들이고 2024년 7월 GetX를 걷어냈습니다. 서비스를 멈추지 않고 화면 단위로 옮겼습니다.",
      stack: ["flutter"],
    },
    {
      id: "lint",
      date: "2024.06",
      title: "규칙을 코드에",
      summary:
        "lint 규칙을 켜 새로 들어오는 코드가 자동으로 검사받게 했습니다. 이후 반복되는 실수는 custom_lint 규칙으로 막고, 테스트를 700개 넘게 쌓았습니다.",
      stack: ["flutter"],
    },
    {
      id: "outside",
      date: "2025.06",
      title: "오픈소스 패키지와 프리랜스 앱",
      summary:
        "Kakao Maps SDK v2를 Flutter에서 쓸 수 있게 kakao_maps_flutter 패키지를 만들어 pub.dev에 배포했습니다. 이어서 프리랜서로 한일 교류 SNS 우리다치의 Flutter 앱을 맡아 WebSocket 채팅에 AI 번역을 붙였습니다.",
      stack: ["flutter"],
      href: "https://pub.dev/packages/kakao_maps_flutter",
    },
    {
      id: "flutter-web",
      date: "2025.11",
      title: "앱 코드로 웹을 열다",
      summary:
        "예약이 되지 않던 Vue2 웹을 고치는 대신, 이미 검증된 Flutter 앱을 웹으로 확장해 기한보다 한 달 앞서 열었습니다.",
      stack: ["flutter", "flutterWeb"],
    },
    {
      id: "membership",
      date: "2026.03",
      title: "볼 수 있는 웹으로",
      summary:
        "Flutter Web으로 연 통합멤버십은 Canvas라 계측이 되지 않았습니다. DOM으로 두 번 옮겨 Vite React에 정착하고 나서야 이탈 구간이 보였습니다.",
      stack: ["flutterWeb", "react"],
    },
    {
      id: "reservation",
      date: "2026.07",
      title: "앱 안의 React",
      summary:
        "4개 브랜드의 예약 상세를 React 앱 하나로 합치고, Flutter 앱은 WebView로 그 화면을 엽니다. 이제 앱 심사 없이 고칩니다.",
      stack: ["flutter", "react"],
    },
  ],
};
