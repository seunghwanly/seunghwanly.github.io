# Seunghwan Lee · Product Engineer Portfolio

Flutter로 시작해 React 웹, 네이티브 연동, 배포와 운영으로 작업 범위를 넓혀
왔습니다. 이 경험을 정리한 개인 포트폴리오이며
[Astro](https://astro.build)로 만든 정적 사이트를 GitHub Pages에서 띄웁니다.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run deploy   # dist/ 를 gh-pages 브랜치에 올림 (--dry-run 으로 미리 보기)
```

## Project Structure

- `src/pages/`: `index.astro`(홈 한 화면), `404.astro`
- `src/layouts/Base.astro`: `<head>` 메타데이터·OG·테마 초기화 스크립트
- `src/components/sections/`: 소개 · 경력과 활동 · 프로젝트, 프로젝트 상세 drawer
- `src/components/PageChrome.astro`: 섹션 dot 내비, 스크롤 reveal, 테마 토글
- `src/components/og/`: Orbit Glass 디자인 시스템 컴포넌트 (Button, ChipGroup, Icon, LiquidGlass, GlassSheet, Drawer)
- `src/lib/content.ts`: **화면에 보이는 모든 문구** — 여기만 고치면 된다
- `src/lib/schema.dto.ts`: `content.ts`의 타입 정의
- `src/styles/`: 전역 스타일과 Orbit Glass 토큰·컴포넌트 CSS
- `public/`: 일러스트, 아이콘, Open Graph 이미지, 프로젝트 다이어그램 SVG
- `diagrams/`: 프로젝트 다이어그램 원본(Excalidraw)
- `scripts/deploy-pages.mjs`: `dist/`를 `gh-pages` 브랜치로 배포

React 없이 동작합니다. 인터랙션(테마 토글, 섹션 표시, 유리 표면 그리기, drawer)은
각 `.astro` 컴포넌트의 `<script>`에 바닐라 TS로 있고, 빌드하면 HTML에 인라인됩니다.

## Content

문구는 `src/lib/content.ts` **한 곳**에만 있습니다.

| 무엇을 고치고 싶을 때 | 볼 export |
| --- | --- |
| 메타데이터, 이름, 테마 토글 라벨 | `site` |
| 소개 섹션 | `identity` |
| 경력과 활동 | `career` |
| 프로젝트 카드와 상세 | `projects` |

`src/pages`, `src/layouts`, `src/components`에는 한글 문자열을 두지 않는 것이
규칙이며, `npm run lint`가 검사합니다.

## Styling

Tailwind CSS v4는 preflight(리셋)만 씁니다. 스타일은 `src/styles/`의 클래스로
작성합니다. `og-tokens.css`가 색·간격 토큰, `og-components.css`가 디자인 시스템
컴포넌트, `globals.css`가 페이지 레이아웃입니다.

## Useful Commands

- `npm run dev`: 로컬 개발 서버
- `npm run build`: 정적 빌드 (`dist/`)
- `npm run preview`: 빌드 결과 미리 보기
- `npm run check`: Astro·TypeScript 타입 검사
- `npm run og`: 링크 미리보기 이미지 `public/og.png`를 다시 그림 (이름·직함·`metadata.shareDescription`을 바꾼 뒤, Chrome 필요)
- `npm run lint`: ESLint (한글 문구 규칙 포함)
- `npm run deploy`: GitHub Pages 배포
- `npm run font:emphasis`: 이름·직함용 Black Han Sans 서브셋을 다시 만듦 (`site.name`·`site.role`을 바꾼 뒤)
