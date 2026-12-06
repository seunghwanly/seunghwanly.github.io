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
  icon: "github" | "mail";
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
  summary: string;
  highlights: string[];
};

export type ActivityItem = {
  period: string;
  title: string;
  summary: string;
  href?: string;
};

export type CareerCopy = {
  navLabel: string;
  title: string;
  lede: string;
  items: CareerItem[];
  activitiesTitle: string;
  activities: ActivityItem[];
};

/* ================================================================== *
 * 3. 프로젝트
 * ================================================================== */

export type Metric = {
  value: string;
  label: string;
  /** 숫자의 출처와 조건. 지식그래프 결과 노트의 등급(git·datadog·당시 측정)만 씁니다. */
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
  myRole: string;
  problem: string;
  decision: string;
  work: string[];
  results: Metric[];
  note?: string;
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
