import type {
  CareerCopy,
  IdentityCopy,
  ProjectsCopy,
  SiteCopy,
} from "./schema.dto";

/* ================================================================== *
 * 사이트 전체
 * ================================================================== */

export const site: SiteCopy = {
  // name·role 글자를 바꾸면 `npm run font:emphasis`로 제목 폰트 서브셋을 다시 만드세요.
  name: "이승환",
  role: "Frontend Engineer",
  email: "seunghwanly@gmail.com",
  skipToContent: "본문으로 건너뛰기",
  sectionNavLabel: "섹션 이동",
  themeToggle: { toLight: "밝은 화면으로", toDark: "어두운 화면으로" },
  metadata: {
    defaultTitle: "이승환 · Frontend Engineer",
    titleTemplate: "%s · 이승환",
    description:
      "모바일에서 시작해 웹·인프라·모니터링까지, Frontend Engineer 이승환의 포트폴리오입니다.",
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
    shareTitle: "이승환 · Frontend Engineer",
    shareDescription:
      "팀이 더 효율적으로 일할 수 있는 구조·환경을 고민하는 Frontend Engineer",
    ogImageAlt: "이승환 · Frontend Engineer",
  },
};

/* ================================================================== *
 * 1. 소개
 * ================================================================== */

export const identity: IdentityCopy = {
  navLabel: "소개",
  intro: [
    "모바일에서 시작해 웹·인프라·모니터링까지 넓혀 왔어요.",
    "팀이 효율적으로 일할 수 있는 구조를 고민하고 앱과 웹 작은 변경을 자주 배포할 수 있는 환경을 만들었어요.",
  ],
  principlesLabel: "이렇게 일해요",
  principles: ["작은 단위 배포", "점진적 전환", "데이터 기반 결정"],
  links: [
    { label: "GitHub", href: "https://github.com/seunghwanly", icon: "github" },
    {
      label: "Medium",
      href: "https://medium.com/@seunghwanly",
      icon: "medium",
    },
  ],
  scrollHint: "아래로 내려 보세요",
};

/* ================================================================== *
 * 2. 경력 및 활동
 * ================================================================== */

