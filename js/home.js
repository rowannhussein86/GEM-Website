$("#home-grid").innerHTML = [1, 2, 3, 4].map(id => ARTIFACTS.find(a => a.id === id)).map(a => `
  <a class="pic tile reveal" href="artifact.html?id=${a.id}" style="--pos:${a.pos}">
    <img src="${a.img}" alt="${esc(a.name)}" loading="lazy">
    <span>${esc(a.name)}<small>${esc(a.cat)}</small></span>
  </a>`).join("");
watch();
