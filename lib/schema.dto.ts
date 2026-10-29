/**
 * 화면에 들어가는 문구의 형태만 정의합니다.
 * 실제 문구는 `lib/content.ts`, 구조와 스타일은 `components/`에 있습니다.
 *
 * 화면은 하나입니다.
 *   Home    `/`            Flutter에서 웹으로 이어진 타임라인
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
};

/* ================================================================== *
 * Home (`/`)
 * ================================================================== */

/** 지식그래프의 원칙·영역·회사·서비스·기술 폴더입니다. */
export type KeywordGroup = "principle" | "area" | "company" | "service" | "tech";

export type KeywordGraph = {
  /** `weight` 는 이 키워드가 등장한 경험의 수입니다. */
  nodes: Array<{ id: string; group: KeywordGroup; weight: number }>;
  /** `weight` 는 두 키워드가 함께 등장한 경험의 수입니다. */
  links: Array<{ source: string; target: string; weight: number }>;
};

export type HeroCopy = {
  graphTitle: string;
  graphHint: string;
  graphAriaLabel: string;
  groupLabels: Record<KeywordGroup, string>;
};

export type StackKey ="flutter" | "flutterWeb" | "react";

export type TimelineStep = {
  id: string;
  /** "YYYY.MM", or "YYYY" when the month is unknown; also places the step on the axis. */
  date: string;
  title: string;
  summary: string;
  /** Which of the three stacks this step was built on. */
  stack: StackKey[];
  /** A site path, or an outside URL that opens in a new tab. */
  href?: string;
};

export type TimelineCopy = {
  title: string;
  linkLabel: string;
  stackLabels: Record<StackKey, string>;
  steps: TimelineStep[];
};
