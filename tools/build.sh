#!/usr/bin/env bash
# og-image.png · apple-touch-icon.png 을 다시 만들고, resume.pdf(이력서) · portfolio.pdf(프로젝트 상세 4건)를 로컬에 뽑는다. (크롬/엣지 헤드리스 사용, 인터넷 필요 — 웹폰트)
# 두 PDF 는 .gitignore 대상이라 저장소·사이트에는 올라가지 않는다.
# 사용: bash tools/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-}"
for c in \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "$(command -v google-chrome 2>/dev/null || true)" \
  "$(command -v chromium 2>/dev/null || true)"; do
  if [ -z "$CHROME" ] && [ -n "$c" ] && [ -x "$c" ]; then CHROME="$c"; fi
done
[ -n "$CHROME" ] || { echo "Chrome을 찾지 못했습니다. CHROME=<실행 파일 경로> bash tools/build.sh 로 지정하세요."; exit 1; }

ROOT="$(pwd -W 2>/dev/null || pwd)"   # Git Bash에서는 C:/... 형식
URL="file:///${ROOT#/}"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=9000 "$@" >/dev/null 2>&1; }

shot --no-pdf-header-footer --print-to-pdf="$ROOT/resume.pdf" "$URL/index.html?pdf=1"
shot --no-pdf-header-footer --print-to-pdf="$ROOT/portfolio.pdf" "$URL/project.html?p=all&pdf=1"
shot --window-size=1200,630 --screenshot="$ROOT/og-image.png" "$URL/tools/og-template.html"
shot --window-size=180,180 --screenshot="$ROOT/apple-touch-icon.png" "$URL/tools/apple-touch-icon.html"

ls -l resume.pdf portfolio.pdf og-image.png apple-touch-icon.png
