# Seunghwan Lee · Product Engineer Portfolio

Flutter로 시작해 React 웹, 네이티브 연동, 배포와 운영으로 작업 범위를 넓혀
왔습니다. 이 경험을 정리한 개인 포트폴리오이며
[vinext](https://github.com/cloudflare/vinext)와 OpenAI Sites에서 실행합니다.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This project does not use `wrangler.jsonc`.

## Project Structure

- `app/`: 페이지와 전역 스타일. 지금은 홈(`/`) 한 화면뿐입니다
- `components/career-timeline.tsx`: "Flutter에서 웹으로" 스크롤 타임라인
- `components/keyword-graph.tsx`: 휘저으면 흩어지는 키워드 그래프 (물리·마우스·이름표)
- `components/planet-scene.ts`: three.js 장면 — 행성, 고리·위성, 별, 링크를 따라 흐르는 은하수 먼지
- `components/planet.ts`: 키워드별로 고정된 행성 무늬·색·장식 생성
- `components/starfield.tsx`: 사이트 전체의 별 배경
- `lib/keyword-graph.ts`: Obsidian 지식그래프에서 생성한 키워드·연결 (직접 편집 금지)
- `lib/content.ts`: **화면에 보이는 모든 문구** — 여기만 고치면 된다
- `lib/schema.dto.ts`: `content.ts`의 타입 정의
- `public/`: Pretendard, Open Graph 이미지
- `.openai/hosting.json`: Sites 프로젝트 연결 설정

## Content

문구는 `lib/content.ts` **한 곳**에만 있습니다.

| 무엇을 고치고 싶을 때 | 볼 export |
| --- | --- |
| 메타데이터 | `site` |
| 키워드 그래프 제목·범례 | `hero` |
| 타임라인 | `timeline` |

`app/`이나 `components/`에는 한글 문자열을 두지 않는 것이 규칙입니다.

## Keyword Graph

키워드는 볼트 `지식그래프/`의 원칙·영역·회사·서비스·기술 노트이고, 같은 경험(경험 노트와 그 흐름 노트)에
함께 나온 두 키워드를 잇습니다. 볼트를 고친 뒤 다시 생성하세요.

```bash
node scripts/build-keyword-graph.mjs   # → lib/keyword-graph.ts
```

## Styling

Tailwind CSS v4를 사용합니다. 스타일은 JSX의 `className`에 직접 씁니다.
`app/globals.css`에는 색·타이포 토큰과 `.site-shell`, `.card`, `.tone-block`
같은 표면 클래스만 둡니다.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm run build:pages`: build the static export for GitHub Pages
- `npm run lint`: check TypeScript and React source

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
