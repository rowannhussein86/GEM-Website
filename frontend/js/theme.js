/* Light/Dark theme. Loaded in <head> so the saved theme applies before the first paint. */
(() => {
  const KEY = "gem_theme";
  const root = document.documentElement;
  const ICONS = `<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`;

  const saved = () => {
    try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; } catch (e) { return null; }
  };

  const label = () => {
    const text = `Switch to ${root.dataset.theme === "dark" ? "light" : "dark"} mode`;
    document.querySelectorAll("[data-theme-toggle]").forEach(b => { b.setAttribute("aria-label", text); b.title = text; });
  };

  const apply = theme => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme; /* native date pickers, dropdowns, scrollbars */
    label();
  };

  apply(saved() || "light");

  let timer;
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-switching");
    clearTimeout(timer);
    timer = setTimeout(() => root.classList.remove("theme-switching"), 400);
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (x) {}
  });

  /* Scripts at the end of <body> have built the navbar by now */
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-theme-toggle]").forEach(b => b.innerHTML = ICONS);
    label();
  });

  /* Stay in sync with other tabs and with pages restored by Back/Forward */
  const sync = () => { const t = saved(); if (t) apply(t); };
  addEventListener("storage", e => { if (e.key === KEY || e.key === null) sync(); });
  addEventListener("pageshow", sync);
})();
