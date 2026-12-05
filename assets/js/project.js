// 프로젝트 상세 페이지 렌더링. 내용은 assets/js/projects.js.
// project.html?p=rms 처럼 연다. p=all 이면 전부 이어서 그린다(포트폴리오 PDF용).
(function () {
  const P = window.PROJECTS, ORDER = window.PROJECT_ORDER;
  const id = new URLSearchParams(location.search).get("p") || "";
  // PDF로 뽑을 때(?pdf=1)는 다른 PC에서도 열리도록 링크를 공개 주소로 쓴다.
  const BASE = new URLSearchParams(location.search).has("pdf") ? "https://jseunghyun.github.io/resume/" : "";
  const lines = a => a.map(x => `<span class="ln">${h(x)}</span>`).join("");
  const url = v => /^https?:\/\//.test(v) ? `<a href="${v}">${h(v)}</a>` : h(v);

  const page = p => `
  <article class="detail-page">
    <p class="kicker">${h(p.sub)}</p>
    <h1 class="d-title">${h(p.name)}</h1>
    <p class="one-line">${h(p.oneLine)}</p>
    <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${url(v)}</dd></div>`).join("")}</dl>
    ${p.flow ? `<ol class="flow">${p.flow.map(x => `<li>${h(x)}</li>`).join("")}</ol>` : ""}
    ${p.metric ? metricHTML(p.metric) : ""}
    ${p.cases.map((c, n) => `
    <section class="case">
      <h2><span class="no">${String(n + 1).padStart(2, "0")}</span>${h(c.title)}</h2>
      ${c.parts.map(([k, v]) => `<div class="part"><h3>${h(k)}</h3><p>${lines(v)}</p></div>`).join("")}
      ${c.metric ? metricHTML(c.metric) : ""}
      ${c.link ? `<p class="ref">${h(c.link.label)}: <a href="${c.link.href}">${h(c.link.href)}</a></p>` : ""}
    </section>`).join("")}
    ${p.extra ? `<section class="case"><h2>${h(p.extra.title)}</h2><div class="part"><h3></h3><p>${lines(p.extra.lines)}</p></div></section>` : ""}
  </article>`;

  const list = id === "all" ? ORDER : (P[id] ? [id] : []);
  const cur = ORDER.indexOf(id);
  const nav = list.length === 1 ? `
  <nav class="pager">
    ${cur > 0 ? `<a href="${BASE}project.html?p=${ORDER[cur - 1]}">← ${h(P[ORDER[cur - 1]].name)}</a>` : "<span></span>"}
    ${cur < ORDER.length - 1 ? `<a href="${BASE}project.html?p=${ORDER[cur + 1]}">${h(P[ORDER[cur + 1]].name)} →</a>` : "<span></span>"}
  </nav>` : "";

  if (list.length === 1) document.title = `${P[id].name} | 정승현`;
  document.getElementById("app").innerHTML = `
  <header class="top d-top">
    <a class="back" href="${BASE || "./"}">← 정승현 <span>백엔드 개발자</span></a>
    ${themeButtonHTML()}
  </header>
  ${list.length ? list.map(k => page(P[k])).join("") : `<p class="one-line">프로젝트를 찾지 못했습니다.</p>`}
  ${nav}`;
})();
