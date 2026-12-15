const tl = $("#tl");
if (tl) {
  const ERAS = [
    { n: "Early Dynastic Period", d: "c. 3100 – 2686 BC", t: "Egypt is united under its first kings. Writing, royal tombs and the idea of divine kingship take shape.", ids: [] },
    { n: "Old Kingdom", d: "c. 2686 – 2181 BC", t: "The age of the pyramid builders. The pyramids of Giza, which stand beside the museum today, were built in this era.", ids: [] },
    { n: "Middle Kingdom", d: "c. 2055 – 1650 BC", t: "Egypt is reunited. Literature, jewelry and fine craftsmanship flourish.", ids: [] },
    { n: "New Kingdom", d: "c. 1550 – 1069 BC", t: "Egypt's empire at its height, ruled by great kings such as Tutankhamun and Ramesses II.", ids: [1, 2, 3] },
    { n: "Late Period", d: "664 – 332 BC", t: "Native dynasties and foreign powers compete for Egypt while ancient traditions carry on.", ids: [] },
    { n: "Ptolemaic Period", d: "332 – 30 BC", t: "Greek rulers govern from Alexandria and two cultures meet. The period ends with Cleopatra VII.", ids: [] }
  ];
  const draw = all => {
    tl.innerHTML = ERAS.map(e => {
      const items = e.ids.map(no => all.find(a => a.no === no)).filter(Boolean);
      const chips = items.length
        ? items.map(a => `<a href="artifact.html?id=${a._id}">${esc(a.name)}</a>`).join("")
        : `<a href="collections.html">Browse collections</a>`;
      return `<li class="reveal"><div class="era"><small>${e.d}</small><h3>${e.n}</h3><p>${e.t}</p><div class="chips">${chips}</div></div></li>`;
    }).join("");
    watch();
  };
  draw([]);
  Items.list().then(draw).catch(() => {});
}
