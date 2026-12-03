const PASS = "admin123";
const K = { b: "gem_book", m: "gem_msgs", a: "gem_art_v3" };
const IMAGES = ["gem-exterior", "museum-interior", "grand-staircase", "statue-gallery", "tutankhamun-mask", "ramses-ii", "royal-diadem", "funerary-boat", "falcon-statue"];
const STATUS = ["pending", "confirmed", "cancelled"];
const bk = () => load(K.b, []), ms = () => load(K.m, []);
const day = d => (d || "").slice(0, 10);
const todayStr = new Date().toISOString().slice(0, 10);

const authed = () => { try { return sessionStorage.getItem("gem_admin") === "1"; } catch (e) { return false; } };
const gate = () => { $("#login").hidden = authed(); $("#app").hidden = !authed(); if (authed()) { renderAll(); tab(location.hash.slice(1) || "overview"); } };
$("#lf").onsubmit = e => {
  e.preventDefault();
  if ($("#pw").value === PASS) { try { sessionStorage.setItem("gem_admin", "1"); } catch (x) {} $("#pw").value = ""; $("#lerr").textContent = ""; gate(); }
  else $("#lerr").textContent = "Wrong password.";
};
$("#out").onclick = () => { try { sessionStorage.removeItem("gem_admin"); } catch (e) {} gate(); };

function tab(t) {
  if (!$("#t-" + t)) t = "overview";
  document.querySelectorAll(".adm > section").forEach(s => s.hidden = s.id !== "t-" + t);
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  history.replaceState(null, "", "#" + t);
}
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (b) tab(b.dataset.t); };

function renderOverview() {
  const b = bk(), m = ms(), live = b.filter(x => x.status !== "cancelled");
  const upcoming = live.filter(x => x.date >= todayStr).sort((p, q) => p.date.localeCompare(q.date));
  const stats = [[b.length, "Total bookings"], [b.filter(x => (x.status || "pending") === "pending").length, "Awaiting confirmation"],
    [upcoming.reduce((n, x) => n + Number(x.count), 0), "Expected visitors"], [m.filter(x => !x.read).length, "Unread messages"], [ARTIFACTS.length, "Artifacts online"]];
  $("#cards").innerHTML = stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  const types = ["General admission", "Guided tour", "School group"].map(t => [t, live.filter(x => x.type === t).length]);
  const max = Math.max(1, ...types.map(t => t[1]));
  $("#bars").innerHTML = types.map(([t, n]) => `<div class="brow"><span>${t}</span><div><i style="width:${n / max * 100}%"></i></div><b>${n}</b></div>`).join("");
  $("#upc").innerHTML = upcoming.slice(0, 5).map(x => `<div class="up"><span>${esc(x.name)} &middot; ${x.count}</span><b>${esc(x.date)}</b></div>`).join("") || `<p class="empty" style="padding:10px">No upcoming visits.</p>`;
  $("#n-b").textContent = b.filter(x => (x.status || "pending") === "pending").length || "";
  $("#n-m").textContent = m.filter(x => !x.read).length || "";
}

