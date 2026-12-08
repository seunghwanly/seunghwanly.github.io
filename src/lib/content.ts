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
      "모바일(Flutter)에서 시작해 웹·인프라·모니터링까지 영역을 넓혀 온 Frontend Engineer 이승환의 포트폴리오.",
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
    "모바일(Flutter)에서 시작해 웹·인프라·모니터링까지 넓혀 온 프론트엔드 엔지니어.",
    "앱 심사에 묶이지 않는 웹 배포로, 작은 변경을 자주 내보내는 구조를 만드는 일에 집중.",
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
  scrollHint: "아래로 스크롤",
};

/* ================================================================== *
 * 2. 경력 및 활동
 * 출처: 이승환(Seunghwan Lee).md 경력·대외활동, 숫자는 지식그래프/흐름/결과 노트로 대조
 * (진술 등급인 인앱결제 매출 14%, 등급 없는 누적 이용자 237만은 쓰지 않음)
 * ================================================================== */

export const career: CareerCopy = {
  navLabel: "경력",
  title: "경력과 활동",
  lede: "모두가 같은 규칙 아래에서 개발할 수 있도록 규칙과 CI 검증을 표준화하고, 팀이 효율적으로 일하는 환경을 만들어 온 기록.",
  items: [
    {
      period: "2023.06 – 현재",
      org: "ppbstudios",
      role: "플랫폼팀(커머셜) · 프론트엔드",
      brief: "프론트엔드 기술 결정과 AI 하네스 구축을 맡고, 비정상·공격성 요청을 주기적으로 살펴 대응.",
      summary:
        "콘택트렌즈 브랜드 4개(윙크·하파크리스틴·츄렌즈·젬아워)와 제휴 안경원 804곳을 잇는 O2O 커머스예요. 윙크 앱은 로그인 MAU 8.5만(2026.09), 앱 예약 월 2~3만 건이에요. 여기서 프론트엔드 기술 결정과 AI 하네스 구축을 맡고 있고, 이상한 요청이나 공격성 요청도 주기적으로 살피고 막아요.",
      groups: [
        {
          title: "같은 규칙 아래 두기",
          cases: [
            {
              tag: "구조",
              period: "2026.03 – 현재",
              title: "웹 모노레포 설계",
              problem: "웹이 Vue2, Flutter Web, RN Web 세 곳에 흩어져 있었어요. 디자인 시스템도 고칠 때마다 npm 배포와 버전 업을 거쳐야 했어요.",
              work: "한 저장소로 모으고 서버 리소스 기준으로 apps·features·packages를 나눴어요. CI는 바뀐 부분과 영향받는 앱만 검사해요.",
              metrics: [
                { value: "4 · 26", label: "운영 앱 · 공유 feature", basis: "git · 2026-10-24" },
                { value: "4.5 → 2.9분", label: "PR 검증 CI 중앙값", basis: "git · 91회 → 100회" },
              ],
            },
            {
              tag: "AI 환경",
              period: "2026.04 – 현재",
              title: "AI 하네스 구축",
              problem: "에이전트가 PR마다 같은 실수를 반복했어요. 리뷰에서 알려 준 규칙이 다음 작업에 전해지지 않았거든요.",
              work: "규칙은 폴더마다 AGENTS.md에 적어 두고, 문서가 코드와 어긋나거나 계층을 넘는 의존이 생기면 CI가 막게 했어요.",
              metrics: [
                { value: "87%", label: "dev 커밋 중 AI 공동 작성", basis: "git · 1,854 / 2,130, 2026-04~12" },
                { value: "0.8%", label: "그중 되돌린 커밋", basis: "git · 15건" },
              ],
            },
            {
              tag: "디자인 시스템",
              period: "2023.06 – 현재",
              title: "WDS React 전환과 브랜드 확장",
              problem: "Flutter로 만든 WDS를 웹에서도 써야 했어요. 처음엔 RN Web으로 시도했는데, React용과 RN Web용 컴포넌트를 두 벌씩 만들어야 했어요.",
              work: "성능과 복잡도를 비교해 보고 React 하나로 가기로 했어요. 저장소 안으로 옮기면서 import 경로는 그대로 둬서, 웹앱들이 같은 PR에서 바로 반영돼요. 윙크에서 시작해 츄렌즈·젬아워까지, 주문서처럼 브랜드 색을 살리지 않아도 되는 화면에 적용했어요.",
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
              problem: "브랜드 4개가 같은 주문 상태를 각자 다르게 해석해서, 버그도 브랜드 수만큼 났어요. 앱 화면이라 문구 하나 바꾸는 데도 스토어 심사를 기다려야 했고요.",
              work: "화면을 하나로 합치자고 제안했어요. 예약 상태를 steps · current · terminated 세 값으로 정해 백엔드에 반영하고, 웹앱 하나로 만들어 앱에서는 웹뷰로 열어요.",
              metrics: [
                { value: "5곳 → 1개", label: "예약상세 화면", basis: "git" },
                { value: "−3,493줄", label: "기존 예약상세 제거", basis: "git" },
              ],
            },
            {
              tag: "가입",
              period: "2026.09 – 현재",
              title: "통합멤버십 가입 플로우 개선",
              problem: "가입이 점유인증에 머물러 있었어요. 본인인증 기반 통합멤버십으로 바꾸려면 기존 매장연동 플로우도 같이 풀어야 했어요.",
              work: "유저 유형별로 플로우를 나누자고 제안하고 백엔드와 함께 설계했어요. 매장연동도 그 안으로 합쳤어요. 출시 뒤엔 세션 리플레이로 어디서 이탈하는지 보고, 신규가입 기준을 온보딩 완료 시점으로 다시 잡았어요.",
              metrics: [
                { value: "77.7 → 79.3%", label: "가입 세션 전환", basis: "datadog · 라이브 첫 주 → 전 브랜드 적용 주" },
              ],
            },
            {
              tag: "커머스",
              period: "2026.11 – 2026.12",
              title: "최대혜택가",
              problem: "상품상세에 처음 보이는 혜택가와, 쿠폰받기를 눌렀을 때 나오는 쿠폰 목록이 서로 달랐어요. 혜택가는 세 가지 경우를 따로 조회해 계산했거든요.",
              work: "두 곳이 같은 쿠폰 목록을 쓰도록 API부터 화면까지 직접 만들고, 그중 가장 큰 혜택으로 가격을 보여 줘요. 할인율 계산식이나 품절 상품은 안 보이게 하는 정책은 디자인과 맞췄고, 윙크부터 내보냈어요.",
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
              problem: "main에 머지하면 바로 운영에 나갔어요. 배포 직후엔 이전 화면을 열어 둔 사용자에게 청크 로드 에러가 났고요.",
              work: "live 태그를 달 때만 배포하고, 바뀐 앱만 나가게 했어요. 이전 빌드 파일은 7일 남겨 두고, 실패하면 로그와 함께 Slack으로 알려요.",
              metrics: [{ value: "173회", label: "운영 배포 (실패 2회)", basis: "git · 2026.06~09" }],
            },
            {
              tag: "운영",
              period: "2026.07 – 현재",
              title: "주간 에러 트리아지 자동화",
              problem: "에러는 Datadog에 쌓이는데, 대시보드를 직접 열어 보는 사람만 알았어요.",
              work: "매주 에러를 Slack 캔버스에 모으면 에이전트가 원인을 분석하고 수정 PR까지 올려요. 에이전트도 틀릴 수 있으니 판단은 사람이 PR 리뷰에서 해요.",
              metrics: [{ value: "23건", label: "머지된 에이전트 수정 PR", basis: "git · 2026.06~10" }],
            },
            {
              tag: "성능",
              period: "2026.10",
              title: "Android 웹뷰 프레임 드랍",
              problem: "홈과 스토어를 Flutter 앱 안 웹뷰로 옮긴 뒤, Galaxy S24+에서 스크롤과 GNB 접힘이 버벅였어요.",
              work: "Perfetto로 구간별 원인을 찾아 보니 아이콘 그리는 비용과 레이아웃 구조 문제였어요. 아이콘 saveLayer를 없애고, GNB 애니메이션을 바꾸고, 가려진 웹뷰는 멈추게 했어요.",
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
      brief: "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 개발해 출시.",
      summary:
        "AI 토플 채점 서비스 TestGlider의 첫 모바일 앱을 만들어 출시했어요. 2022.08부터는 플랫폼개발팀에서 모바일 파트 리드를 맡았어요.",
      groups: [
        {
          title: "첫 모바일 앱",
          cases: [
            {
              tag: "출시",
              period: "2022.03 – 2022.08",
              title: "TestGlider 앱 출시",
              problem: "웹으로만 있던 TOEFL 학습 서비스를 3~4개월 안에 앱으로 내야 했어요.",
              work: "웹을 다 옮기는 대신 Speaking과 Listening만 먼저 만들기로 범위를 좁혔어요. 구조는 Flutter와 GetX로 3계층을 잡았어요.",
              metrics: [{ value: "2022.08", label: "첫 앱 출시", basis: "git" }],
            },
            {
              tag: "결제",
              period: "2022.06",
              title: "인앱결제 라이브러리 fork",
              problem: "Play Store 정책이 바뀌면서 인앱결제 조회가 막혔어요. 라이브러리 업데이트는 언제 나올지 몰랐고요.",
              work: "업데이트를 기다리지 않고 in_app_purchase를 fork해서 BillingClient 5.1.0에 맞췄어요. 그걸로 결제가 다시 정상으로 돌아왔어요.",
            },
            {
              tag: "AI 평가",
              period: "2022.07",
              title: "Speaking 음원 표준화",
              problem: "'업로드가 느리다'는 신고와 '웹과 앱의 AI 점수가 다르다'는 신고가 따로 들어왔어요. 알고 보니 원인은 모델 입력 스펙 하나였어요.",
              work: "FFmpeg로 음원을 FLAC 무손실로 압축하고 44.1kHz로 맞췄어요. 그 뒤로 같은 발음엔 같은 점수가 나왔어요.",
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
      summary: "앱 RUM에서 URL query가 보이지 않던 문제를 앱마다 따로 우회하지 않고, dd-sdk-flutter에 query 파싱 기능을 직접 기여해 해결.",
      href: "https://github.com/DataDog/dd-sdk-flutter/pull/1069",
    },
    {
      period: "2025.06 – 현재",
      title: "kakao_maps_flutter",
      summary: "Android·iOS Kakao Maps SDK v2를 Flutter에서 쓸 수 있는 패키지를 pub.dev에 배포하고 꾸준히 유지.",
      href: "https://pub.dev/packages/kakao_maps_flutter",
    },
    {
      period: "2022.10 – 2022.12",
      title: "Dart·Flutter 강의",
      summary: "Goorm에서 2개 과정을 만들고, Comento에서 5주 실무 강의를 진행.",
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
  lede: "회사에서 맡은 역할을 가장 잘 보여 주는 세 가지 프로젝트.",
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
      roleTag: "구조를 정하고 운영하기",
      title: "모노레포 설계 및 운영",
      period: "2026.03 – 현재",
      org: "ppbstudios",
      summary:
        "Vue2, Flutter Web, RN Web으로 흩어져 있던 웹을 서버 리소스 기준으로 나눠 한 저장소로 통합.",
      headline: {
        value: "4.5분 → 2.9분",
        label: "PR 검증 CI 소요 시간(중앙값)",
        basis: "git · CI workflow 성공 실행, 전 91회 / 후 100회",
      },
      stack: ["TypeScript", "React", "Next.js", "React Native Web", "Zustand", "TanStack Query", "GitHub Actions"],
      myRole: "저장소 구조와 규칙을 정했어요. 디자인 시스템을 옮기는 일과 CI 개선도 직접 했어요.",
      problem:
        "웹 서비스가 Vue2, Flutter Web, React Native Web으로 흩어져 있었어요. 디자인 시스템은 다른 저장소에서 npm으로 받아 썼고요. 그래서 컴포넌트 하나만 고쳐도 그 저장소를 배포하고 버전을 올려야 앱에 반영됐어요.",
      decision:
        "서비스는 여럿이어도 서버는 하나예요. 그래서 클라이언트도 서버 기준으로 나눴어요. apps는 배포 단위, features는 서버 리소스 단위, packages는 공통 코드예요. 앱은 화면과 배포만 맡게 얇게 뒀어요. 디자인 시스템은 import 경로를 그대로 두고 안쪽 구현만 옮겼어요.",
      work: [
        "디자인 시스템을 토큰부터 컴포넌트까지 차례로 옮겼어요. import 경로를 유지해서 앱 코드는 안 고쳤어요.",
        "CI는 바뀐 패키지와 그걸 쓰는 패키지만 검사해요. job 하나로 순서대로 돌던 검증을 최대 9개로 나눠 동시에 돌려요.",
        "폴더마다 AGENTS.md에 규칙을 적고, lint와 테스트로 확인해요.",
        "안 쓰는 feature 9개를 지웠어요(138파일, −6,677줄).",
      ],
      results: [
        { value: "4 · 26 · 9", label: "한 저장소의 운영 앱 · feature · package", basis: "git · 2026-10-24 dev·main 확인" },
        { value: "4.5 → 2.9분", label: "PR 검증 CI 중앙값", basis: "git · 10/26~11/05 91회 → 11/07~11/17 100회" },
        { value: "9.1 → 3.4분", label: "PR 검증 CI 상위 25% 구간", basis: "git · 같은 기간" },
      ],
      note: "츄렌즈 자사몰, 주문서, 윙크 웹이 인증·상품·주문 feature를 같이 써요. feature 하나를 고치면 여러 앱이 함께 바뀌어서, 그 앱들까지 CI가 같이 검사해요.",
      diagram: {
        alt: "이전에는 Vue2, Flutter Web, RN Web 웹앱이 따로 있었고 디자인 시스템 저장소가 npm 배포와 버전 업을 거쳐 반영됐어요. 지금은 한 저장소 안에서 apps 4개가 features 26개를, features가 packages 9개를 쓰고, features는 하나의 서버 endpoint를 호출해요.",
        caption: "서비스는 여럿이지만 서버는 하나라서, 클라이언트도 서버 리소스 단위(features)로 나눴어요.",
      },
    },
    {
      id: "membership",
      illustration: "smartphone",
      roleTag: "여러 브랜드에 걸친 기능 내보내기",
      title: "통합멤버십 2차 · 통합계정 로그인",
      period: "2026.09 – 현재",
      org: "ppbstudios",
      summary:
        "점유인증에 머물던 가입을 본인인증 기반 통합멤버십으로 바꾸고, 전 브랜드에 적용.",
      headline: {
        value: "77.7%",
        label: "라이브 첫 주 가입 세션 전환",
        basis: "datadog · Product Analytics 퍼널, 7,793 / 10,030 세션",
      },
      stack: ["React", "TypeScript", "KCP PASS", "Datadog RUM", "Session Replay"],
      myRole:
        "유저 플로우를 제안했고, 시퀀스 다이어그램과 API 인터페이스는 백엔드와 같이 정했어요. 가입 화면은 제가 만들고, API 안쪽은 백엔드가 맡았어요.",
      problem:
        "윙크 가입이 점유인증에 머물러 있었어요. KCP PASS 본인인증과 CI 기반 통합멤버십으로 바꿔야 했는데, 옛 버전 앱이 남아 있으면 그쪽은 계속 점유인증으로만 가입하는 문제가 있었어요.",
      decision:
        "다른 서비스의 통합 로그인을 참고해 유저 유형별로 플로우를 나눴어요. 기존 매장연동도 이 플로우 안으로 합쳤어요. 옛 버전 앱은 막고, 배포는 윙크 앱 먼저, 그다음 츄렌즈 필수 가입 순으로 나눴어요. 출시 뒤엔 신규가입 기준을 온보딩 완료 시점으로 다시 잡았어요.",
      work: [
        "통합 가입 화면을 만들었어요. 동의, 본인확인 안내, KCP PASS 본인인증, 완료 순이에요.",
        "새 가입 플로우는 기존 플로우와 모듈째 떼어 놓고, 인증 API 클라이언트도 역할별로 나눴어요.",
        "소셜 로그인도 통합멤버십과 이어지게 해서 전 브랜드에 적용했어요.",
        "출시 뒤 Datadog RUM과 로그 뷰를 만들고, 세션 리플레이로 어디서 이탈하는지 봤어요.",
        "통합 가입 API로 바꾸고 예전 매장연동 경로를 지웠어요.",
      ],
      results: [
        { value: "77.7%", label: "라이브 첫 주 가입 세션 전환", basis: "datadog · 7,793 / 10,030, 9/22~9/28" },
        { value: "79.3%", label: "전 브랜드 적용 주 세션 전환", basis: "datadog · 7,541 / 9,505, 9/28~10/02" },
        { value: "−13,056줄", label: "예전 매장연동 경로 제거", basis: "git · 2026-11-12" },
      ],
      diagram: {
        alt: "4개 브랜드의 로그인·가입 진입에서 유저 유형을 판정해 신규 유저와 기존 유저로 나누고, 회원 웹앱 통합 가입 플로우의 통합 동의, 본인확인 안내, KCP PASS 본인인증, 완료(통합멤버십) 단계를 거쳐요. 하위 버전 앱은 차단 정책으로 막고, 라이브 첫 주 10,030 세션 중 7,793 세션이 완료했어요.",
        caption: "유저 유형별로 플로우를 나누고, 본인인증을 가입의 필수 단계로 뒀어요.",
      },
    },
    {
      id: "agent-harness",
      illustration: "terminal",
      roleTag: "팀이 AI와 일하는 환경 만들기",
      title: "AI 하네스 구축",
      period: "2026.04 – 현재",
      org: "ppbstudios",
      summary:
        "규칙은 에이전트가 읽는 파일에 두고, 그 파일이 코드와 맞는지는 CI가 검사하도록 구성.",
      headline: {
        value: "87%",
        label: "dev 커밋 중 AI 공동 작성",
        basis: "git · 1,854 / 2,130, 2026-04~12, merge 제외",
      },
      stack: ["AGENTS.md", "Claude Code", "GitHub Actions", "n8n", "Playwright"],
      myRole: "에이전트가 읽는 규칙 파일 구조와 CI 검사를 만들었어요. 팀원도 같은 규칙으로 AI와 일하도록 온보딩 문서를 썼어요.",
      problem:
        "API 응답에 camelCase와 snake_case가 섞여 있어서, 에이전트가 PR마다 같은 변환 코드를 새로 만들었어요. 저장소에 들어와 어떤 문서부터 읽어야 하는지도 정해져 있지 않았고요.",
      decision:
        "리뷰에서만 규칙을 말하면 에이전트는 다음 작업에서 또 몰라요. 그래서 규칙은 에이전트가 읽는 AGENTS.md에 두고, 그 파일이 코드와 어긋나는지는 CI가 검사하게 했어요.",
      work: [
        "계층을 넘는 의존이나 없어진 경로를 가리키는 문서가 있으면 CI에서 막아요.",
        "루트에 CLAUDE.md 진입점을 두고 매주 점검해요. 에이전트 문서만 바뀐 PR도 전체를 검사해요.",
        "이슈에서 에이전트, PR까지 누가 요청했는지 따라가게 했어요. PR이 올라오면 n8n이 관련자를 자동으로 태그해요.",
        "AGENTS.md를 한글로 옮기고 좋은 예·나쁜 예를 붙였어요. 새로 온 프론트엔드 팀원용 온보딩 문서도 썼어요.",
      ],
      results: [
        { value: "87%", label: "dev 커밋 중 AI 공동 작성", basis: "git · 1,854 / 2,130, 2026-04~12" },
        { value: "0.8%", label: "AI 공동 작성 커밋 중 되돌린 것", basis: "git · 15건" },
        { value: "24개", label: "AGENTS.md (루트 1 · 영역 3 · workspace 20)", basis: "git · 2026-10-24" },
      ],
      note: "AI 공동 작성은 AI가 참여했다는 뜻이지, 혼자 썼다는 뜻은 아니에요. 하네스 전과 비교할 기준이 없어서 'AGENTS.md 덕분'이라고 말하진 않아요. 에이전트가 고친 코드를 검증하는 방법은 아직 찾고 있어요.",
      diagram: {
        alt: "이슈를 받은 에이전트가 CLAUDE.md 진입점과 AGENTS.md 24개를 읽고 PR을 올려요. CI harness gates가 계층 경계를 넘는 의존과 없어진 경로를 가리키는 문서를 검사해, 위반이면 차단해 에이전트가 다시 고치고, 통과하면 n8n이 관련자를 태그해 사람이 리뷰하고 머지해요.",
        caption: "규칙은 에이전트가 읽는 파일에 두고, 그 파일이 코드와 맞는지는 CI가 검사해요.",
      },
    },
  ],
};
