/**
 * 이 파일에는 문구와 단어만 둡니다.
 * 타입은 `lib/schema.dto.ts`, 화면 구조와 스타일은 `components/`에 있습니다.
 * 화면에 보이는 글자를 고치려면 이 파일만 고치면 됩니다.
 *
 * 경력 사실의 기준은 Obsidian resume 볼트의 `지식그래프/` 노트입니다.
 * 숫자는 결과 노트의 등급 중 git · datadog · 당시 측정만 씁니다(진술은 쓰지 않음).
 */
import type { CareerCopy, IdentityCopy, ProjectsCopy, SiteCopy } from "./schema.dto";

/* ================================================================== *
 * 사이트 전체
 * ================================================================== */

export const site: SiteCopy = {
  name: "이승환",
  role: "Frontend Engineer",
  email: "seunghwanly@gmail.com",
  skipToContent: "본문으로 건너뛰기",
  sectionNavLabel: "섹션 이동",
  themeToggle: { toLight: "밝은 화면으로", toDark: "어두운 화면으로" },
  metadata: {
    defaultTitle: "이승환 — Frontend Engineer",
    titleTemplate: "%s · 이승환",
    description:
      "모바일(Flutter)에서 시작해 웹·인프라·관측성까지 넓혀 온 Frontend Engineer 이승환의 포트폴리오입니다.",
    applicationName: "Seunghwan Lee Portfolio",
    keywords: [
      "Frontend Engineer",
      "Platform",
      "Monorepo",
      "React",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Observability",
      "AI Agent",
    ],
    shareTitle: "이승환 — Frontend Engineer",
    shareDescription:
      "구조를 정하고, 여러 브랜드에 걸친 기능을 내보내고, 팀이 AI와 일하는 환경을 만드는 프론트엔드 엔지니어.",
    ogImageAlt: "이승환 · Frontend Engineer",
  },
};

/* ================================================================== *
 * 1. 소개
 * 출처: 지식그래프/이승환.md, 회사/ppbstudios.md
 * ================================================================== */

export const identity: IdentityCopy = {
  navLabel: "소개",
  intro: [
    "모바일(Flutter)에서 시작해 웹·인프라·관측성까지 넓혀 왔어요.",
    "앱 심사에 묶이지 않는 웹 배포로 작은 변경을 자주 내보내는 구조를 만들어요.",
  ],
  principlesLabel: "일하는 원칙",
  principles: [
    "추측 대신 계측",
    "점진 전환",
    "플랫폼 문제는 플랫폼에서 푼다",
    "방어 가능한 숫자만",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/seunghwanly", icon: "github" },
    { label: "이메일", href: "mailto:seunghwanly@gmail.com", icon: "mail" },
  ],
  scrollHint: "아래로 넘겨 보세요",
};

/* ================================================================== *
 * 2. 경력 및 활동
 * 출처: 이승환(Seunghwan Lee).md 경력·대외활동, 숫자는 지식그래프/흐름/결과 노트로 대조
 * (진술 등급인 인앱결제 매출 14%, 등급 없는 누적 이용자 237만은 쓰지 않음)
 * ================================================================== */

