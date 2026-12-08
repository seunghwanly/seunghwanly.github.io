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
  // name·role 글자를 바꾸면 `npm run font:emphasis`로 제목 폰트 서브셋을 다시 만드세요.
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
      "모바일(Flutter)에서 시작해 웹·인프라·모니터링까지 넓혀 온 Frontend Engineer 이승환의 포트폴리오입니다.",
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
    "모바일(Flutter)에서 시작해 웹·인프라·모니터링까지 넓혀 왔어요.",
    "앱 심사에 묶이지 않는 웹 배포로 작은 변경을 자주 내보내는 구조를 만들어요.",
  ],
  principlesLabel: "일하는 원칙",
  principles: [
    "작은 단위 배포",
    "점진적 전환",
    "지표 기반 결정",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/seunghwanly", icon: "github" },
    { label: "Medium", href: "https://medium.com/@seunghwanly", icon: "medium" },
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
      brief: "프론트엔드 기술 결정과 AI 하네스 구축을 맡고 있어요. 이상한 요청이나 공격성 요청도 주기적으로 살피고 막아요.",
      summary:
        "콘택트렌즈 브랜드 4개(윙크·하파크리스틴·츄렌즈·젬아워)와 제휴 안경원 804곳을 잇는 O2O 커머스. 윙크 앱 로그인 MAU 8.5만(2026.09), 앱 예약 월 2~3만 건. 프론트엔드 기술 결정과 AI 하네스 구축 담당, 비정상·공격성 요청 주기적 모니터링과 차단.",
      groups: [
        {
          title: "같은 규칙 아래 두기",
          cases: [
            {
              tag: "구조",
              period: "2026.03 – 현재",
              title: "웹 모노레포 설계",
              problem: "웹이 Vue2, Flutter Web, RN Web 세 곳에 분산. 디자인 시스템은 수정마다 npm 배포와 버전 업 필요.",
              work: "한 저장소로 통합하고 서버 리소스 기준으로 apps·features·packages 분리. CI는 바뀐 부분과 영향받는 앱만 검사.",
              metrics: [
                { value: "4 · 26", label: "운영 앱 · 공유 feature", basis: "git · 2026-10-24" },
                { value: "4.5 → 2.9분", label: "PR 검증 CI 중앙값", basis: "git · 91회 → 100회" },
              ],
            },
            {
              tag: "AI 환경",
              period: "2026.04 – 현재",
              title: "AI 하네스 구축",
              problem: "에이전트 PR마다 같은 실수 반복. 리뷰에서 정한 규칙이 다음 작업에 전달되지 않는 구조.",
              work: "폴더별 AGENTS.md에 규칙 정리. 문서와 코드의 불일치, 계층을 넘는 의존은 CI에서 차단.",
              metrics: [
                { value: "87%", label: "dev 커밋 중 AI 공동 작성", basis: "git · 1,854 / 2,130, 2026-04~12" },
                { value: "0.8%", label: "그중 되돌린 커밋", basis: "git · 15건" },
              ],
            },
            {
              tag: "디자인 시스템",
              period: "2023.06 – 현재",
              title: "WDS React 전환과 브랜드 확장",
              problem: "Flutter로 만든 WDS를 웹에서도 쓸 필요. 처음엔 RN Web으로 시도했으나 React용·RN Web용 컴포넌트를 두 벌씩 작성하는 부담.",
              work: "성능과 복잡도를 비교해 React 단일화 결정. import 경로를 유지한 채 저장소 안으로 옮겨, 웹앱들이 같은 PR에서 바로 반영. 윙크에서 시작해 츄렌즈·젬아워까지, 주문서처럼 브랜드 색이 필요 없는 화면에 적용.",
              metrics: [{ value: "40~42개", label: "WDS 컴포넌트", basis: "당시 측정 · Notion" }],
            },
          ],
        },
        {
          title: "제안해서 내보낸 기능",
          cases: [
            {
              tag: "통합",
              period: "2026.07 – 2026.08",
              title: "예약상세 4브랜드 통합",
              problem: "브랜드 4개가 같은 주문 상태를 각자 해석해 버그도 브랜드 수만큼 발생. 앱 화면이라 문구 하나 수정에도 스토어 심사 대기.",
              work: "화면 통합 제안. 예약 상태를 steps · current · terminated 세 값으로 정의해 백엔드에 반영하고, 웹앱 하나로 만들어 앱에서는 웹뷰로 노출.",
              metrics: [
                { value: "5곳 → 1개", label: "예약상세 화면", basis: "git" },
                { value: "−3,493줄", label: "기존 예약상세 제거", basis: "git" },
              ],
            },
            {
              tag: "가입",
              period: "2026.09 – 현재",
              title: "통합멤버십 가입 플로우 개선",
              problem: "점유인증에 머문 가입. 본인인증 기반 통합멤버십으로 바꾸려면 기존 매장연동 플로우도 함께 정리 필요.",
              work: "유저 유형별 플로우 제안, 백엔드와 공동 설계. 매장연동도 같은 플로우로 통합. 출시 후 세션 리플레이로 이탈 지점을 확인하고, 신규가입 기준을 온보딩 완료 시점으로 재정의.",
              metrics: [
                { value: "77.7 → 79.3%", label: "가입 세션 전환", basis: "datadog · 라이브 첫 주 → 전 브랜드 적용 주" },
              ],
            },
            {
              tag: "커머스",
              period: "2026.11 – 2026.12",
              title: "최대혜택가",
              problem: "상품상세 첫 화면의 혜택가와 쿠폰받기 목록이 서로 불일치. 혜택가는 세 가지 경우를 따로 조회해 계산하는 구조.",
              work: "두 곳이 같은 쿠폰 목록을 쓰도록 API부터 화면까지 직접 구현, 그중 가장 큰 혜택으로 가격 표시. 할인율 계산식, 품절 상품 미노출 같은 정책은 디자인과 합의 후 윙크부터 출시.",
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
              problem: "main 머지가 곧 운영 배포. 배포 직후 이전 화면을 열어 둔 사용자에게 청크 로드 에러 발생.",
              work: "live 태그를 달 때만, 바뀐 앱만 배포. 이전 빌드 파일 7일 보존, 실패 시 로그와 함께 Slack 알림.",
              metrics: [{ value: "173회", label: "운영 배포 (실패 2회)", basis: "git · 2026.06~09" }],
            },
            {
              tag: "운영",
              period: "2026.07 – 현재",
              title: "주간 에러 트리아지 자동화",
              problem: "에러는 Datadog에 쌓이지만, 대시보드를 직접 여는 사람만 인지.",
              work: "주간 에러를 Slack 캔버스에 모으면 에이전트가 원인 분석부터 수정 PR까지 진행. 에이전트도 틀릴 수 있어 최종 판단은 사람의 PR 리뷰.",
              metrics: [{ value: "23건", label: "머지된 에이전트 수정 PR", basis: "git · 2026.06~10" }],
            },
            {
              tag: "성능",
              period: "2026.10",
              title: "Android 웹뷰 프레임 드랍",
              problem: "홈과 스토어를 Flutter 앱 안 웹뷰로 옮긴 뒤, Galaxy S24+에서 스크롤과 GNB 접힘 버벅임.",
              work: "Perfetto로 구간별 원인을 분석해 아이콘 그리기 비용과 레이아웃 구조 문제로 확인. 아이콘 saveLayer 제거, GNB 애니메이션 변경, 가려진 웹뷰 정지.",
              metrics: [
                { value: "32.9 → 1.0%", label: "GNB 접기 16ms 초과 프레임", basis: "당시 측정 · S24+, 세 변경 합산" },
                { value: "23.3 → 3.0%", label: "스토어 스크롤 16ms 초과", basis: "당시 측정 · S24+" },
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
      brief: "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 만들어 출시했어요.",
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
              problem: "웹으로만 있던 TOEFL 학습 서비스를 3~4개월 안에 앱으로 출시해야 하는 상황.",
              work: "웹 전체 이전 대신 Speaking과 Listening으로 범위 축소. Flutter와 GetX로 3계층 구조 설계.",
              metrics: [{ value: "2022.08", label: "첫 앱 출시", basis: "git" }],
            },
            {
              tag: "결제",
              period: "2022.06",
              title: "인앱결제 라이브러리 fork",
              problem: "Play Store 정책 변경으로 인앱결제 조회 차단. 라이브러리 업데이트 시점은 불확실.",
              work: "업데이트를 기다리지 않고 in_app_purchase를 fork해 BillingClient 5.1.0 대응, 결제 정상화.",
            },
            {
              tag: "AI 평가",
              period: "2022.07",
              title: "Speaking 음원 표준화",
              problem: "'업로드가 느리다'는 신고와 '웹과 앱의 AI 점수가 다르다'는 신고가 따로 접수. 원인은 모델 입력 스펙 하나.",
              work: "FFmpeg로 음원을 FLAC 무손실 압축, 44.1kHz로 표준화. 같은 발음에 같은 점수가 나오도록 개선.",
              metrics: [{ value: "3.4MB → 340KB", label: "음원 용량", basis: "당시 측정" }],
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
      summary: "앱 RUM에서 URL query가 보이지 않던 문제를 앱마다 따로 우회하지 않고, dd-sdk-flutter에 query 파싱 기능을 직접 기여해 풀었어요.",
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
  caseLabels: { problem: "문제", work: "한 일" },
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
        "Vue2, Flutter Web, RN Web으로 흩어져 있던 웹을 서버 리소스 기준으로 나눠 한 저장소로 모았어요.",
      headline: {
        value: "4.5분 → 2.9분",
        label: "PR 검증 CI 소요 시간(중앙값)",
        basis: "git · CI workflow 성공 실행, 전 91회 / 후 100회",
      },
      stack: ["TypeScript", "React", "Next.js", "React Native Web", "Zustand", "TanStack Query", "GitHub Actions"],
      myRole: "저장소 구조와 규칙 설계. 디자인 시스템 이전과 CI 개선도 직접 진행.",
      problem:
        "웹 서비스가 Vue2, Flutter Web, React Native Web으로 분산. 디자인 시스템은 다른 저장소에서 npm으로 받아 쓰는 구조라, 컴포넌트 하나를 고쳐도 그 저장소 배포와 버전 업을 거쳐야 앱에 반영.",
      decision:
        "서비스는 여럿이어도 서버는 하나. 그래서 클라이언트도 서버 기준으로 분리: apps는 배포 단위, features는 서버 리소스 단위, packages는 공통 코드. 앱은 화면과 배포만 맡도록 얇게 유지. 디자인 시스템은 import 경로를 그대로 두고 내부 구현만 이전.",
      work: [
        "디자인 시스템을 토큰부터 컴포넌트까지 순서대로 이전. import 경로를 유지해 앱 코드 수정 없음.",
        "CI는 바뀐 패키지와 그 패키지를 쓰는 패키지만 검사. job 하나로 직렬 실행하던 검증을 최대 9개로 나눠 병렬 실행.",
        "폴더별 AGENTS.md에 규칙 정리, lint와 테스트로 확인.",
        "안 쓰는 feature 9개 제거(138파일, −6,677줄).",
      ],
      results: [
        { value: "4 · 26 · 9", label: "한 저장소의 운영 앱 · feature · package", basis: "git · 2026-10-24 dev·main 확인" },
        { value: "4.5 → 2.9분", label: "PR 검증 CI 중앙값", basis: "git · 10/26~11/05 91회 → 11/07~11/17 100회" },
        { value: "9.1 → 3.4분", label: "PR 검증 CI 상위 25% 구간", basis: "git · 같은 기간" },
      ],
      note: "츄렌즈 자사몰, 주문서, 윙크 웹이 인증·상품·주문 feature를 공유. feature 하나를 고치면 여러 앱이 함께 바뀌므로, 그 앱들까지 CI에서 함께 검사.",
      diagram: {
        alt: "이전: Vue2, Flutter Web, RN Web 웹앱이 따로 있고, 디자인 시스템 저장소는 npm 배포와 버전 업을 거쳐 반영. 현재: 한 저장소 안에서 apps 4개가 features 26개를, features가 packages 9개를 사용하고, features는 하나의 서버 endpoint를 호출.",
        caption: "서비스는 여럿이지만 서버는 하나라서, 클라이언트도 서버 리소스 단위(features)로 분리.",
      },
    },
    {
      id: "membership",
      illustration: "smartphone",
      roleTag: "여러 브랜드에 걸친 기능을 내보내요",
      title: "통합멤버십 2차 · 통합계정 로그인",
      period: "2026.09 – 현재",
      org: "ppbstudios",
      summary:
        "점유인증에 머물던 가입을 본인인증 기반 통합멤버십으로 바꾸고, 전 브랜드에 적용했어요.",
      headline: {
        value: "77.7%",
        label: "라이브 첫 주 가입 세션 전환",
        basis: "datadog · Product Analytics 퍼널, 7,793 / 10,030 세션",
      },
      stack: ["React", "TypeScript", "KCP PASS", "Datadog RUM", "Session Replay"],
      myRole:
        "유저 플로우 제안, 시퀀스 다이어그램과 API 인터페이스는 백엔드와 공동 설계. 가입 화면은 직접 구현, API 내부는 백엔드 담당.",
      problem:
        "윙크 가입이 점유인증에 머문 상태. KCP PASS 본인인증과 CI 기반 통합멤버십으로 전환이 필요했고, 옛 버전 앱이 남으면 그쪽은 계속 점유인증으로만 가입되는 문제.",
      decision:
        "다른 서비스의 통합 로그인을 참고해 유저 유형별로 플로우 분리. 기존 매장연동도 이 플로우 안으로 통합. 옛 버전 앱은 차단하고, 배포는 윙크 앱 → 츄렌즈 필수 가입 순으로 단계화. 출시 후 신규가입 기준을 온보딩 완료 시점으로 재정의.",
      work: [
        "통합 가입 화면 구현: 동의, 본인확인 안내, KCP PASS 본인인증, 완료.",
        "새 가입 플로우를 기존 플로우와 모듈 단위로 분리, 인증 API 클라이언트도 역할별로 분리.",
        "소셜 로그인과 통합멤버십 연동, 전 브랜드 적용.",
        "출시 후 Datadog RUM과 로그 뷰 구성, 세션 리플레이로 이탈 지점 분석.",
        "통합 가입 API로 전환, 예전 매장연동 경로 제거.",
      ],
      results: [
        { value: "77.7%", label: "라이브 첫 주 가입 세션 전환", basis: "datadog · 7,793 / 10,030, 9/22~9/28" },
        { value: "79.3%", label: "전 브랜드 적용 주 세션 전환", basis: "datadog · 7,541 / 9,505, 9/28~10/02" },
        { value: "−13,056줄", label: "예전 매장연동 경로 제거", basis: "git · 2026-11-12" },
      ],
      diagram: {
        alt: "4개 브랜드의 로그인·가입 진입에서 유저 유형을 판정해 신규 유저와 기존 유저로 분기. 회원 웹앱 통합 가입 플로우는 통합 동의, 본인확인 안내, KCP PASS 본인인증, 완료(통합멤버십) 순서. 하위 버전 앱은 차단 정책으로 막고, 라이브 첫 주 10,030 세션 중 7,793 세션 완료.",
        caption: "유저 유형별로 플로우를 나누고, 본인인증을 가입의 필수 단계로 지정.",
      },
    },
    {
      id: "agent-harness",
      illustration: "terminal",
      roleTag: "팀이 AI와 일하는 환경을 만들어요",
      title: "AI 하네스 구축",
      period: "2026.04 – 현재",
      org: "ppbstudios",
      summary:
        "규칙은 에이전트가 읽는 파일에 두고, 그 파일이 코드와 맞는지는 CI가 검사하게 했어요.",
      headline: {
        value: "87%",
        label: "dev 커밋 중 AI 공동 작성",
        basis: "git · 1,854 / 2,130, 2026-04~12, merge 제외",
      },
      stack: ["AGENTS.md", "Claude Code", "GitHub Actions", "n8n", "Playwright"],
      myRole: "에이전트가 읽는 규칙 파일 구조와 CI 검사 구축. 팀원도 같은 규칙으로 AI와 일하도록 온보딩 문서 작성.",
      problem:
        "API 응답에 camelCase와 snake_case가 섞여 있어, 에이전트가 PR마다 같은 변환 코드를 새로 작성. 저장소에서 어떤 문서부터 읽어야 하는지도 정해지지 않은 상태.",
      decision:
        "리뷰에서만 정한 규칙은 에이전트의 다음 작업에 전달되지 않는 한계. 그래서 규칙은 에이전트가 읽는 AGENTS.md에 두고, 그 파일과 코드의 불일치는 CI가 검사.",
      work: [
        "계층을 넘는 의존, 없어진 경로를 가리키는 문서는 CI에서 차단.",
        "루트에 CLAUDE.md 진입점을 두고 주간 점검. 에이전트 문서만 바뀐 PR도 전체 검사.",
        "이슈 → 에이전트 → PR 흐름에서 요청자 추적. PR이 올라오면 n8n이 관련자 자동 태그.",
        "AGENTS.md 한글화와 좋은 예·나쁜 예 추가. 신규 프론트엔드 팀원용 온보딩 문서 작성.",
      ],
      results: [
        { value: "87%", label: "dev 커밋 중 AI 공동 작성", basis: "git · 1,854 / 2,130, 2026-04~12" },
        { value: "0.8%", label: "AI 공동 작성 커밋 중 되돌린 것", basis: "git · 15건" },
        { value: "24개", label: "AGENTS.md (루트 1 · 영역 3 · workspace 20)", basis: "git · 2026-10-24" },
      ],
      note: "AI 공동 작성은 AI 참여의 표시일 뿐, 단독 작성의 의미는 아님. 하네스 이전과 비교할 기준이 없어 'AGENTS.md 덕분'이라는 인과는 주장하지 않음. 에이전트가 고친 코드를 검증하는 방법은 아직 탐색 중.",
      diagram: {
        alt: "이슈를 받은 에이전트가 CLAUDE.md 진입점과 AGENTS.md 24개를 읽고 PR 생성. CI harness gates가 계층 경계를 넘는 의존과 없어진 경로를 가리키는 문서를 검사해, 위반이면 차단 후 에이전트가 재수정, 통과하면 n8n이 관련자를 태그하고 사람이 리뷰 후 머지.",
        caption: "규칙은 에이전트가 읽는 파일에, 그 파일과 코드의 일치 여부는 CI가 검사.",
      },
    },
  ],
};
