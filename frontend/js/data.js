/* Shared helpers only. Real data comes from the API (see api.js). */
const IMG = "assets/images/";
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const OFFICIAL = "See the official record on gem.eg";
const CATS = ["All", "Treasures", "Statues", "Jewelry", "Funerary"];
const refOf = b => b.ref || "GEM-" + String(b._id || b.id).slice(-6).toUpperCase();