export const career: CareerCopy = {
  navLabel: "경력",
  title: "경력과 활동",
  lede: "같은 규칙 아래에서 개발하도록 규칙과 CI 검증을 표준화하고, 팀이 효율적으로 일할 수 있는 환경을 만들어 왔어요.",
  items: [
    {
      period: "2023.06 – 현재",
      org: "ppbstudios",
      role: "플랫폼팀(커머셜) · 프론트엔드",
      brief: "프론트엔드 파트의 기술 의사결정, AI 개발 환경, 장애 대응을 맡고 있어요.",
      summary:
        "콘택트렌즈 브랜드 4개(윙크·하파크리스틴·츄렌즈·젬아워)와 제휴 안경원 804곳을 잇는 O2O 커머스예요. 윙크 앱 로그인 MAU는 8.5만(2026.09), 앱 예약은 월 2~3만 건이에요. 프론트엔드 파트의 기술 의사결정, AI 개발 환경, 장애 대응을 맡고 있어요.",
      highlights: [
        "웹 모노레포를 처음 설계하고, 수정된 패키지와 연관된 웹앱만 CI로 검사 (웹앱 4개가 feature 26개 공유)",
        "디렉터리별 AGENTS.md 설계와 CI 기반 코드 컨벤션 표준화 (AI 공동 작성 커밋 83%, revert 약 1%)",
        "WDS 공통 패키지화와 4개 웹앱의 디자인 시스템 통합",
        "브랜드마다 다른 예약 상태 로직을 서버 기준으로 표준화하고 예약상세 구현 통합 (5곳 → 1개)",
        "태그 기반 선택적 배포와 이전 버전 롤백 체계 구축 (2026.06~09 운영 배포 173회)",
        "Datadog 에러 주간 수집과 AI 에이전트 기반 수정 PR 자동화 (운영 반영 23건)",
        "Perfetto로 Android 웹뷰 렌더링 병목을 분석하고 GNB 애니메이션·아이콘 렌더링 최적화 (S24+ GNB 접기 16ms 초과 프레임 32.9% → 1.0%)",
      ],
    },
    {
      period: "2022.02 – 2023.06",
      org: "Databank",
      role: "모바일 엔지니어 → 모바일 파트 리드",
      brief: "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 개발하고 출시했어요.",
      summary:
        "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 개발하고 출시했어요. 플랫폼개발팀에서 2022.08부터 모바일 파트 리드를 맡았어요.",
      highlights: [
        "웹 서비스를 분석해 TOEFL Speaking·Listening 모바일 앱 개발과 출시 (2022.08 첫 출시)",
        "in_app_purchase fork와 신규 Billing API 대응으로 인앱결제 정상화",
        "Speaking 음원 FLAC 압축·44.1kHz 표준화로 웹·앱 AI 평가 일관성 확보 (음원 용량 3.4MB → 340KB)",
      ],
    },
  ],
  activitiesTitle: "활동",
  activities: [
    {
      period: "2026.07",
      title: "Datadog Flutter SDK 기여",
      summary: "앱 RUM에서 URL query가 보이지 않던 문제를 앱마다 우회하지 않고 dd-sdk-flutter에 query 파싱을 기여해 풀었어요.",
      href: "https://github.com/DataDog/dd-sdk-flutter/pull/1069",
    },
    {
      period: "2025.06 – 현재",
      title: "kakao_maps_flutter",
      summary: "Android·iOS Kakao Maps SDK v2를 Flutter에서 쓰는 패키지를 pub.dev에 배포해 유지하고 있어요.",
      href: "https://pub.dev/packages/kakao_maps_flutter",
    },
    {
      period: "2022.10 – 2022.12",
      title: "Dart·Flutter 강의",
      summary: "Goorm에서 2개 과정을 만들고, Comento에서 5주 실무 강의를 했어요.",
      links: {
        source: "Goorm",
        items: [
          { label: "Dart", href: "https://edu.goorm.io/lecture/44107/%EC%A7%A7%EA%B3%A0-%EA%B5%B5%EA%B2%8C-dart-%EB%81%9D%EB%82%B4%EA%B8%B0" },
          { label: "Flutter", href: "https://edu.goorm.io/lecture/44114/%EB%88%84%EA%B5%AC%EB%82%98-%EC%89%BD%EA%B2%8C-flutter%EB%A1%9C-e-%EC%BB%A4%EB%A8%B8%EC%8A%A4-%EC%95%B1-%EB%A7%8C%EB%93%A4%EA%B8%B0" },
        ],
      },
    },
  ],
  openLabel: "자세히 보기",
  closeLabel: "닫기",
};

/* ================================================================== *
 * 3. 프로젝트
 * 역할이 한눈에 보이도록 고른 3개: 구조 설계 / 여러 브랜드에 걸친 기능 출시 / 팀 AI 환경.
 * 출처: 경험/모노레포 설계.md, 경험/통합멤버십 2차 (통합계정 로그인).md, 경험/AI 에이전트 하니스.md
 * ================================================================== */

