/* Navbar, footer, progress bar, reveal (shared by every page) */
const NAV = [["index","Home"],["about","About"],["collections","Collections"],["timeline","Timeline"],["contact","Contact"]];
const current = document.body.dataset.page;
const link = ([f, n]) => `<a href="${f}.html"${f === current ? ' class="on"' : ""}>${n}</a>`;

$("#site-nav").innerHTML = `<div class="wrap">
  <a class="logo" href="index.html" aria-label="Grand Egyptian Museum home">GEM</a>
  <nav class="links" id="links" aria-label="Main">
    ${NAV.map(link).join("")}
    <a class="mob-only${current === "booking" ? " on" : ""}" href="booking.html">Book Now</a>
  </nav>
  <div class="nav-end">
    <button type="button" class="theme-toggle" data-theme-toggle></button>
    <a class="book-btn${current === "booking" ? " on" : ""}" href="booking.html">Book Now</a>
    <button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links">&#9776;</button>
  </div></div>`;

const ICO = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.800a15 15 0 0 0 6.6 6.600l2.2-2.200a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.600a1 1 0 0 1-.25 1l-2.2 2.200Z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 9h-3.200a15.5 15.5 0 0 0-1.4-6A8 8 0 0 1 18.9 11ZM12 4c.8 1.1 1.7 3.2 1.7 7h-3.400C10.3 7.2 11.2 5.1 12 4ZM4.3 13h3.200c.1 2.2.6 4.3 1.4 6A8 8 0 0 1 4.3 13Zm3.2-2H4.300a8 8 0 0 1 4.6-6c-.8 1.7-1.3 3.8-1.4 6Zm4.5 9c-.8-1.1-1.7-3.2-1.7-7h3.400c0 3.8-.9 5.9-1.7 7Zm3.1-1c.8-1.7 1.3-3.8 1.4-6h3.200a8 8 0 0 1-4.6 6Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7Zm0 9.500A2.5 2.5 0 1 1 12 6.500a2.5 2.5 0 0 1 0 5Z"/></svg>',
  li: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9h3v10.500h-3V9ZM6 4a1.8 1.8 0 1 1 0 3.600A1.8 1.8 0 0 1 6 4Zm3.5 5h2.900v1.400h.1c.4-.8 1.4-1.7 3-1.7 3.1 0 3.7 2 3.7 4.700v6.100h-3v-5.400c0-1.3 0-2.9-1.8-2.900s-2 1.4-2 2.800v5.500h-3V9Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16.8" cy="7.2" r="1.2"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.500H16l.5-3h-3V8.600c0-.9.3-1.5 1.6-1.500h1.500V4.400c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.900v2.300H7.500v3h2.5V21h3.500Z"/></svg>'
};

$("#site-footer").innerHTML = `<div class="f-top"><div class="wrap f-grid">
  <a class="logo f-logo" href="index.html" aria-label="Grand Egyptian Museum home">GEM</a>
  <ul class="f-list"><li><a href="index.html">Home</a></li><li><a href="collections.html">Collections</a></li><li><a href="about.html">About Us</a></li></ul>
  <ul class="f-list"><li><a href="contact.html">Contact Us</a></li><li><a href="booking.html">Booking</a></li><li><a href="timeline.html">Timeline</a></li></ul>
  <ul class="f-info"><li><strong>Visitor Info</strong></li><li>${ICO.globe}<a href="https://gem.eg/" target="_blank" rel="noopener">gem.eg</a></li><li>${ICO.pin}<a href="https://www.google.com/maps/search/Grand+Egyptian+Museum" target="_blank" rel="noopener">Giza, Egypt</a></li></ul>
  <ul class="f-list f-links"><li><a href="https://gem.eg/" target="_blank" rel="noopener">Official website</a></li><li><a href="https://gem.eg/en/collection/artefacts/" target="_blank" rel="noopener">Official collection</a></li><li><a href="contact.html">Send us a message</a></li></ul>
  </div></div>
  <div class="f-bottom"><div class="wrap">
    <p>&copy; 2026 Student Demo. Not affiliated with the Grand Egyptian Museum. <a href="admin.html">Admin</a></p>
    <div class="social"><a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn">${ICO.li}</a><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">${ICO.ig}</a><a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">${ICO.fb}</a></div>
  </div></div>`;

const topBtn = document.createElement("button");
topBtn.id = "top"; topBtn.setAttribute("aria-label", "Back to top"); topBtn.innerHTML = "&#8593;";
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
document.body.appendChild(topBtn);
addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 600));

const burger = $("#burger"), links = $("#links");
burger.onclick = () => burger.setAttribute("aria-expanded", links.classList.toggle("open"));
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
});

const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
const watch = () => document.querySelectorAll(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
watch();

/* Same closing call-to-action as the home page */
if (["about", "collections", "timeline", "contact"].includes(current)) {
  $("#site-footer").insertAdjacentHTML("beforebegin",
    `<section class="cta-wrap"><div class="cta"><p>Plan your visit with ease &mdash; browse our collections and book a date for an unforgettable day at the museum.</p><a class="cta-btn" href="booking.html">Book Your Visit Today</a></div></section>`);
}

/* Solid navbar with a line under it after scrolling */
const siteNav = $("#site-nav");
const navState = () => siteNav.classList.toggle("scrolled", scrollY > 30);
addEventListener("scroll", navState, { passive: true });
navState();
