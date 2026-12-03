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
├─ tools/
│  ├─ build.sh             # og-image.png · apple-touch-icon.png 다시 만들기 + PDF 로컬 추출
│  ├─ og-template.html     # og-image 원본
│  └─ apple-touch-icon.html
└─ .nojekyll               # Jekyll 빌드 끄기
```

빌드 단계는 없습니다. `main` 브랜치에 푸시하면 GitHub Pages가 그대로 배포합니다.

## 내용 수정

`assets/js/data.js`만 고치고 커밋·푸시하면 됩니다.

- **문구는 이력서 원문 그대로** 넣습니다. 화면용으로 새 문장을 만들지 않습니다.
- 대표 프로젝트의 성과 하나 = `featured[].items[]` 한 항목 → 화면에서 번호가 붙은 성과 1개
- 그 외 프로젝트 = `others[]`, 개인 프로젝트 = `side[]`
- 전화번호는 공개 페이지에 넣지 않습니다.

## 로컬 미리보기

`index.html`을 브라우저로 바로 열면 됩니다.

## PDF

PDF는 사이트와 저장소에 올리지 않습니다. 필요할 때만 로컬에서 만듭니다.

```bash
bash tools/build.sh    # resume.pdf 생성 (.gitignore 대상, Chrome 또는 Edge 필요)
```

여백·글자 크기·쪽 나눔은 `assets/css/style.css`의 `@media print` 블록에서 조정합니다.
