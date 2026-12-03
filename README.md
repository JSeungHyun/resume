# resume

정승현 | 백엔드 개발자 — 웹 이력서

**https://jseunghyun.github.io/resume/**

## 구조

```
resume/
├─ index.html              # 페이지 뼈대 + 메타/OG 태그
├─ assets/
│  ├─ css/style.css        # 화면 스타일 + 인쇄(PDF) 스타일
│  └─ js/
│     ├─ data.js           # 이력서 내용 (여기만 고치면 됨)
│     └─ main.js           # data.js를 읽어 화면을 그림
├─ favicon.svg
├─ apple-touch-icon.png
├─ og-image.png            # 링크 공유 미리보기 (1200x630)
├─ tools/                  # og-image·아이콘 원본 HTML
└─ .nojekyll               # Jekyll 빌드 끄기
```

빌드 단계는 없습니다. `main` 브랜치에 푸시하면 GitHub Pages가 그대로 배포합니다.

## 내용 수정

`assets/js/data.js`만 고치면 됩니다.

- **문구는 PDF 이력서 원문 그대로** 넣습니다. 화면용으로 새 문장을 만들지 않습니다.
- 대표 프로젝트의 성과 하나 = `featured[].items[]` 한 항목 → 화면에서 펼침 카드 1장
- 그 외 프로젝트 = `others[]`, 개인 프로젝트 = `side[]`
- `start`/`end`는 간트 차트 막대 위치용 숫자입니다 (연도 + 월/12).
- 전화번호는 공개 페이지에 넣지 않습니다.

## 로컬 미리보기

`index.html`을 브라우저로 바로 열면 됩니다.

## PDF 만들기

페이지의 **PDF 저장** 버튼(또는 Ctrl+P) → 대상: **PDF로 저장**.
인쇄용 스타일이 적용돼 흰 배경 문서로 나옵니다. 머리글/바닥글 옵션은 끄는 것을 권장합니다.

## og-image 다시 만들기

`tools/og-template.html`을 고친 뒤:

```bash
chrome --headless=new --hide-scrollbars --window-size=1200,630 \
  --virtual-time-budget=8000 --screenshot=og-image.png tools/og-template.html
```
