# archive

포트폴리오 3종의 원본 자료 보관용 폴더입니다. 사이트 빌드(Next.js)에는 쓰이지 않습니다.

| 폴더 | 내용 |
| --- | --- |
| `html-original/` | 디자인 캔버스 형식 원본 HTML 3개 (공영쇼핑, K.VILLAGE, 스타벅스) |
| `source/<프로젝트>/` | 위 HTML 안에서 꺼낸 편집 원본: `Main.dc.html`(문구·스타일), `canvas.json`, `images/`(블러 처리된 화면 이미지) |
| `screenshots-raw/` | 캡처 원본 PNG (K.Village 15장, 스타벅스 주문취소 20장, 스타벅스 추가 5장). **개인정보가 있어 Git에서 제외(.gitignore)** |

세 프로젝트는 이미지가 아닌 HTML 페이지로 다시 만들어 `public/`에 있습니다: `starbucks/`, `gongyoung/`, `kvillage/` (배포 주소 `/starbucks/` 등). 폰 프레임과 폰트는 `public/shared/`를 함께 씁니다.
