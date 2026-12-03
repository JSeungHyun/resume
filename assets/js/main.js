// 화면 렌더링. 내용은 assets/js/data.js만 고치면 된다.
// 원칙: 화면에 보이는 이력서 문구는 전부 data.js에서 온다. 여기서는 PDF에 있던 제목·라벨만 쓴다.
(function () {
  const R = window.RESUME;

  // ---------- 간트 차트 범위 ----------
  const T0 = 2023.5, T1 = 2027.0;
  const now = new Date();
  const NOW = Math.min(T1, now.getFullYear() + now.getMonth() / 12);
  const pct = t => ((t - T0) / (T1 - T0) * 100).toFixed(2) + "%";
  const COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)", "var(--c7)"];

  const projects = [...R.featured.map(p => ({ ...p, featured: true })), ...R.others];
  projects.forEach((p, i) => { p.idx = i; p.col = COLORS[i % COLORS.length]; });
  const tags = a => `<div class="tags">${a.map(x => `<span>${h(x)}</span>`).join("")}</div>`;
  const bar = (s, e, c) => `<div class="bar ${e ? "" : "open"}" style="left:${pct(s)};width:calc(${pct(e || NOW)} - ${pct(s)});background:${c}"></div>`;

  // PDF의 섹션 제목 그대로
  const SECTIONS = [
    ["competencies", "Core Competencies"],
    ["stack", "Tech Stack"],
    ["experience", "Work Experience"],
    ["side", "Side Projects"],
    ["education", "Education & Certifications"]
  ];
  const label = id => `<div class="sec-label">${SECTIONS.find(s => s[0] === id)[1]}</div>`;

  // ---------- 성과 카드 (펼침/접기) ----------
  const itemCard = it => `
    <details class="case" open>
      <summary><span class="t">${h(it.title)}</span></summary>
      <div class="body">
        <ul>${it.details.map(d => `<li>${codeify(d)}</li>`).join("")}
          ${it.link ? `<li>${it.link.label}: <a href="${it.link.href}">${h(decodeURI(it.link.href))}</a></li>` : ""}</ul>
      </div>
    </details>`;

  const projBlock = p => `
    <article class="proj" id="p${p.idx}" style="--col:${p.col}">
      <header>
        <div class="when">${p.period}</div>
        <h3>${p.name}</h3>
        ${p.summary ? `<div class="sum">${p.summary}</div>` : ""}
        ${p.link ? `<div class="sum"><a href="${p.link.href}">${p.link.label}</a></div>` : ""}
        ${p.role ? `<div class="kv"><b>역할</b>${p.role}</div>` : ""}
        <div class="kv"><b>Stack</b>${tags(p.stack)}</div>
      </header>
      ${p.items
        ? `<div class="cases">${p.items.map(itemCard).join("")}</div>`
        : `<ul class="plain">${p.details.map(d => `<li>${codeify(d)}</li>`).join("")}</ul>`}
    </article>`;

  document.getElementById("app").innerHTML = `
<aside>
  <div>
    <h1>${R.name}</h1>
    <div class="role">${R.role}</div>
    <p class="headline">${R.headline}</p>
    <nav class="toc">${SECTIONS.map(([id, t]) => `<a href="#${id}" data-id="${id}">${t}</a>`).join("")}</nav>
  </div>
  <div class="contacts">
    ${R.contacts.map(c => `<a href="${c.href}" data-print="${h(c.value)}">${c.label} ↗</a>`).join("")}
    <button class="btn" type="button" onclick="window.print()">PDF 저장</button>
  </div>
</aside>

<main>
  <div class="intro">${R.intro.map(p => `<p>${p}</p>`).join("")}</div>

  <section id="competencies">${label("competencies")}
    ${R.competencies.map(c => `<div class="comp"><h4>${c.title}</h4><p>${codeify(c.desc)}</p></div>`).join("")}
  </section>

  <section id="stack">${label("stack")}
    ${R.stack.map(s => `<div class="stackrow"><b>${s.cat}</b>${tags(s.items)}</div>`).join("")}
  </section>

  <section id="experience">${label("experience")}
    <div class="company">
      <h3>${R.company.name}</h3>
      <div class="when">${R.company.title} | ${R.company.period}</div>
      <p>${R.company.desc}</p>
    </div>
    <div class="gantt" aria-hidden="true"><div class="g-inner">
      <div class="g-axis"><div></div><div class="g-years">${[2024, 2025, 2026].map(y => `<span style="left:${pct(y)}">${y}</span>`).join("")}</div></div>
      ${projects.map(p => `
      <div class="g-row" data-i="${p.idx}" title="${h(p.name)} · ${p.period}">
        <div class="n">${p.featured ? "<b>★</b> " : ""}${p.name}</div>
        <div class="g-track">${[2024, 2025, 2026].map(y => `<div class="yl" style="left:${pct(y)}"></div>`).join("")}${bar(p.start, p.end, p.col)}${p.start2 ? bar(p.start2, null, p.col) : ""}</div>
      </div>`).join("")}
      <div class="now" style="left:calc(var(--gl) + (100% - var(--gl)) * ${((NOW - T0) / (T1 - T0)).toFixed(4)})"></div>
    </div></div>

    <h3 class="sub">★ 대표 프로젝트</h3>
    <div class="tl">${projects.filter(p => p.featured).map(projBlock).join("")}</div>
    <h3 class="sub">그 외 수행 프로젝트</h3>
    <div class="tl">${projects.filter(p => !p.featured).map(projBlock).join("")}</div>
  </section>

  <section id="side">${label("side")}
    ${R.side.map(s => `
    <div class="card">
      <h3>${s.name} — ${s.tagline}</h3>
      <div class="kv"><b>GitHub</b><a href="${s.href}">${s.href}</a></div>
      <div class="kv"><b>Stack</b>${tags(s.stack)}</div>
      <ul>${s.details.map(d => `<li>${codeify(d)}</li>`).join("")}</ul>
    </div>`).join("")}
  </section>

  <section id="education">${label("education")}
    ${R.education.map(e => `<div class="edu"><b>${e.name}</b> ${e.text}</div>`).join("")}
  </section>
</main>`;

  // ---------- 간트 막대 → 프로젝트로 이동 ----------
  document.querySelectorAll(".g-row").forEach(row => row.addEventListener("click", () => {
    const el = document.getElementById("p" + row.dataset.i);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1400);
  }));

  // ---------- 스크롤 위치에 따라 사이드바 메뉴 강조 ----------
  const links = document.querySelectorAll("nav.toc a");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.dataset.id === e.target.id));
  }), { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll("main section").forEach(s => io.observe(s));

  // ---------- 인쇄할 때는 접힌 카드 전부 펼치기 ----------
  let closed = [];
  window.addEventListener("beforeprint", () => {
    closed = [...document.querySelectorAll("details.case:not([open])")];
    closed.forEach(d => d.open = true);
  });
  window.addEventListener("afterprint", () => closed.forEach(d => d.open = false));
})();
