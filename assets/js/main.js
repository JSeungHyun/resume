// 화면 렌더링. 내용은 assets/js/data.js만 고치면 된다.
// 원칙: 화면에 보이는 이력서 문구는 전부 data.js에서 온다. 여기서는 PDF 이력서에 있던 제목·라벨만 쓴다.
(function () {
  const R = window.RESUME;

  const tags = a => `<ul class="tags">${a.map(x => `<li>${h(x)}</li>`).join("")}</ul>`;
  const bullets = a => `<ul class="bullets">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const link = u => `<a href="${u}">${h(u)}</a>`;

  // 회사 프로젝트: items가 있으면 번호 붙은 성과 목록, 없으면 일반 목록
  const project = p => `
  <article class="proj">
    <header>
      <h4>${p.name}${p.summary ? `<span class="sub">${p.summary}</span>` : ""}</h4>
      <div class="meta">
        <span class="period">${p.period}</span>
        ${p.link ? `<span>${link(p.link)}</span>` : ""}
        ${p.role ? `<span><b>역할</b>${p.role}</span>` : ""}
      </div>
      ${tags(p.stack)}
    </header>
    ${p.items
      ? `<ol class="ach">${p.items.map(it => `
      <li>
        <h5>${h(it.title)}</h5>
        ${bullets([...it.details.map(codeify), ...(it.link ? [`${it.link.label}: ${link(it.link.href)}`] : [])])}
      </li>`).join("")}</ol>`
      : `<div class="body">${bullets(p.details.map(codeify))}</div>`}
  </article>`;

  const sideProject = s => `
  <article class="proj">
    <header>
      <h4>${s.name}<span class="sub">— ${s.tagline}</span></h4>
      <div class="meta"><span><b>GitHub</b>${link(s.href)}</span></div>
      ${tags(s.stack)}
    </header>
    <div class="body">${bullets(s.details.map(codeify))}</div>
  </article>`;

  document.getElementById("app").innerHTML = `
  <header class="top">
    <div>
      <h1>${R.name} <span>${R.role}</span></h1>
      <ul class="contact">${R.contacts.map(c => `<li><b>${c.label}</b><a href="${c.href}">${h(c.value)}</a></li>`).join("")}</ul>
    </div>
    <a class="pdf-btn" href="resume.pdf" download="정승현_백엔드개발자.pdf">PDF 다운로드</a>
  </header>

  <div class="lead">
    <p class="headline">${R.headline}</p>
    ${R.intro.map(p => `<p>${p}</p>`).join("")}
  </div>

  <section>
    <h2>Core Competencies</h2>
    <dl class="kv">${R.competencies.map(c => `<div><dt>${c.title}</dt><dd>${codeify(c.desc)}</dd></div>`).join("")}</dl>
  </section>

  <section>
    <h2>Tech Stack</h2>
    <dl class="kv">${R.stack.map(s => `<div><dt>${s.cat}</dt><dd>${s.items.map(h).join(" · ")}</dd></div>`).join("")}</dl>
  </section>

  <section>
    <h2>Work Experience</h2>
    <div class="company">
      <h3>${R.company.name}<span class="sub">${R.company.title}</span></h3>
      <div class="meta"><span class="period">${R.company.period}</span></div>
      <p>${R.company.desc}</p>
    </div>
    <h3 class="group">★ 대표 프로젝트</h3>
    ${R.featured.map(project).join("")}
    <h3 class="group">그 외 수행 프로젝트</h3>
    ${R.others.map(project).join("")}
  </section>

  <section>
    <h2>Side Projects</h2>
    ${R.side.map(sideProject).join("")}
  </section>

  <section>
    <h2>Education &amp; Certifications</h2>
    <ul class="edu">${R.education.map(e => `<li><b>${e.name}</b> ${e.text}</li>`).join("")}</ul>
  </section>`;
})();
