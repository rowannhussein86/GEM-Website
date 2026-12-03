/* Navbar, footer, progress bar, reveal, intro */
const MAIN = [["index","Home"],["about","About"],["collections","Collections"],["timeline","Timeline"]];
const END = [["booking","Booking"],["contact","Contact"]];
const current = document.body.dataset.page;
const link = ([f, n]) => `<a href="${f}.html"${f === current ? ' class="on"' : ""}>${n}</a>`;

$("#site-nav").innerHTML = `<div class="wrap">
  <a class="logo" href="index.html">GEM</a>
  <button id="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>
  <div class="links" id="links">
    ${MAIN.map(link).join("")}
    ${END.map(link).join("")}
    <a class="btn small" href="booking.html">Book Now</a>
  </div></div>`;

$("#site-footer").innerHTML = `<div class="wrap">
  <div><a class="logo" href="index.html">GEM</a><p>Grand Egyptian Museum. A university project demo, not the official website.</p></div>
  <div><strong>Explore</strong>${[...MAIN, ...END].map(([f, n]) => `<a href="${f}.html">${n}</a>`).join("")}</div>
  <div><strong>Visit</strong><a href="https://gem.eg/" target="_blank" rel="noopener">gem.eg</a><a href="contact.html">Giza, Egypt</a>${$("#intro") ? '<a href="#" id="replay">&#8635; Replay intro</a>' : ""}</div>
  </div><div class="copy">&copy; 2026 Student Demo &middot; Not affiliated with the Grand Egyptian Museum &middot; <a href="admin.html" style="display:inline">Admin</a></div>`;

const topBtn = document.createElement("button");
topBtn.id = "top"; topBtn.setAttribute("aria-label", "Back to top"); topBtn.innerHTML = "&#8593;";
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
document.body.appendChild(topBtn);
addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 600));

const burger = $("#burger"), links = $("#links");
burger.onclick = () => burger.setAttribute("aria-expanded", links.classList.toggle("open"));

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
});

const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
const watch = () => document.querySelectorAll(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
watch();

const intro = $("#intro");
if (intro) {
  let timers = [];
  const video = $("#iv"), photo = $("#ie"), shade = $("#shade");
  const scene = id => document.querySelectorAll("#intro .scene").forEach(s => s.classList.toggle("show", s.id === id));
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  const endIntro = () => {
    timers.forEach(clearTimeout); video.pause();
    intro.style.opacity = 0;
    setTimeout(() => intro.hidden = true, 1000);
    try { sessionStorage.setItem("gem_intro", "1"); } catch (e) {}
  };

  const playIntro = () => {
    timers.forEach(clearTimeout);
    intro.hidden = false; intro.style.opacity = 1;
    video.classList.remove("show"); photo.classList.remove("show"); shade.style.opacity = 0;
    if (!video.src) { video.src = "assets/videos/gem-intro.mp4"; video.poster = IMG + "intro-poster.jpg"; }
    photo.style.backgroundImage = `url(${IMG}gem-exterior.jpg)`;
    const showPhoto = () => photo.classList.add("show");
    scene("s1");
    at(1600, () => { scene(""); video.currentTime = 0; video.classList.add("show"); video.play().catch(showPhoto); });
    video.onerror = showPhoto;
    at(7000, () => { showPhoto(); video.classList.remove("show"); });
    at(8400, () => { shade.style.opacity = 1; scene("s4"); });
  };

  ["skip", "enter", "enterb"].forEach(id => $("#" + id).onclick = endIntro);
  const replay = $("#replay");
  if (replay) replay.onclick = e => { e.preventDefault(); scrollTo(0, 0); playIntro(); };

  let seen = false;
  try { seen = sessionStorage.getItem("gem_intro"); } catch (e) {}
  if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) intro.hidden = true;
  else playIntro();
}