export const projects: ProjectsCopy = {
  navLabel: "프로젝트",
  title: "주요 프로젝트",
  lede: "제가 회사에서 어떤 역할을 하는지 가장 잘 보여 주는 세 가지예요.",
  openLabel: "자세히 보기",
  closeLabel: "닫기",
  headings: {
    myRole: "맡은 일",
    problem: "문제",
    decision: "판단",
    work: "한 일",
    results: "결과",
    stack: "기술",
  },
  items: [
    {
      id: "monorepo",
      illustration: "layers",
      roleTag: "구조를 정하고 운영해요",
      title: "모노레포 설계 및 운영",
      period: "2026.03 – 현재",
      org: "ppbstudios",
      summary:
        "Vue2·Flutter Web·RN Web으로 흩어진 웹을 서버 리소스 단위로 나눠 한 저장소에 모았어요.",
      headline: {
        value: "4.5분 → 2.9분",
        label: "PR 검증 CI 소요 시간(중앙값)",
        basis: "git · CI workflow 성공 실행, 전 91회 / 후 100회",
      },
      stack: ["TypeScript", "React", "Next.js", "React Native Web", "Zustand", "TanStack Query", "GitHub Actions"],
      myRole: "저장소 구조와 규약을 설계하고, 디자인 시스템 이관과 CI 구조 개선까지 직접 했어요.",
      problem:
        "웹 서비스가 Vue2, Flutter Web, React Native Web으로 흩어져 있었어요. 디자인 시스템은 외부 저장소에서 npm으로 받아 써서, 컴포넌트 하나를 고쳐도 그 저장소를 배포하고 버전을 올린 뒤에야 앱에 반영됐어요.",
      decision:
        "서비스는 여럿이지만 서버는 하나예요. 그래서 클라이언트도 apps(배포 단위) · features(서버 리소스 단위) · packages(공통)로 나눴어요. 앱은 화면과 배포만 맡도록 얇게 두고, 디자인 시스템은 기존 import 경로를 facade로 남긴 채 내부 구현만 workspace로 옮겼어요.",
      work: [
        "디자인 시스템을 토큰(#194) → 컴포넌트와 facade(#197) 순서로 이관. 기존 @ppb/wds 경로를 유지해 앱 코드는 고치지 않음",
        "바뀐 패키지와 그에 의존하는 패키지만 검사하는 CI. 검증 job 1개 직렬 → 워크스페이스 샤드 최대 9개 병렬(#1733·#1735·#1738)",
        "디렉터리별 AGENTS.md에 규약을 두고 lint·테스트로 확인",
        "미사용 feature 9개 제거(#797, 138파일 −6,677줄)",
      ],
      results: [
        { value: "4 · 26 · 9", label: "한 저장소의 운영 앱 · feature · package", basis: "git · 2026-10-24 dev·main 확인" },
        { value: "4.5 → 2.9분", label: "PR 검증 CI 중앙값", basis: "git · 10/26~11/05 91회 → 11/07~11/17 100회" },
        { value: "9.1 → 3.4분", label: "PR 검증 CI 상위 25% 구간", basis: "git · 같은 기간" },
      ],
      note: "츄렌즈 자사몰·주문서·윙크 웹이 인증·상품·주문 feature를 공유해요. feature 하나를 고치면 여러 앱이 영향을 받으니, 의존하는 앱까지 CI가 함께 검사하게 했어요.",
    },
    {
      id: "membership",
      illustration: "smartphone",
      roleTag: "여러 브랜드에 걸친 기능을 내보내요",
      title: "통합멤버십 2차 · 통합계정 로그인",
      period: "2026.09 – 현재",
      org: "ppbstudios",
      summary:
        "점유인증에 머물던 가입을 유저 유형별 본인인증·통합멤버십 플로우로 바꾸고, 전 브랜드에 적용했어요.",
      headline: {
        value: "77.7%",
        label: "라이브 첫 주 가입 세션 전환",
        basis: "datadog · Product Analytics 퍼널, 7,793 / 10,030 세션",
      },
      stack: ["React", "TypeScript", "KCP PASS", "Datadog RUM", "Session Replay"],
      myRole:
        "시퀀스 다이어그램, 유저 플로우, API 인터페이스를 백엔드와 함께 설계하고 협의했어요. 프론트엔드 가입 플로우는 직접 만들었고, API 내부 설계는 백엔드가 맡았어요.",
      problem:
        "윙크 회원가입이 점유인증에 머물러 있었어요. KCP PASS 본인인증과 CI 기반 통합멤버십으로 전환해야 했고, 하위 버전 앱이 함께 남으면 점유인증만 남는 구조 문제도 있었어요.",
      decision:
        "29CM·무신사 통합 로그인을 벤치마킹해 유저 유형별로 플로우를 나눴어요. 하위 버전 앱은 차단 정책으로 막고, 배포는 윙크 앱 → 츄렌즈 필수 가입 순으로 나눴어요. 라이브 뒤에는 신규가입 기준을 온보딩 완료 시점으로 다시 정했어요.",
      work: [
        "member-web 통합 가입 플로우: 통합 동의, 본인확인 안내, KCP PASS 본인인증(#1158), 완료 화면",
        "/members 플로우를 기존 플로우와 모듈 단위로 분리(#1188), authApi를 역할별 SDK 모듈로 분리(#1190)",
        "소셜 로그인 콜백의 통합멤버십 연동을 전 브랜드에 적용(ppb-front #4366)",
        "라이브 후 Datadog RUM·로그 뷰를 구성하고 세션 리플레이로 드롭오프 분석",
        "통합 가입 API로 전환(#1803)하고 구 매장연동 경로 제거(#1809)",
      ],
      results: [
        { value: "77.7%", label: "라이브 첫 주 가입 세션 전환", basis: "datadog · 7,793 / 10,030, 9/22~9/28" },
        { value: "79.3%", label: "전 브랜드 적용 주 세션 전환", basis: "datadog · 7,541 / 9,505, 9/28~10/02" },
        { value: "−13,056줄", label: "구 매장연동 경로 제거", basis: "git · #1809, 2026-11-12" },
      ],
    },
    {
      id: "agent-harness",
      illustration: "terminal",
      roleTag: "팀이 AI와 일하는 환경을 만들어요",
      title: "AI 에이전트 하니스",
      period: "2026.04 – 현재",
      org: "ppbstudios",
      summary:
        "규칙은 에이전트가 읽는 파일에 두고, 그 파일이 코드와 맞는지는 CI가 검사하게 했어요.",
      headline: {
        value: "83.2%",
        label: "dev 커밋 중 AI 공동 작성",
        basis: "git · 1,163 / 1,398, 2026-04~10, merge 제외",
      },
      stack: ["AGENTS.md", "Claude Code", "GitHub Actions", "n8n", "Playwright"],
      myRole: "에이전트가 읽는 규약 파일 구조와 CI 검사를 만들고, 팀원이 같은 규약으로 AI와 작업하도록 온보딩 문서를 썼어요.",
      problem:
        "API 응답에 camelCase와 snake_case가 섞여 있어 에이전트가 같은 변환 코드를 PR마다 다시 만들었어요. 저장소에 들어와 어떤 규칙 문서부터 읽어야 하는지도 정해져 있지 않았어요.",
      decision:
        "규칙을 사람의 리뷰에만 맡기면 에이전트에게는 전해지지 않아요. 그래서 규칙은 에이전트가 읽는 파일(AGENTS.md)에 두고, 그 파일이 코드와 어긋나지 않는지는 CI가 검사하게 했어요.",
      work: [
        "harness maturity gates(#211): 계층 경계를 넘는 의존과 없어진 경로를 가리키는 문서를 CI에서 차단",
        "루트 CLAUDE.md 진입점과 주간 점검 워크플로(#604). 에이전트 문서만 바뀐 PR도 전체 검사",
        "이슈 → 에이전트 → PR 흐름에 요청자 추적, GitHub webhook → n8n으로 PR 관련자 자동 태그",
        "AGENTS.md 한글화와 Good/Bad 예시, 신규 프론트엔드 온보딩 문서",
      ],
      results: [
        { value: "83.2%", label: "dev 커밋 중 AI 공동 작성", basis: "git · 1,163 / 1,398" },
        { value: "약 1%", label: "AI 공동 작성 커밋 중 되돌린 것", basis: "git · 7~13건" },
        { value: "24개", label: "AGENTS.md (루트 1 · 영역 3 · workspace 20)", basis: "git · 2026-10-24" },
      ],
      note: "커밋 트레일러는 AI가 참여했다는 뜻이지 혼자 썼다는 뜻이 아니에요. 하니스 이전과 비교할 기준이 없어서 'AGENTS.md 덕분에'라는 인과는 주장하지 않아요. 에이전트 수정을 검증하는 방법은 아직 찾는 중이에요.",
    },
  ],
};
