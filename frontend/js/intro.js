/* Opening video: plays once per visit, can be skipped, and replayed from the footer */
(() => {
  const intro = $("#intro"), video = $("#iv"), photo = $("#ie"), shade = $("#shade");
  const behind = () => document.querySelectorAll(".hero, main, #site-footer");
  let timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const scene = id => intro.querySelectorAll(".scene").forEach(s => s.classList.toggle("show", s.id === id));
  const lock = on => {
    document.documentElement.classList.toggle("intro-on", on);
    behind().forEach(el => el.inert = on);
  };

  const endIntro = () => {
    clear(); video.pause(); lock(false);
    intro.style.opacity = 0;
    at(1000, () => { intro.hidden = true; });
    try { sessionStorage.setItem("gem_intro", "1"); } catch (e) {}
  };

  const playIntro = () => {
    clear(); lock(true);
    intro.classList.add("playing");
    intro.hidden = false; intro.style.opacity = 1;
    video.classList.remove("show"); photo.classList.remove("show"); shade.style.opacity = 0;
    if (!video.src) { video.src = "assets/videos/gem-intro.mp4"; video.poster = IMG + "intro-poster.jpg"; }
    photo.style.backgroundImage = `url(${IMG}gem-exterior.jpg)`;
    const showPhoto = () => photo.classList.add("show");
    video.onerror = showPhoto;
    scene("s1");
    at(1600, () => { scene(""); video.currentTime = 0; video.classList.add("show"); video.play().catch(showPhoto); });
    at(7000, () => { showPhoto(); video.classList.remove("show"); });
    at(8400, () => { shade.style.opacity = 1; scene("s4"); });
  };

  ["skip", "enter", "enterb"].forEach(id => $("#" + id).addEventListener("click", endIntro));
  addEventListener("keydown", e => { if (e.key === "Escape" && !intro.hidden) endIntro(); });

  const li = document.createElement("li");
  li.innerHTML = '<a href="#">Replay intro</a>';
  li.firstChild.onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: "instant" }); playIntro(); };
  $(".f-links").appendChild(li);

  let seen = false;
  try { seen = sessionStorage.getItem("gem_intro"); } catch (e) {}
  if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) intro.hidden = true;
  else playIntro();
})();
