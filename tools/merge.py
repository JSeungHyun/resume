# resume.pdf + portfolio.pdf 를 한 파일로 합친다. (pypdf 필요: py -3 -m pip install pypdf)
# - 책갈피: 이력서 / 프로젝트 상세 > 프로젝트별
# - 이력서의 "상세: ..." 링크와 상세 첫 쪽의 "← 정승현" 링크는 브라우저 대신 같은 파일 안의 쪽으로 이동한다.
# 사용: py -3 tools/merge.py [출력 파일]   (기본: merged.pdf)
import re
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, NameObject

ROOT = Path(__file__).resolve().parent.parent
out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "merged.pdf"

# 프로젝트 순서와 이름은 projects.js 에서 읽는다.
js = (ROOT / "assets/js/projects.js").read_text(encoding="utf-8")
order = re.findall(r'"(\w+)"', re.search(r"PROJECT_ORDER\s*=\s*\[(.*?)\]", js).group(1))
names = {i: re.search(r'^\s*%s:\s*\{\s*name:\s*"([^"]+)"' % i, js, re.M).group(1) for i in order}

resume = PdfReader(ROOT / "resume.pdf")
portfolio = PdfReader(ROOT / "portfolio.pdf")
n = len(resume.pages)

# 각 프로젝트의 첫 쪽: 개요 표의 "기간" 줄이 있는 쪽
starts = [i for i, p in enumerate(portfolio.pages) if re.search(r"^\s*기간", p.extract_text() or "", re.M)]
if len(starts) != len(order):
    sys.exit("프로젝트 첫 쪽을 찾지 못했습니다: %s (기대 %d개)" % (starts, len(order)))
page_of = {i: n + s for i, s in zip(order, starts)}

w = PdfWriter()
w.append(resume, import_outline=False)
w.append(portfolio, import_outline=False)


def goto(page_index):
    return DictionaryObject({
        NameObject("/S"): NameObject("/GoTo"),
        NameObject("/D"): ArrayObject([w.pages[page_index].indirect_reference, NameObject("/Fit")]),
    })


jumped = 0
for idx, page in enumerate(w.pages):
    for ref in page.get("/Annots") or []:
        a = ref.get_object()
        act = a.get("/A")
        uri = str(act.get("/URI", "")) if act else ""
        m = re.search(r"project\.html\?p=(\w+)", uri)
        if m and m.group(1) in page_of:
            a[NameObject("/A")] = goto(page_of[m.group(1)])
            jumped += 1
        elif idx >= n and re.fullmatch(r"https://[\w.-]+/resume/", uri):
            a[NameObject("/A")] = goto(0)
            jumped += 1

w.add_outline_item(title="이력서", page_number=0)
parent = w.add_outline_item(title="프로젝트 상세", page_number=n)
for i in order:
    w.add_outline_item(title=names[i], page_number=page_of[i], parent=parent)
w.page_mode = "/UseOutlines"
w.add_metadata({"/Title": "정승현 | 백엔드 개발자"})
w.write(out)
print("%s: %d쪽, 내부 이동 링크 %d개, 프로젝트 시작 쪽 %s" % (out.name, len(w.pages), jumped, {k: v + 1 for k, v in page_of.items()}))
