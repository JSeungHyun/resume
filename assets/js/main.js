// 화면 렌더링. 내용은 assets/js/data.js만 고치면 된다.
(function () {
  const R = window.RESUME;
  const stackLine = a => a.map(s => `<b>${h(s)}</b>`).join(" / ");
  const shortName = n => n.replace("아모레퍼시픽 ", "");
  const cases = R.featured.flatMap(p => p.items.map(it => ({ ...it, proj: p })));

  // 실행계획 Before/After — 쿼리는 구조를 보여주는 예시, 수치는 실측값
  const terminal = `
<div class="term" aria-label="실행계획 Before / After 예시">
  <div class="bar"><i></i><i></i><i></i><span>sqlplus — 내부통제시스템 / 현황 페이지 (약 100만 건)</span></div>
<pre><span class="c">-- BEFORE : 인덱스 컬럼을 함수로 가공 → Full Scan</span>
<span class="k">SELECT</span> ... <span class="k">WHERE</span> <span class="bad">f(idx_col)</span> = :val
<span class="c">| Id | Operation            | Logical Reads |  Elapsed |</span>
<span class="c">|  0 |</span> SELECT STATEMENT     <span class="c">|               |          |</span>
<span class="c">|  1 |</span>  <span class="bad">TABLE ACCESS FULL</span>   <span class="c">|</span>   <span class="bad">1,500,000</span>   <span class="c">|</span>  <span class="bad">12.50 s</span> <span class="c">|</span>

<span class="c">-- AFTER : 조건식 우변 가공 + /*+ MATERIALIZE */</span>
<span class="k">SELECT</span> ... <span class="k">WHERE</span> <span class="ok">idx_col</span> = <span class="ok">f⁻¹(:val)</span>
<span class="c">| Id | Operation            | Logical Reads |  Elapsed |</span>
<span class="c">|  0 |</span> SELECT STATEMENT     <span class="c">|               |          |</span>
<span class="c">|  1 |</span>  <span class="ok">INDEX RANGE SCAN</span>    <span class="c">|</span>       <span class="ok">1,500</span>   <span class="c">|</span>   <span class="ok">0.04 s</span> <span class="c">|</span>  <span class="w">≈ 300×</span></pre>
</div>
<div class="note">* 쿼리는 구조를 보여주는 예시이고, 수치는 실측값입니다.</div>`;

  const app = document.getElementById("app");
  app.innerHTML = `
<header>
  <span class="eyebrow">${R.role} · 3년차 · Java / Spring / Oracle</span>
  <h1>${R.name}<span class="cursor"></span></h1>
  <p class="headline">${R.headline.replace("실행계획으로 성능을 바꾸는", "<em>실행계획으로 성능을 바꾸는</em>")}</p>
  <p class="intro">${R.intro.join(" ")}</p>
  <div class="links">
    ${R.contacts.map(c => `<a href="${c.href}" data-print="${h(c.value)}">${c.label}</a>`).join("")}
    <button class="btn primary no-print" type="button" onclick="window.print()">PDF 저장</button>
  </div>
</header>

${terminal}

<h2>SELECT * FROM case_studies;</h2>
<p class="h2sub">문제 → 한 일 → 결과 순서로 정리했습니다. ${R.company.name} ${R.company.title} · ${R.company.period}<br>${R.company.desc}</p>
<nav class="toc">${cases.map((c, i) => `<a href="#case-${i + 1}">${h(c.title.split(" — ")[0].replace(/\s*\(.*\)$/, ""))}<span>${shortName(c.proj.name)}</span></a>`).join("")}</nav>
${cases.map((c, i) => `
<article class="case" id="case-${i + 1}">
  <div class="hd"><h3>${h(c.title)}</h3><span class="ctx">★ ${c.proj.name} · ${c.proj.period}</span></div>
  <div class="par">
    <div class="P"><div class="t">PROBLEM</div><p>${h(c.problem)}</p></div>
    <div class="A"><div class="t">ACTION</div>${c.details.map(d => `<p>${codeify(d)}</p>`).join("")}</div>
    <div class="Rz"><div class="t">RESULT</div><div class="big">${h(c.result)}</div>${c.link ? `<a href="${c.link.href}">실측 정리 글 ↗</a>` : ""}</div>
  </div>
  <div class="stack">${h(c.proj.role)} · ${stackLine(c.proj.stack)}</div>
</article>`).join("")}

<h2>EXPLAIN PLAN FOR other_projects;</h2>
<p class="h2sub">그 외 수행 프로젝트</p>
${R.others.map(p => `
<div class="node">
  <h3>${p.name}</h3>
  <div class="meta">${p.period} · ${p.summary}${p.link ? ` · <a href="${p.link.href}">${p.link.label}</a>` : ""}</div>
  <div class="stack">${stackLine(p.stack)}</div>
  <ul>${p.details.map(d => `<li>${codeify(d)}</li>`).join("")}</ul>
</div>`).join("")}

<h2>SELECT * FROM side_projects;</h2>
<p class="h2sub">직접 만들어 실무에 쓰는 도구와 개인 프로젝트</p>
${R.side.map(s => `
<div class="node side">
  <h3><a href="${s.href}">${s.name} ↗</a> — ${s.tagline}</h3>
  <div class="meta">${s.href.replace("https://", "")}</div>
  <div class="stack">${stackLine(s.stack)}</div>
  <ul>${s.details.map(d => `<li>${h(d)}</li>`).join("")}</ul>
</div>`).join("")}

<h2>SELECT * FROM competencies;</h2>
<table class="plan"><thead><tr><th>#</th><th>competency</th><th>evidence</th></tr></thead><tbody>
${R.competencies.map((c, i) => `<tr><td class="n">${i + 1}</td><td class="nowrap">${c.title}</td><td>${codeify(c.desc)}</td></tr>`).join("")}
</tbody></table>

<h2>SELECT * FROM tech_stack;</h2>
<table class="plan"><thead><tr><th>#</th><th>category</th><th>items</th></tr></thead><tbody>
${R.stack.map((s, i) => `<tr><td class="n">${i + 1}</td><td class="nowrap">${s.cat}</td><td>${s.items.map(h).join(" · ")}</td></tr>`).join("")}
</tbody></table>

<h2>SELECT * FROM education UNION ALL SELECT * FROM certs;</h2>
<table class="plan"><thead><tr><th>#</th><th>name</th><th>detail</th><th>period</th></tr></thead><tbody>
${[...R.education.map(e => [e.name, e.detail, e.period]), ...R.certs.map(c => [c.name, c.org, c.period])]
  .map((r, i) => `<tr><td class="n">${i + 1}</td><td class="nowrap">${r[0]}</td><td>${r[1]}</td><td class="nowrap">${r[2]}</td></tr>`).join("")}
</tbody></table>
<div class="rows">${R.education.length + R.certs.length} rows selected.</div>

<footer><span>© ${new Date().getFullYear()} ${R.name}</span><span>Last updated 2026.12 · <a href="https://github.com/JSeungHyun/resume">source</a></span></footer>`;

  // 목차 클릭 시 해당 카드 잠깐 강조
  document.querySelectorAll(".toc a").forEach(a => a.addEventListener("click", () => {
    const el = document.querySelector(a.getAttribute("href"));
    if (!el) return;
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1400);
  }));
})();