function renderBookings() {
  const q = $("#bq").value.toLowerCase().trim(), s = $("#bs").value;
  const rows = bk().slice().reverse().filter(b => (!s || (b.status || "pending") === s) &&
    (refOf(b) + b.name + b.email).toLowerCase().includes(q));
  $("#btab").innerHTML = rows.map(b => { const st = b.status || "pending"; return `<tr>
    <td><b>${refOf(b)}</b></td><td>${esc(b.name)}<br><small>${esc(b.email)} &middot; ${esc(b.phone)}</small>${b.notes ? `<br><small title="${esc(b.notes)}">Note: ${esc(b.notes.slice(0, 40))}</small>` : ""}</td>
    <td>${esc(b.date)}</td><td>${esc(b.type)}</td><td>${esc(b.count)}</td>
    <td><select class="st ${st}" data-act="status" data-id="${b.id}">${STATUS.map(x => `<option${x === st ? " selected" : ""}>${x}</option>`).join("")}</select></td>
    <td><button class="mini del" data-act="del-b" data-id="${b.id}">Delete</button></td></tr>`; }).join("");
  $("#b-empty").hidden = bk().length > 0;
}
$("#bq").oninput = $("#bs").onchange = renderBookings;
$("#bcsv").onclick = () => {
  const cell = v => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const csv = [["Ref", "Name", "Email", "Phone", "Date", "Type", "Guests", "Status", "Notes"], ...bk().map(b => [refOf(b), b.name, b.email, b.phone, b.date, b.type, b.count, b.status || "pending", b.notes])]
    .map(r => r.map(cell).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" })); a.download = "gem-bookings.csv"; a.click();
};

function renderMessages() {
  const m = ms().slice().reverse();
  $("#mlist").innerHTML = m.map(x => `<article class="msg${x.read ? "" : " new"}">
    <h3>${esc(x.subject)}</h3><small>${esc(x.name)} &middot; ${esc(x.email)}${x.created ? " &middot; " + day(x.created) : ""}</small>
    <p>${esc(x.message)}</p>
    <a class="mini" style="text-decoration:none" href="mailto:${esc(x.email)}?subject=Re: ${encodeURIComponent(x.subject)}">Reply</a>
    <button class="mini" data-act="read" data-id="${x.id}">${x.read ? "Mark unread" : "Mark read"}</button>
    <button class="mini del" data-act="del-m" data-id="${x.id}">Delete</button></article>`).join("");
  $("#m-empty").hidden = m.length > 0;
}

let editing = null, newImg = null;
const af = $("#af");
$("#a-cat").innerHTML = CATS.slice(1).map(c => `<option>${c}</option>`).join("");
const imgOptions = cur => $("#a-img").innerHTML = IMAGES.map(n => `<option value="assets/images/${n}.jpg"${cur === `assets/images/${n}.jpg` ? " selected" : ""}>${n}</option>`).join("") +
  (cur && cur.startsWith("data:") ? `<option value="${cur}" selected>(uploaded image)</option>` : "");
const prev = () => $("#a-prev").src = $("#a-img").value;

function renderArtifacts() {
  $("#atab").innerHTML = ARTIFACTS.map(a => `<tr><td><img class="thumb" src="${esc(a.img)}" alt=""></td><td><b>${esc(a.name)}</b></td><td>${esc(a.cat)}</td><td>${esc(a.period)}</td>
    <td><button class="mini" data-act="edit-a" data-id="${a.id}">Edit</button><button class="mini del" data-act="del-a" data-id="${a.id}">Delete</button></td></tr>`).join("");
}
function openForm(a) {
  editing = a ? a.id : null; af.hidden = false; $("#a-err").textContent = "";
  $("#af-title").textContent = a ? "Edit artifact" : "New artifact";
  const f = a || { name: "", cat: CATS[1], period: "", img: "assets/images/museum-interior.jpg", short: "", desc: "", material: "", meaning: "", src: "" };
  $("#a-name").value = f.name; $("#a-cat").value = f.cat; $("#a-period").value = f.period; imgOptions(f.img); $("#a-file").value = "";
  $("#a-short").value = f.short; $("#a-desc").value = f.desc; $("#a-mat").value = f.material; $("#a-mean").value = f.meaning; $("#a-src").value = f.src;
  prev(); af.scrollIntoView({ behavior: "smooth" });
}
$("#anew").onclick = () => openForm(null);
$("#a-cancel").onclick = () => af.hidden = true;
$("#a-img").onchange = prev;
$("#a-file").onchange = e => {
  const file = e.target.files[0]; if (!file) return;
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    const url = c.toDataURL("image/jpeg", .82);
    imgOptions(url); prev();
  }; im.src = r.result; };
  r.readAsDataURL(file);
};
af.onsubmit = e => {
  e.preventDefault();
  const v = id => $("#" + id).value.trim();
  if (v("a-name").length < 2 || !v("a-short") || !v("a-desc")) { $("#a-err").textContent = "Name, short and full description are required."; return; }
  const old = ARTIFACTS.find(a => a.id === editing);
  const item = { id: old ? old.id : Math.max(0, ...ARTIFACTS.map(a => a.id)) + 1, name: v("a-name"), cat: $("#a-cat").value, period: v("a-period") || "Check the official record",
    img: $("#a-img").value, pos: old ? old.pos : "center", short: v("a-short"), desc: v("a-desc"), material: v("a-mat") || OFFICIAL, meaning: v("a-mean") || OFFICIAL, src: v("a-src") || "https://gem.eg/en/collection/artefacts/" };
  ARTIFACTS = old ? ARTIFACTS.map(a => a.id === old.id ? item : a) : [...ARTIFACTS, item];
  try { localStorage.setItem(K.a, JSON.stringify(ARTIFACTS)); } catch (x) { $("#a-err").textContent = "Storage is full. Try a smaller image."; return; }
  af.hidden = true; renderAll();
};

