# resume

정승현 | 백엔드 개발자 — 웹 이력서

**https://jseunghyun.github.io/resume/**

## 구조

```
resume/
├─ index.html              # 메인 (이력서)
├─ project.html            # 프로젝트 상세 (?p=rms|geo|harness|pdem, ?p=all 은 전부)
├─ assets/
│  ├─ css/style.css        # 화면 스타일 + 인쇄(PDF) 스타일
│  └─ js/
│     ├─ data.js           # 이력서 내용 (메인 화면)
│     ├─ main.js           # data.js를 읽어 메인 화면을 그림
│     ├─ projects.js       # 프로젝트 상세 내용
│     ├─ project.js        # projects.js를 읽어 상세 화면을 그림
│     └─ ui.js             # 전후 막대, 라이트·다크 전환
├─ favicon.svg
├─ apple-touch-icon.png
├─ og-image.png            # 링크 공유 미리보기 (1200x630)
├─ tools/
│  ├─ build.sh             # og-image.png · apple-touch-icon.png 다시 만들기 + PDF 로컬 추출
│  ├─ merge.py             # 두 PDF를 한 파일로 합치기 (책갈피 + 파일 안 이동 링크)
│  ├─ og-template.html     # og-image 원본
│  └─ apple-touch-icon.html
└─ .nojekyll               # Jekyll 빌드 끄기
```

빌드 단계는 없습니다. `main` 브랜치에 푸시하면 GitHub Pages가 그대로 배포합니다.

## 내용 수정

이력서는 `assets/js/data.js`, 프로젝트 상세는 `assets/js/projects.js`를 고치고 커밋·푸시하면 됩니다.

- **문구는 이력서 원문 그대로** 넣습니다. 화면용으로 새 문장을 만들지 않습니다.
- 대표 프로젝트의 성과 하나 = `featured[].items[]` 한 항목 → 화면에서 번호가 붙은 성과 1개
- 그 외 프로젝트 = `others[]`, 개인 프로젝트 = `side[]`
- 전화번호는 공개 페이지에 넣지 않습니다.
- 상세 페이지에는 커밋 해시, 테이블·컬럼 이름, 고객 내부 통계를 넣지 않습니다.
- 화면에서는 대표 프로젝트 불릿이 접혀 있고, 인쇄(PDF)에서는 전부 펼쳐집니다.

## 로컬 미리보기

`index.html`을 브라우저로 바로 열면 됩니다.

## PDF

PDF는 사이트와 저장소에 올리지 않습니다. 필요할 때만 로컬에서 만듭니다.

```bash
bash tools/build.sh    # resume.pdf(이력서) + portfolio.pdf(프로젝트 상세) 생성 (.gitignore 대상, Chrome 또는 Edge 필요)
py -3 tools/merge.py   # 두 PDF를 merged.pdf 한 파일로 합침 (pypdf 필요: py -3 -m pip install pypdf)
```

여백·글자 크기·쪽 나눔은 `assets/css/style.css`의 `@media print` 블록에서 조정합니다.
