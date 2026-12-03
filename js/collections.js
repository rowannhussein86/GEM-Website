const grid = $("#list");
if (grid) {
  let cat = "All";
  const filters = $("#filters"), q = $("#q"), none = $("#none");
  filters.innerHTML = CATS.map(c => `<button data-c="${c}">${c}</button>`).join("");

  const show = () => {
    filters.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.c === cat));
    const term = q.value.toLowerCase().trim();
    const items = ARTIFACTS.filter(a => (cat === "All" || a.cat === cat) &&
      (a.name + a.short + a.desc).toLowerCase().includes(term));
    grid.innerHTML = items.map(a => `
      <article class="card art-card">
        <div class="pic" style="--pos:${a.pos}"><img src="${a.img}" alt="${esc(a.name)}" loading="lazy"></div>
        <div class="body"><span class="tag">${esc(a.cat)}</span><h3>${esc(a.name)}</h3><p>${esc(a.short)}</p>
        <a class="link" href="artifact.html?id=${a.id}">View Details &rarr;</a></div>
      </article>`).join("");
    none.hidden = items.length > 0;
  };
  filters.onclick = e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.c; show(); } };
  q.oninput = show;
  const hash = decodeURIComponent(location.hash.slice(1));
  if (CATS.includes(hash)) cat = hash;
  show();
}

const detail = $("#detail");
if (detail) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const a = ARTIFACTS.find(x => x.id === id);
  if (!a) {
    detail.innerHTML = `<div class="none"><h2>Artifact not found</h2><a class="btn" href="collections.html">Back to Collections</a></div>`;
  } else {
    document.title = a.name + " | Grand Egyptian Museum";
    $("#crumb-name").textContent = a.name;
    $("#a-title").textContent = a.name;
    const rows = [["Category", a.cat], ["Period", a.period], ["Material & size", a.material], ["Why it matters", a.meaning]];
    detail.innerHTML = `
      <div class="pic" style="--pos:${a.pos}"><img src="${a.img}" alt="${esc(a.name)}"></div>
      <div>
        <p class="eyebrow">${esc(a.cat)}</p><h2>${esc(a.name)}</h2>
        <p class="period">${esc(a.period)}</p><p>${esc(a.desc)}</p>
        <dl class="specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="row"><a class="btn" href="${a.src}" target="_blank" rel="noopener">Official record</a>
        <a class="btn line" href="collections.html">&larr; All Collections</a></div>
      </div>`;
    const others = ARTIFACTS.filter(x => x.id !== a.id).slice(0, 3);
    $("#related").innerHTML = others.map(o => `
      <a class="pic tile" href="artifact.html?id=${o.id}" style="--pos:${o.pos}"><img src="${o.img}" alt="${esc(o.name)}" loading="lazy">
      <span>${esc(o.name)}<small>${esc(o.cat)}</small></span></a>`).join("");
  }
}