export const career: CareerCopy = {
  navLabel: "경력",
  title: "경력 및 활동",
  lede: "컨벤션에 맞게 개발하는 환경을 만들어 코드베이스를 일관성있게 운영하고,\n효율적으로 일할 수 있는 방법을 고민해 왔어요.",
  items: [
    {
      period: "2023.06 – 현재",
      org: "ppbstudios",
      role: "플랫폼팀 · 프론트엔드",
      brief:
        "프론트엔드 기술 결정과 AI 에이전트 하네스 구축을 담당하고 있어요. 보안·인프라·모니터링 관리도 하고 있어요.",
      summary:
        "콘택트렌즈 브랜드 4개(윙크·하파크리스틴·츄렌즈·젬아워)와 전국 870여 개 매장을 잇는 O2O 커머스.\n온·오프라인 누적 주문 130만건 / 총 MAU 45만(최근 3개월 63만, GA 기준)",
      groups: [
        {
          title: "컨벤션과 아키텍처 설계",
          cases: [
            {
              tag: "아키텍처",
              period: "2026.03 – 현재",
              title: "FE 모노레포 설계",
              problem: [
                "웹 프로젝트 Vue2, Flutter Web, RN Web 분산된 상황",
                "디자인 시스템은 수정마다 npm 배포 필요",
              ],
              work: [
                "하나의 repository로 통합, 서버 리소스 기준으로 apps·features·packages 분리",
                "CI는 바뀐 부분 및 영향받는 app만 검사",
              ],
              metrics: [
                {
                  value: "Vue2 → Next.js",
                  label: "츄렌즈, 젬아워 마이그레이션",
                  basis: "GitHub · chuulens.kr · gemhour.co.kr",
                },
                {
                  value: "5개 / 29개 / 9개",
                  label: "apps / features / packages",
                  basis: "GitHub · 2026-12-08",
                },
                {
                  value: "4.5분 → 2.9분",
                  label: "PR 검증 CI 중앙값",
                  basis: "GitHub · 91회 → 100회",
                },
              ],
            },
            {
              tag: "에이전트 환경",
              period: "2026.04 – 현재",
              title: "에이전트 하네스 구축",
              problem: [
                "덧붙여 수정하면서 디버깅하기 어려운 코드 작성",
                "PR마다 각자 에이전트가 새로 작성하거나 컨벤션을 따르지 않는 문제",
                "주석으로 임시방편 코드 작성",
              ],
              work: [
                "디렉토리별 AGENTS.md 세분화",
                "코드베이스를 메모리로 사용하도록 주석 정리 및 lint로 타입·컨벤션 검사",
              ],
              metrics: [
                {
                  value: "1,800여 건",
                  label: "dev 머지 PR",
                  basis: "GitHub · 2026-04-01~12-12",
                },
                {
                  value: "88%",
                  label: "에이전트 공동 작성 PR",
                  basis: "GitHub · dev 머지 PR 중 Co-authored-by 기준",
                },
                {
                  value: "21개",
                  label: "CI 하네스 검사 · 영향받는 범위만 실행",
                  basis: "GitHub · 2026-12-08 기준",
                },
              ],
            },
            {
              tag: "디자인 시스템",
              period: "2023.06 – 현재",
              title: "WDS React 전환과 브랜드 확장",
              problem: [
                "Flutter로 만든 WDS를 웹으로 확장필요",
                "RN Web으로 시도했으나 React용·RN Web용 컴포넌트 관리해야하는 문제",
              ],
              work: [
                "성능과 복잡도를 비교해 React로 통일",
                "컴포넌트는 React로, 스타일은 Tailwind로",
                "디자인 토큰은 Figma와 동기화",
              ],
              metrics: [
                {
                  value: "40~42개",
                  label: "WDS 컴포넌트",
                  basis: "wds.winc.app",
                },
              ],
            },
          ],
        },
        {
          title: "기획부터 배포까지",
          cases: [
            {
              tag: "통합",
              period: "2026.07 – 2026.08",
              title: "매장 픽업 예약상세화면 4개 브랜드 통합",
              problem: [
                "브랜드 4개가 같은 주문 상태를 각자 해석해 버그가 배로 발생",
                "앱은 문구 수정에도 스토어 심사 필요해 빠른 대응 불가",
              ],
              work: [
                "예약 상태를 steps · current · terminated 세 값으로 정의해 백엔드에 반영하고, 웹앱 하나로 만들어 앱에서는 웹뷰로 제공",
                "어드민에서 유저의 예약상세화면을 볼 수 있도록 임베드 제공",
              ],
              metrics: [
                { value: "5곳 → 1개", label: "예약상세화면", basis: "GitHub" },
                {
                  value: "−3,493줄",
                  label: "기존 예약상세화면 제거",
                  basis: "GitHub",
                },
              ],
            },
            {
              tag: "인증",
              period: "2026.09 – 현재",
              title: "통합멤버십(계정) 로그인 및 매장연동 플로우 개선",
              problem: [
                "휴대폰 점유인증(문자 인증)만으로 가입이 가능해 한 사람이 리워드 어뷰징 가능",
                "여러 소셜로그인 계정을 하나의 통합유저계정으로 묶어 관리 필요",
              ],
              work: [
                "본인인증 CI 기준으로 브랜드별 소셜로그인 계정 하나로 통합",
                "신규가입 기준을 온보딩 완료 시점으로 재정의",
                "매장연동 플로우를 통합계정로그인 플로우 내 통합",
              ],
              metrics: [
                {
                  value: "63% → 99.9%",
                  label: "윙크 매장 픽업 예약 중 본인인증 회원의 예약 비율",
                  basis: "운영 DB · 출시 전 13주 대비 2026-11-15~12-12",
                },
                {
                  value: "91.3%",
                  label: "본인인증 의무화 이후 가입 계정의 본인인증 완료",
                  basis: "운영 DB · 이전 65.4%, 2026-10-06~12-12 가입",
                },
              ],
            },
            {
              tag: "커머스",
              period: "2026.11 – 2026.12",
              title: "최대혜택가 재출시",
              problem: [
                "상품상세화면 첫 화면의 혜택가와 쿠폰 받기 목록이 서로 불일치",
                "혜택가는 세 가지 경우를 따로 조회해 계산하는 구조",
                "클라이언트 로직 복잡",
              ],
              work: [
                "상품에 적용가능한 쿠폰목록 API부터 화면까지 직접 구현, 최대혜택가로 할인금액 가장 큰 하나만 노출",
                "할인율 계산식, 품절 상품 미노출 같은 정책은 디자이너와 합의 후 윙크부터 출시",
                "혜택가와 쿠폰 받기 목록이 불일치하던 기능을 재정의해 2026.12.04 재출시",
                "혜택가에 반영된 쿠폰과 쿠폰 받기 목록 일치, 혜택가·할인율 계산을 서버 API로 통일",
              ],
            },
          ],
        },
        {
          title: "배포와 운영",
          cases: [
            {
              tag: "배포",
              period: "2025.12 – 현재",
              title: "태그 기반 선택적 배포",
              problem: [
                "main 머지가 곧 운영 배포",
                "배포 직후 이전 화면을 열어 둔 사용자에게 js chunk 로드 에러 발생",
              ],
              work: [
                "Tag를 생성할 때 수정된 앱만 배포",
                "이전 빌드 파일 7일 보존, 실패 시 로그와 함께 Slack 알림",
              ],
              metrics: [
                {
                  value: "56회 / 690회",
                  label: "7주간 운영 / 개발 배포",
                  basis: "GitHub · 2026-10-23~12-12",
                },
              ],
            },
            {
              tag: "운영",
              period: "2026.07 – 현재",
              title: "주간 FE 에러 모니터링 자동화",
              problem: [
                "에러가 Datadog, Firebase Crashlytics으로 분산되어 리포트",
                "업무 집중된 시기에는 에러 대응이 늦어져 부채 누적",
              ],
              work: [
                "주간 프론트엔드 프로젝트 에러를 Datadog Notebook에 기록",
                "에이전트가 원인 분석부터 수정 PR까지 진행하고 최종 리뷰는 사람이 확인",
              ],
              metrics: [
                {
                  value: "23건",
                  label: "머지된 에이전트 수정 PR",
                  basis: "GitHub · 2026.06~10",
                },
              ],
            },
            {
              tag: "성능",
              period: "2026.10",
              title: "Android 웹뷰 프레임 드랍",
              problem: [
                "Flutter 앱 내 웹뷰로 옮긴 홈, 스토어화면에서 Galaxy S24+ 기준 스크롤 및 GNB 접힐 때 프레임드랍 발생",
                "사용성 저하",
              ],
              work: [
                "Perfetto로 구간별 원인을 분석해 벡터아이콘 그리는 비용과 레이아웃 구조 문제로 확인",
                "아이콘 saveLayer 제거, GNB 애니메이션 변경, 웹뷰 생명주기 관리",
              ],
              metrics: [
                {
                  value: "32.9% → 1.0%",
                  label: "GNB 접기 16ms 초과 프레임",
                  basis: "당시 측정 · S24+, 세 변경 합산",
                },
                {
                  value: "23.3% → 3.0%",
                  label: "스토어 스크롤 16ms 초과 프레임",
                  basis: "당시 측정 · S24+",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      period: "2022.02 – 2023.06",
      org: "Databank",
      role: "모바일 엔지니어 → 모바일 파트 리드",
      brief:
        "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 만들어 출시했어요.",
      summary:
        "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱 개발과 출시. 2022.08부터 플랫폼개발팀 모바일 파트 리드.",
      groups: [
        {
          title: "첫 모바일 앱",
          cases: [
            {
              tag: "출시",
              period: "2022.03 – 2022.08",
              title: "TestGlider 앱 출시",
              problem: [
                "웹으로만 있던 TOEFL 학습 서비스를 3~4개월 안에 앱으로 출시해야 하는 상황",
              ],
              work: [
                "웹 전체 이전 대신 Speaking과 Listening으로 범위 축소",
                "Flutter와 GetX로 3계층 구조 설계",
              ],
              metrics: [
                { value: "2022.08", label: "첫 앱 출시", basis: "GitHub" },
              ],
            },
            {
              tag: "결제",
              period: "2022.06",
              title: "인앱결제 라이브러리 fork",
              problem: [
                "Play Store 정책 변경으로 인앱결제 조회 차단",
                "라이브러리 업데이트 시점은 불확실",
              ],
              work: [
                "업데이트를 기다리지 않고 in_app_purchase를 fork해 BillingClient 5.1.0 대응, 결제 정상화",
              ],
              metrics: [
                {
                  value: "14%",
                  label: "인앱결제 매출 비중",
                  basis: "재직 당시 수치 · 본인 기록",
                },
              ],
            },
            {
              tag: "AI 평가",
              period: "2022.07",
              title: "Speaking 음원 표준화",
              problem: [
                "'업로드가 느리다'는 신고와 '웹과 앱의 AI 점수가 다르다'는 신고가 따로 접수",
                "원인은 모델 입력 스펙 하나",
              ],
              work: [
                "FFmpeg로 음원을 FLAC 무손실 압축, 44.1kHz로 표준화",
                "같은 발음에 같은 점수가 나오도록 개선",
              ],
              metrics: [
                {
                  value: "3.4MB → 340KB",
                  label: "음원 용량",
                  basis: "당시 측정",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  activitiesTitle: "활동",
  activities: [
    {
      period: "2026.07",
      title: "Datadog Flutter SDK 기여",
      summary:
        "앱 RUM에서 URL query가 보이지 않던 문제를 앱마다 따로 우회하지 않고, dd-sdk-flutter에 query 파싱 기능을 직접 기여해 풀었어요.",
      href: "https://github.com/DataDog/dd-sdk-flutter/pull/1069",
    },
    {
      period: "2025.06 – 현재",
      title: "kakao_maps_flutter",
      summary:
        "Android·iOS Kakao Maps SDK v2를 Flutter에서 쓰는 패키지를 pub.dev에 배포해 유지하고 있어요.",
      href: "https://pub.dev/packages/kakao_maps_flutter",
    },
    {
      period: "2022.10 – 2022.12",
      title: "Dart·Flutter 강의",
      summary:
        "Goorm에서 2개 과정을 만들고, Comento에서 5주 실무 강의를 했어요.",
      links: {
        source: "Goorm",
        items: [
          {
            label: "Dart",
            href: "https://edu.goorm.io/lecture/44107/%EC%A7%A7%EA%B3%A0-%EA%B5%B5%EA%B2%8C-dart-%EB%81%9D%EB%82%B4%EA%B8%B0",
          },
          {
            label: "Flutter",
            href: "https://edu.goorm.io/lecture/44114/%EB%88%84%EA%B5%AC%EB%82%98-%EC%89%BD%EA%B2%8C-flutter%EB%A1%9C-e-%EC%BB%A4%EB%A8%B8%EC%8A%A4-%EC%95%B1-%EB%A7%8C%EB%93%A4%EA%B8%B0",
          },
        ],
      },
    },
  ],
  openLabel: "자세히 보기",
  closeLabel: "닫기",
  caseLabels: { problem: "문제", work: "작업" },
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
    decision: "분석",
    work: "작업",
    results: "결과",
    stack: "기술",
  },
  items: [
    {
      id: "monorepo",
      illustration: "layers",
      roleTag: "지속가능한 구조를 고민하고 설계해요",
      title: "모노레포 설계 및 운영",
      period: "2026.03 – 현재",
      org: "ppbstudios",
      summary:
        "Vue2, Flutter Web, RN Web으로 흩어져 있던 웹을 서버 리소스 기준으로 나눠 한 repository로 모았어요.",
      headline: {
        value: "4.5분 → 2.9분",
        label: "PR 검증 CI 소요 시간(중앙값)",
        basis: "GitHub · CI workflow 성공 실행, 전 91회 / 후 100회",
      },
      stack: [
        "TypeScript",
        "React",
        "Next.js",
        "Vite",
        "React Native Web",
        "Zustand",
        "TanStack Query",
        "GitHub Actions",
      ],
      myRole: [
        "Repository 구조 설계 및 컨벤션 정립",
        "디자인 시스템 내부 이전과 CI 개선",
      ],
      problem: [
        "웹 서비스 Vue2, Flutter Web, React Native Web로 분산",
        "디자인시스템(WDS)은 다른 Repository 관리하고 있어 npm 배포·버전 업을 해야 앱에 반영",
      ],
      decision: [
        "하나의 서버를 바라보는 여러 서비스 → 비즈니스 로직 가능",
        "서버 기준으로 클라이언트 리소스 분리",
        "apps는 Next.js/Vite로 서비스 별 빌드 및 배포",
        "디자인 시스템 import 경로 유지한 채 packages로 이전 → 코드 수정 최소화",
      ],
      work: [
        "하나의 repository로 통합",
        "apps: 배포 단위, features: 서버 리소스 단위, packages: 공통 코드",
        "디자인 시스템 import 경로를 유지해 apps 코드 수정 없이 이전 완료",
        "CI는 수정된 패키지와 영향받는 패키지만 검사",
        "CI job 하나로 직렬 실행하던 검증을 최대 9개로 나눠 병렬 실행",
        "디렉토리별 AGENTS.md에 규칙 정리, lint와 테스트로 확인",
        "안 쓰는 feature 9개 제거(138파일, −6,677줄)",
      ],
      results: [
        {
          value: "Vue2 → Next.js",
          label: "츄렌즈, 젬아워 마이그레이션 완료",
          basis: "GitHub · chuulens.kr · gemhour.co.kr",
        },
        {
          value: "5개 / 29개 / 9개",
          label: "apps / features / packages",
          basis: "GitHub · 2026-12-08",
        },
        {
          value: "4.5분 → 2.9분",
          label: "PR 검증 CI 중앙값",
          basis: "GitHub · 10/26~11/05 91회 → 11/07~11/17 100회",
        },
        {
          value: "9.1분 → 3.4분",
          label: "PR 검증 CI 상위 25% 구간",
          basis: "GitHub · 같은 기간",
        },
      ],
      note: "윙크·하파크리스틴·츄렌즈·젬아워가 장바구니·주문서·픽업 예약내역 같은 공통 서비스와 features를 공유. CI는 수정된 범위만 검사하고, 배포도 수정된 범위만 진행.",
      diagrams: [
        {
          id: "monorepo-migration",
          alt: "이전: 브랜드 웹(Vue2) repository에 츄렌즈·젬아워·하파크리스틴, 윙크 앱(Flutter) repository에 iOS·Android·Web, 통합멤버십은 Flutter Web에서 RN Web, 디자인 시스템은 별도 repository. 지금: monorepo 하나에 츄렌즈·젬아워·윙크 웹(Next.js), 공통 앱 서비스·통합멤버십(Vite), packages. 츄렌즈·젬아워·통합멤버십·디자인 시스템은 스택을 바꿔 이전. 하파크리스틴과 윙크 앱은 그대로 두고 공통 앱 서비스·윙크 웹 화면을 webview·iframe·embed로 불러옴.",
          caption:
            "서비스마다 다른 repository와 스택에 있던 웹을 한 repository로 이전.",
        },
        {
          id: "monorepo-deps",
          alt: "monorepo 안의 의존 구조를 피라미드로 표현. 위에서부터 apps 5개(배포 단위), features 29개(서버 리소스 단위), packages 9개(공통, 디자인 시스템 facade). 의존은 위에서 아래로만 향하고 반대 방향은 CI가 차단. 같은 feature를 여러 앱이 공유하고, features가 서버 하나의 리소스별 endpoint를 호출.",
          caption:
            "서비스는 여럿이지만 서버는 하나라서, 클라이언트도 서버 리소스 단위(features)로 분리.",
        },
      ],
    },
    {
      id: "membership",
      illustration: "smartphone",
      roleTag: "신뢰할 수 있는 데이터 기반을 만들어요",
      title: "통합멤버십(계정) 로그인 및 매장연동 플로우 개선",
      period: "2026.09 – 현재",
      org: "ppbstudios",
      summary:
        "휴대폰 점유인증(문자 인증)에서 본인인증 기반 회원가입·로그인으로 전환하고, 여러 브랜드·소셜 계정을 하나의 유저로 통합해요",
      headline: {
        value: "63% → 99.9%",
        label: "윙크 매장 픽업 예약 중 본인인증 회원의 예약 비율",
        basis: "운영 DB · 출시 전 13주 대비 2026-11-15~12-12",
      },
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "KCP PASS",
        "Datadog RUM",
        "Session Replay",
      ],
      myRole: [
        "유저 플로우 제안, 시퀀스 다이어그램과 API 인터페이스는 백엔드와 공동 설계",
        "가입 화면은 직접 구현, API 내부는 백엔드 담당",
      ],
      problem: [
        "점유인증만으로 가입이 가능해 한 사람이 여러 계정으로 가입해 리워드 어뷰징 가능",
        "윙크앱의 하위버전에서는 점유인증으로 가입되는 문제",
      ],
      decision: [
        "신규·기존 유저의 본인인증·계정 통합 플로우 분리",
        "통합계정로그인 이후 신규가입 구분 불가 → 온보딩 완료 시점으로 가입 재정의",
        "약관동의·본인인증·가입완료가 하나의 API여서 단계별 실패 확인 불가",
        "기존 매장연동 경로로 인한 약관동의 이중 수집",
      ],
      work: [
        "통합계정로그인 플로우 설계·구현, 2026.10.06 4개 브랜드 로그인 일괄 대체",
        "윙크앱 강제업데이트로 점유인증 경로 차단, 본인인증을 가입 필수로 지정",
        "본인인증 값 기준으로 모든 브랜드 소셜로그인 → 하나의 유저 계정으로 통합",
        "기존 매장연동 플로우를 통합계정로그인 플로우 적용",
        "출시 후 Datadog RUM과 로그 뷰 구성, 세션 리플레이로 이탈 지점 분석",
        "통합 가입을 단계별 API로 전환해 단계별 실패 처리, 이전 API 호출 제거",
      ],
      results: [
        {
          value: "63.2% → 99.98%",
          label: "윙크 매장 픽업 예약 중 본인인증 회원의 예약 비율",
          basis: "운영 DB · 출시 전 13주 대비 2026-11-15~12-12",
        },
        {
          value: "91.3%",
          label: "본인인증 의무화 이후 가입 계정의 본인인증 완료",
          basis: "운영 DB · 이전 65.4%, 2026-10-06~12-12 가입",
        },
        {
          value: "33.3만 명",
          label: "본인인증 회원 누적",
          basis: "운영 DB · 2026.01 도입 이후, 2026-12-12 기준",
        },
        {
          value: "9.5만 명",
          label: "출시 후 본인인증 회원 · 브랜드 계정 15.2만 개 연결",
          basis: "운영 DB · 2026-09-22~12-12",
        },
        {
          value: "−13,056줄",
          label: "예전 매장연동 경로 제거",
          basis: "GitHub · 2026-11-12",
        },
      ],
      diagrams: [
        {
          id: "membership-flow",
          alt: "브랜드 웹(4개 브랜드)과 윙크 앱의 로그인이 회원 웹앱의 통합계정로그인 플로우 하나로 진입. 플로우는 통합 동의, 본인확인 안내, KCP PASS 본인인증, 완료(통합 회원) 순서이고 매장연동도 같은 플로우 안에서 진행. 점유인증으로 가입되던 하위 버전 윙크 앱은 강제 업데이트로 차단.",
          caption:
            "모든 서비스의 로그인을 플로우 하나로 대체하고, 본인인증을 필수 단계로 지정.",
        },
        {
          id: "membership-accounts",
          alt: "이전: 윙크·하파크리스틴·츄렌즈·젬아워 브랜드별 소셜 로그인 계정이 따로 존재. 지금: 본인인증(KCP PASS) 값 기준 하나의 유저 계정으로 통합. 2026-09-22~12-12 운영 DB 기준 본인인증 통합 회원 9.5만 명에 브랜드 계정 15.2만 개가 연결됨.",
          caption:
            "브랜드와 소셜 로그인마다 다르던 계정을 본인인증 값 기준 하나의 유저 계정으로 통합.",
        },
      ],
    },
    {
      id: "agent-harness",
      illustration: "terminal",
      roleTag: "팀이 에이전트와 일하는 환경을 만들어요",
      title: "AI 에이전트 하네스 구축",
      period: "2026.04 – 현재",
      org: "ppbstudios",
      summary:
        "규칙은 에이전트가 읽는 파일에 두고, 그 파일이 코드와 맞는지는 CI가 검사하게 했어요.",
      headline: {
        value: "88%",
        label: "dev 머지 PR 1,800여 건 중 에이전트 공동 작성",
        basis: "GitHub · 2026-04-01~12-12, 에이전트 공동 작성 커밋 중 revert 0.6%",
      },
      stack: [
        "AGENTS.md",
        "Claude Code",
        "GitHub Actions",
        "n8n",
        "Playwright",
      ],
      myRole: [
        "에이전트가 읽는 컨벤션 파일 구조와 CI 검사 구축",
        "코드베이스를 메모리로 사용하도록 설계",
      ],
      problem: [
        "덧붙여 수정하면서 디버깅하기 어려운 코드 작성",
        "PR마다 각자 에이전트가 새로 작성하거나 컨벤션을 따르지 않는 문제",
        "리뷰에서 정한 컨벤션이나 받은 피드백이 다음 작업물에 반영 안되는 문제",
        "주석으로 임시방편 코드 작성",
      ],
      decision: [
        "코드베이스를 가장 영향력 있는 에이전트의 메모리로 판단",
        "컨벤션은 디렉토리별로 나눠야 필요한 컨텍스트만 제공 가능",
        "에이전트 오탐 가능성을 전제로 최종 검증은 사람 리뷰로 마무리",
      ],
      work: [
        "디렉토리별 AGENTS.md 세분화",
        "코드베이스 주석 정리(PR 80건, −9,079줄), 블록·2줄 이상 주석은 lint로 차단",
        "타입 단언 as를 lint error로 차단, 외부 값은 zod 파싱·내부는 타입 가드와 satisfies로 대체",
        "zod .catch()·z.coerce를 lint로 차단, 타입이 맞지 않는 값은 파싱 실패로 보고",
        "계층을 넘는 의존, 없어진 경로를 가리키는 문서는 merge 전 CI에서 차단",
        "AGENTS.md 한글화와 좋은 예·나쁜 예 추가. 신규 프론트엔드 팀원용 온보딩 문서 작성",
      ],
      results: [
        {
          value: "1,800여 건",
          label: "dev 머지 PR",
          basis: "GitHub · 2026-04-01~12-12",
        },
        {
          value: "88%",
          label: "에이전트 공동 작성 PR",
          basis: "GitHub · Co-authored-by 기준",
        },
        {
          value: "0.6%",
          label: "에이전트 공동 작성 커밋 중 revert",
          basis: "GitHub · 12 / 2,046, 2026-04-01~12-12",
        },
        {
          value: "89.0% → 94.8%",
          label: "생성 PR 대비 머지 비율",
          basis: "GitHub · 2026.04~08 대비 2026.09~12",
        },
        {
          value: "265곳 → 1곳",
          label: "타입 단언 as",
          basis: "GitHub · lint error 지정 전후",
        },
        {
          value: "29곳 → 0곳",
          label: "zod .catch()",
          basis: "GitHub · lint 차단 전후",
        },
        {
          value: "21개",
          label: "CI 하네스 검사 · 영향받는 범위만 실행",
          basis: "GitHub · 2026-12-08 기준",
        },
        {
          value: "24개",
          label: "AGENTS.md (루트 1 · 영역 3 · workspace 20)",
          basis: "GitHub · 2026-12-08",
        },
      ],
      note: "에이전트 공동 작성은 에이전트가 참여했다는 표시일 뿐, 단독 작성의 의미는 아님. 하네스 작업은 CI 검사(2026-04)부터 주석·타입 정리(2026-11 이후)까지 여러 시점에 나눠 진행해, 머지 비율이 오른 것을 어느 한 작업 덕분이라고 주장하지 않음. 에이전트가 고친 코드를 검증하는 방법은 아직 탐색 중.",
      diagrams: [
        {
          id: "agent-harness-context",
          alt: "AGENTS.md 24개의 구조. 루트 1개 아래 apps·features·packages 영역마다 1개씩 3개, 그 아래 workspace별로 apps 6개, features 5개, packages 9개로 모두 20개.",
          caption:
            "디렉토리별로 컨벤션을 정리해 에이전트에게 컨텍스트로 제공.",
        },
        {
          id: "agent-harness-ci",
          alt: "에이전트와 팀원의 PR이 올라오면 merge 전 CI가 바뀐 범위만 항목별로 검사. 하네스 검사 21개 항목은 에이전트 문서나 공통 설정이 바뀔 때, 타입 검사·lint·테스트는 영향받는 workspace만 실행. 하네스 검사: AGENTS.md 정책 누락, 없어진 경로를 가리키는 문서, 계층을 넘는 의존. 타입 검사: 타입 오류. lint: 타입 단언 as, zod schema의 catch·coerce·transform, 여러 줄 주석, console 직접 호출, React hooks 규칙. 테스트: 단위 테스트. 하나라도 실패하면 차단되어 다시 수정하고, 모두 통과하면 코드 리뷰 후 머지.",
          caption:
            "컨벤션은 merge 전 CI가 항목별로 검사하고, 통과한 PR만 코드 리뷰.",
        },
      ],
    },
  ],
};
