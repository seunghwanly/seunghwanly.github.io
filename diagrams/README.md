# 프로젝트 다이어그램

주요 프로젝트 drawer의 "판단" 아래에 붙는 그림이에요.

- `<id>.json`: 손으로 쓰는 원본(Excalidraw element skeleton). 좌표와 문구를 여기서 고쳐요.
- `<id>.excalidraw`: 위 원본을 변환한 파일. https://excalidraw.com 에서 열어 그대로 편집할 수 있어요.
- `public/diagrams/<id>.svg`: 화면에 쓰는 SVG. 글꼴은 Pretendard로 바꾸고 배경은 투명하게 내보냈어요.

`<id>`는 `src/lib/content.ts`의 프로젝트 `id`와 같아요. 그림 설명(alt)과 캡션은 그 프로젝트의 `diagram`에 있어요.

excalidraw.com에서 고쳤다면 SVG로 내보내 `public/diagrams/<id>.svg`를 바꾸고, `<text>`의
`font-family`를 `Pretendard, sans-serif`로 맞춰 주세요. 다크 모드에서는 CSS가 그림을 반전해요.
