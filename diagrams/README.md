# 프로젝트 다이어그램

주요 프로젝트 drawer의 "판단" 아래에 붙는 그림이에요.

- `<id>.json`: 손으로 쓰는 원본(Excalidraw element skeleton). 좌표와 문구를 여기서 고쳐요.
- `<id>.excalidraw`: 위 원본을 변환한 파일. https://excalidraw.com 에서 열어 그대로 편집할 수 있어요.
- `public/diagrams/<id>.svg`: 화면에 쓰는 SVG. 글꼴은 Pretendard로 바꾸고 배경은 투명하게 내보냈어요.

선은 한 줄로 그려요. 도형과 화살표의 `roughness`를 0(excalidraw.com에서는 Sloppiness → Architect)으로 둬요.
기본값 1은 손그림처럼 선을 두 번 겹쳐 그려요.

색은 포트폴리오 토큰(`src/styles/og-tokens.css`)에서 골라요. 회색과 포인트 블루만 쓰고, 빨강은 "차단"에만 써요.

| 쓰임 | 채움 | 테두리(1px) | 글자 |
| --- | --- | --- | --- |
| 기본 상자 | `#f2f4f6` | `#d1d6db` | `#333d4b` |
| 강조 상자 | `#e8f0fe` | `#acc9ff` | `#1b64da` |
| 핵심 상자(그림마다 많아야 하나) | `#1b64da` | `#1b64da` | `#ffffff` |
| 차단 | `#ffeeee` | `#ffb8bd` | `#e42939` |
| 화살표(2px) | - | 기본 `#6b7684`, 강조 `#1b64da`, 차단 `#e42939` | - |
| 설명 문구 | - | - | `#6b7684` |

프레임워크 로고는 `diagrams/logos/`에 있어요(Simple Icons, 브랜드 색). 그림에는 image element로 넣고, 색 규칙의 예외로 둬요.

화살표는 곧은 선이나 직각으로 꺾은 선으로만 그려요. 비스듬한 선은 쓰지 않아요.
이어지는 두 상자를 같은 높이에 두면 꺾을 일이 줄어요.

화살표에 붙는 말은 화살표 label로 넣지 않고 선 옆에 따로 적어요. label은 선 위에 놓여서 글자와 선이 붙어 보여요.

`<id>`는 `src/lib/content.ts`에서 프로젝트의 `diagrams`에 적은 `id`예요. 그림 설명(alt)과 캡션도 거기에 있어요.
한 프로젝트에 그림을 여러 장 넣을 수 있고, 적은 순서대로 붙어요. 여러 장이면 폭(viewBox 너비)을 맞춰서 글자 크기가 같게 보이도록 해요.

excalidraw.com에서 고쳤다면 SVG로 내보내 `public/diagrams/<id>.svg`를 바꾸고, `<text>`의
`font-family`를 `Pretendard, sans-serif`로 맞춰 주세요. 다크 모드에서는 CSS가 그림을 반전해요.
