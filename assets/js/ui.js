// 메인과 상세 페이지가 같이 쓰는 화면 조각: 전후 막대, 테마 전환 버튼.
(function () {
  // 막대는 실제 비율대로 그린다. 너무 작은 값은 보이도록 최소 폭만 준다.
  window.metricHTML = function (m) {
    return `<figure class="metric">
      ${m.title ? `<figcaption>${h(m.title)}</figcaption>` : ""}
      ${m.rows.map(r => `<div class="m-row">
        <div class="m-label">${h(r.label)}${r.note ? `<small>${h(r.note)}</small>` : ""}</div>
        <div class="m-bars">${r.bars.map(b => `<div class="m-bar${b.hi ? " hi" : ""}">
          <span class="m-k">${h(b.k)}</span><span class="m-track"><i style="width:${Math.max(b.w, 0.6)}%"></i></span><span class="m-v">${h(b.v)}</span>
        </div>`).join("")}</div>
      </div>`).join("")}
    </figure>`;
  };

  const SUN = '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  const MOON = '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  window.themeButtonHTML = () => `<button class="theme-btn" type="button" aria-label="라이트·다크 전환" title="라이트·다크 전환">${SUN}${MOON}</button>`;
  document.addEventListener("click", e => {
    const b = e.target.closest(".theme-btn");
    if (!b) return;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (_) {}
  });
})();
