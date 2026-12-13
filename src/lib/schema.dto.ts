/**
 * 화면에 들어가는 문구의 형태만 정의합니다.
 * 실제 문구는 `lib/content.ts`, 구조와 스타일은 `components/`에 있습니다.
 *
 * 화면은 하나이고, 화면 높이 단위로 넘어가는 세 섹션으로 되어 있습니다.
 *   1. 소개      이름 · 역할 · 짧은 소개
 *   2. 경력      주요 경력과 활동
 *   3. 프로젝트  3개 카드, 누르면 오른쪽에서 상세 Drawer 가 열림
 */

/* ================================================================== *
 * 사이트 전체
 * ================================================================== */

type SiteMetadataCopy = {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  applicationName: string;
  keywords: string[];
  shareTitle: string;
  shareDescription: string;
  ogImageAlt: string;
};

export type SiteCopy = {
  name: string;
  role: string;
  email: string;
  skipToContent: string;
  metadata: SiteMetadataCopy;
  /** 화면 오른쪽 섹션 점 내비게이션 이름. */
  sectionNavLabel: string;
  themeToggle: { toLight: string; toDark: string };
};

/* ================================================================== *
 * 1. 소개
 * ================================================================== */

export type LinkCopy = {
  label: string;
  href: string;
  icon: "github" | "medium" | "mail";
};

export type IdentityCopy = {
  navLabel: string;
  /** 소개 문단. 한 항목이 한 문장입니다. */
  intro: string[];
  /** 일하는 원칙(지식그래프 원칙 노드, 본인 작성). */
  principlesLabel: string;
  principles: string[];
  links: LinkCopy[];
  scrollHint: string;
};

/* ================================================================== *
 * 2. 경력 및 활동
 * ================================================================== */

export type CareerItem = {
  /** "2023.06 – 현재" 처럼 사람이 읽는 기간. */
  period: string;
  org: string;
  role: string;
  /** 카드에 보이는 한 문장. 카드가 장식 덩어리라 두세 줄을 넘기지 않습니다. */
  brief: string;
  /** 아래부터는 "자세히 보기" drawer 에만 보입니다. */
  summary: string;
  /** 이력서 한 줄을 문제 → 한 일 → 숫자로 풀어 쓴 사례를 주제별로 묶습니다. */
  groups: { title: string; cases: CareerCase[] }[];
};

export type CareerCase = {
  /** 사례 위에 작게 붙는 분야. 예: "구조", "배포". */
  tag: string;
  period: string;
  title: string;
  /** 목록으로 나열되는 항목. 한 항목에 한 가지 사실만 씁니다. */
  problem: string[];
  work: string[];
  /** 지식그래프 결과 노트의 등급(git·datadog·당시 측정)만 씁니다. */
  metrics?: Metric[];
};

export type ActivityItem = {
  period: string;
  title: string;
  summary: string;
  /** 제목 자체가 가리키는 곳. */
  href?: string;
  /** 설명 아래 한 줄로 보이는 링크 묶음. 예: "Goorm  Dart · Flutter" */
  links?: { source: string; items: { label: string; href: string }[] };
};

export type CareerCopy = {
  navLabel: string;
  title: string;
  lede: string;
  items: CareerItem[];
  activitiesTitle: string;
  /** 활동 카드에는 제목만, 기간과 설명은 drawer 에 보입니다. */
  activities: ActivityItem[];
  openLabel: string;
  closeLabel: string;
  caseLabels: { problem: string; work: string };
};

/* ================================================================== *
 * 3. 프로젝트
 * ================================================================== */

export type Metric = {
  value: string;
  label: string;
  /**
   * 숫자의 출처와 조건. " · "로 나눠 적고, 도메인만 적은 조각(`chuulens.kr`)은 링크가 됩니다.
   * 출처는 지식그래프 결과 노트의 등급만 쓰되, git 등급은 화면에 `GitHub`로 적습니다.
   * 진술 등급은 쓰지 않습니다. 예외는 인앱결제 매출 비중 14% 하나입니다 (본인 결정 2026-12-13).
   */
  basis: string;
};

export type Project = {
  id: string;
  /** `public/illustrations/<name>.svg` */
  illustration: "layers" | "smartphone" | "terminal";
  /** 이 프로젝트가 보여 주는 나의 역할. 카드 맨 위 한 줄. */
  roleTag: string;
  title: string;
  period: string;
  org: string;
  /** 카드에 보이는 한두 문장. */
  summary: string;
  /** 카드에 하나만 보이는 대표 숫자. */
  headline: Metric;
  stack: string[];
  /** Drawer 본문. */
  /** 아래 네 칸은 모두 목록으로 나열됩니다. 한 항목에 한 가지 사실만 씁니다. */
  myRole: string[];
  problem: string[];
  decision: string[];
  work: string[];
  results: Metric[];
  note?: string;
  /**
   * "판단" 아래에 차례로 붙는 그림. `id`가 파일 이름입니다.
   * 원본은 `diagrams/<id>.excalidraw`, 화면용은 `public/diagrams/<id>.svg`.
   */
  diagrams?: { id: string; alt: string; caption: string }[];
};

export type ProjectsCopy = {
  navLabel: string;
  title: string;
  lede: string;
  openLabel: string;
  closeLabel: string;
  headings: {
    myRole: string;
    problem: string;
    decision: string;
    work: string;
    results: string;
    stack: string;
  };
  items: Project[];
};