const saveArr = (k, v) => { save(k, v); renderAll(); };
document.addEventListener("change", e => {
  if (e.target.dataset.act === "status") saveArr(K.b, bk().map(b => b.id == e.target.dataset.id ? { ...b, status: e.target.value } : b));
});
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el || el.tagName === "SELECT") return;
  const id = el.dataset.id, act = el.dataset.act;
  if (act === "del-b" && confirm("Delete this booking?")) saveArr(K.b, bk().filter(b => b.id != id));
  if (act === "del-m" && confirm("Delete this message?")) saveArr(K.m, ms().filter(m => m.id != id));
  if (act === "read") saveArr(K.m, ms().map(m => m.id == id ? { ...m, read: !m.read } : m));
  if (act === "edit-a") openForm(ARTIFACTS.find(a => a.id == id));
  if (act === "del-a" && confirm("Delete this artifact from the website?")) { ARTIFACTS = ARTIFACTS.filter(a => a.id != id); saveArr(K.a, ARTIFACTS); }
  if (act === "clr-b" && confirm("Clear ALL bookings?")) saveArr(K.b, []);
  if (act === "clr-m" && confirm("Clear ALL messages?")) saveArr(K.m, []);
  if (act === "reset-a" && confirm("Restore the original artifacts?")) { ARTIFACTS = DEFAULT_ARTIFACTS; saveArr(K.a, ARTIFACTS); }
  if (act === "seed") {
    const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
    const names = [["Mona Hassan", "General admission", 2, 3, "confirmed"], ["Omar Khaled", "Guided tour", 4, 7, "pending"], ["Cairo Language School", "School group", 25, 10, "pending"],
      ["Sara Adel", "General admission", 1, 14, "confirmed"], ["Youssef Ali", "Guided tour", 3, 21, "cancelled"]];
    const t = Date.now();
    save(K.b, [...bk(), ...names.map(([name, type, count, off, status], i) => ({ id: t + i, name, email: name.split(" ")[0].toLowerCase() + "@example.com", phone: "+20 100 000 00" + (10 + i), count: String(count), date: d(off), type, notes: "", status }))]);
    save(K.m, [...ms(), { id: t + 9, name: "Hana Mostafa", email: "hana@example.com", subject: "Opening hours", message: "Hello, could you tell me the museum's opening hours on Fridays?", read: false, created: new Date().toISOString() },
      { id: t + 10, name: "David Miller", email: "david@example.com", subject: "Group visit", message: "We are a group of twelve students visiting in the spring. Do you offer guided tours?", read: false, created: new Date().toISOString() }]);
    renderAll();
  }
});

function renderAll() { renderOverview(); renderBookings(); renderMessages(); renderArtifacts(); }
gate();
