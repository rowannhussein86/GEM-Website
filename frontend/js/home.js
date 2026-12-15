/* Home page interactions: FAQ accordion, testimonials carousel, museum areas carousel */

/* ---- FAQ accordion (one open at a time) ---- */
const faqItems = [...document.querySelectorAll(".faq-item")];
faqItems.forEach(item => {
  const btn = item.querySelector(".faq-q");
  btn.addEventListener("click", () => {
    const willOpen = !item.classList.contains("open");
    faqItems.forEach(i => {
      i.classList.remove("open");
      i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    if (willOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  });
});

/* ---- Testimonials: illustrative reviews with fictional names (student demo) ---- */
const TESTIMONIALS = [
  { n: "Nour Hassan", c: "Cairo, Egypt", d: "October 2026", t: "The collections were presented clearly, and the golden mask room was unforgettable." },
  { n: "Omar El-Sayed", c: "Alexandria, Egypt", d: "September 2026", t: "A calm and well organised visit. The Grand Staircase was the highlight of the day." },
  { n: "Laila Mansour", c: "Giza, Egypt", d: "November 2026", t: "Great for families. The statues and the stories behind them kept everyone interested." },
  { n: "Karim Adel", c: "Mansoura, Egypt", d: "August 2026", t: "I loved how the timeline helped me connect each object to its time in history." },
  { n: "Sara Fathy", c: "Luxor, Egypt", d: "December 2026", t: "The building itself is stunning, and the views toward the pyramids are special." }
];
const tTrack = $("#t-track"), tDots = $("#t-dots");
tTrack.innerHTML = TESTIMONIALS.map(s => `
  <article class="t-card">
    <div class="avatar" aria-hidden="true">${esc(s.n.split(" ").map(w => w[0]).join(""))}</div>
    <div>
      <div class="t-name">${esc(s.n)}</div>
      <div class="t-meta">${esc(s.c)}</div>
      <div class="t-stars"><i aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</i><span>Visited ${esc(s.d)}</span></div>
    </div>
    <p class="t-text">${esc(s.t)}</p>
  </article>`).join("");

let tIndex = 0;
const tCards = () => [...tTrack.children];
const perView = () => innerWidth <= 700 ? 1 : 2;
const tMax = () => Math.max(0, tCards().length - perView());
const renderT = () => {
  tIndex = Math.min(Math.max(tIndex, 0), tMax());
  const first = tCards()[0];
  const step = first.offsetWidth + parseFloat(getComputedStyle(tTrack).columnGap || 0);
  tTrack.style.transform = `translateX(${-tIndex * step}px)`;
  tDots.innerHTML = Array.from({ length: tMax() + 1 }, (_, i) =>
    `<button type="button" class="dot${i === tIndex ? " on" : ""}" aria-label="Show testimonials ${i + 1}" aria-current="${i === tIndex}" data-i="${i}"></button>`).join("");
};
$("#t-prev").onclick = () => { tIndex = tIndex <= 0 ? tMax() : tIndex - 1; renderT(); };
$("#t-next").onclick = () => { tIndex = tIndex >= tMax() ? 0 : tIndex + 1; renderT(); };
tDots.addEventListener("click", e => {
  const d = e.target.closest(".dot");
  if (d) { tIndex = +d.dataset.i; renderT(); }
});
addEventListener("resize", renderT);
renderT();

/* ---- Museum areas carousel ---- */
const AREAS = [
  { name: "Grand Staircase", img: "grand-staircase.jpg", pos: "center 40%" },
  { name: "Tutankhamun Galleries", img: "tutankhamun-mask.jpg", pos: "center 30%" },
  { name: "Grand Hall", img: "museum-interior.jpg", pos: "center" },
  { name: "Statue Gallery", img: "statue-gallery.jpg", pos: "center" },
  { name: "Museum Exterior", img: "gem-exterior.jpg", pos: "center 62%" }
];
let aIndex = 0;
const setImg = (sel, a) => { const im = $(sel + " img"); im.src = IMG + a.img; im.style.objectPosition = a.pos; im.alt = sel === ".s-cur" ? a.name : ""; };
const renderA = () => {
  const n = AREAS.length;
  setImg(".s-cur", AREAS[aIndex]);
  setImg(".s-prev", AREAS[(aIndex - 1 + n) % n]);
  setImg(".s-next", AREAS[(aIndex + 1) % n]);
  $("#a-name").textContent = AREAS[aIndex].name;
  const line = $(".a-line");
  $("#a-mark").style.left = (line.clientWidth - 29) * aIndex / (n - 1) + "px";
};
const stageEl = $("#stage");
let aBusy = false, aTimer;
const goArea = step => {
  if (aBusy) return;
  aBusy = true;
  stageEl.classList.add("changing");
  setTimeout(() => {
    aIndex = (aIndex + step + AREAS.length) % AREAS.length;
    renderA();
    stageEl.classList.remove("changing");
    aBusy = false;
  }, 350);
};
const startAuto = () => {
  clearInterval(aTimer);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  aTimer = setInterval(() => goArea(1), 4500);
};
$("#a-prev").onclick = () => { goArea(-1); startAuto(); };
$("#a-next").onclick = () => { goArea(1); startAuto(); };
/* Pause while the visitor hovers or focuses the carousel */
stageEl.addEventListener("mouseenter", () => clearInterval(aTimer));
stageEl.addEventListener("mouseleave", startAuto);
stageEl.addEventListener("focusin", () => clearInterval(aTimer));
stageEl.addEventListener("focusout", startAuto);
$("#stage").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") $("#a-prev").click();
  if (e.key === "ArrowRight") $("#a-next").click();
});
addEventListener("resize", renderA);
renderA();
startAuto();
watch();
/* Category cards on the landing page are filled from the API. */
(async () => {
  try {
    const items = await Items.list();
    document.querySelectorAll(".cat").forEach(card => {
      const name = card.querySelector("span").textContent.trim();
      const item = items.find(a => a.category === name);
      if (item) {
        card.href = "collections.html#" + name;
        const img = card.querySelector("img");
        img.src = item.img;
        img.alt = item.name;
        img.style.objectPosition = item.pos;
      }
    });
  } catch (e) { /* keep the static images if the server is off */ }
})();
