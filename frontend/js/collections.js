/* Collections page (list) + Artifact page (details). Data comes from the API. */
const grid = $("#list");
if (grid) {
  let cat = "All";
  const filters = $("#filters"), q = $("#q"), none = $("#none");
  filters.innerHTML = CATS.map(c => `<button data-c="${c}">${c}</button>`).join("");

  // Ask the API for items, using the chosen category and search text as filters.
  const show = async () => {
    filters.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.c === cat));
    try {
      const items = await Items.list({ category: cat, search: q.value.trim() });
      grid.innerHTML = items.map(a => `
        <article class="card art-card">
          <div class="pic" style="--pos:${a.pos}"><img src="${a.img}" alt="${esc(a.name)}" loading="lazy"></div>
          <div class="body"><span class="tag">${esc(a.category)}</span><h3>${esc(a.name)}</h3><p>${esc(a.short)}</p>
          <a class="link" href="artifact.html?id=${a._id}">View Details &rarr;</a></div>
        </article>`).join("");
      none.hidden = items.length > 0;
      none.textContent = "No artifacts found.";
    } catch (e) {
      grid.innerHTML = "";
      none.hidden = false;
      none.textContent = e.message;
    }
  };
  filters.onclick = e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.c; show(); } };
  q.oninput = show;
  const hash = decodeURIComponent(location.hash.slice(1));
  if (CATS.includes(hash)) cat = hash;
  show();
}

const detail = $("#detail");
if (detail) {
  const id = new URLSearchParams(location.search).get("id");
  (async () => {
    try {
      const a = await Items.get(id);
      document.title = a.name + " | Grand Egyptian Museum";
      $("#crumb-name").textContent = a.name;
      $("#a-title").textContent = a.name;
      const rows = [["Category", a.category], ["Period", a.period], ["Material & size", a.material], ["Why it matters", a.meaning]];
      detail.innerHTML = `
        <div class="pic" style="--pos:${a.pos}"><img src="${a.img}" alt="${esc(a.name)}"></div>
        <div>
          <p class="eyebrow">${esc(a.category)}</p><h2>${esc(a.name)}</h2>
          <p class="period">${esc(a.period)}</p><p>${esc(a.desc)}</p>
          <dl class="specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <div class="row"><a class="btn" href="${a.src}" target="_blank" rel="noopener">Official record</a>
          <a class="btn line" href="collections.html">&larr; All Collections</a></div>
        </div>`;
      const others = (await Items.list()).filter(x => x._id !== a._id).slice(0, 3);
      $("#related").innerHTML = others.map(o => `
        <a class="pic tile" href="artifact.html?id=${o._id}" style="--pos:${o.pos}"><img src="${o.img}" alt="${esc(o.name)}" loading="lazy">
        <span>${esc(o.name)}<small>${esc(o.category)}</small></span></a>`).join("");
    } catch (e) {
      detail.innerHTML = `<div class="none"><h2>Artifact not found</h2><p>${esc(e.message)}</p><a class="btn" href="collections.html">Back to Collections</a></div>`;
    }
  })();
}
