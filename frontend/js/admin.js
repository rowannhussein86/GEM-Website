/* Admin page (manage page): items and bookings come from the API.
   Contact messages are a small extra and stay in localStorage. */
const PASS = "admin123";
const IMAGES = ["gem-exterior", "museum-interior", "grand-staircase", "statue-gallery", "tutankhamun-mask", "ramses-ii", "royal-diadem", "funerary-boat", "falcon-statue"];
const STATUS = ["pending", "confirmed", "cancelled"];
let BOOKINGS = [], ARTIFACTS = [];
const ms = () => load("gem_msgs", []);
const day = d => (d || "").slice(0, 10);
const formatLocalDate = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const todayStr = () => formatLocalDate(new Date());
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
  const b = BOOKINGS, m = ms(), live = b.filter(x => x.status !== "cancelled");
  const upcoming = live
  .filter(x => x.date >= todayStr())
  .sort((p, q) => p.date.localeCompare(q.date));
  const stats = [[b.length, "Total bookings"], [b.filter(x => x.status === "pending").length, "Awaiting confirmation"],
    [upcoming.reduce((n, x) => n + Number(x.count), 0), "Expected visitors"], [m.filter(x => !x.read).length, "Unread messages"], [ARTIFACTS.length, "Artifacts online"]];
  $("#cards").innerHTML = stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  const types = ["General admission", "Guided tour", "School group"].map(t => [t, live.filter(x => x.visitType === t).length]);
  const max = Math.max(1, ...types.map(t => t[1]));
  $("#bars").innerHTML = types.map(([t, n]) => `<div class="brow"><span>${t}</span><div><i style="width:${n / max * 100}%"></i></div><b>${n}</b></div>`).join("");
  $("#upc").innerHTML = upcoming.slice(0, 5).map(x => `<div class="up"><span>${esc(x.name)} &middot; ${x.count}</span><b>${esc(x.date)}</b></div>`).join("") || `<p class="empty" style="padding:10px">No upcoming visits.</p>`;
  $("#n-b").textContent = b.filter(x => x.status === "pending").length || "";
  $("#n-m").textContent = m.filter(x => !x.read).length || "";
}

function renderBookings() {
  const q = $("#bq").value.toLowerCase().trim(), s = $("#bs").value;
  const rows = BOOKINGS.filter(b => (!s || b.status === s) &&
    (refOf(b) + b.name + b.email).toLowerCase().includes(q));
  $("#btab").innerHTML = rows.map(b => `<tr>
    <td><b>${refOf(b)}</b></td><td>${esc(b.name)}<br><small>${esc(b.email)} &middot; ${esc(b.phone)}</small>${b.notes ? `<br><small title="${esc(b.notes)}">Note: ${esc(b.notes.slice(0, 40))}</small>` : ""}</td>
    <td>${esc(b.date)}</td><td>${esc(b.visitType)}</td><td>${esc(b.count)}</td>
    <td><select class="st ${b.status}" data-act="status" data-id="${b._id}">${STATUS.map(x => `<option${x === b.status ? " selected" : ""}>${x}</option>`).join("")}</select></td>
    <td><button class="mini del" data-act="del-b" data-id="${b._id}">Delete</button></td></tr>`).join("");
  $("#b-empty").hidden = rows.length > 0;

  $("#b-empty").textContent = BOOKINGS.length === 0
    ? "No bookings yet. Make one from the Booking page, or load sample data from the Data tab."
    : "No bookings match your search or selected filter.";
}
$("#bq").oninput = $("#bs").onchange = renderBookings;
$("#bcsv").onclick = () => {
  const cell = v => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const csv = [["Ref", "Name", "Email", "Phone", "Date", "Type", "Guests", "Status", "Notes"],
    ...BOOKINGS.map(b => [refOf(b), b.name, b.email, b.phone, b.date, b.visitType, b.count, b.status, b.notes])]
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

let editing = null;
const af = $("#af");
$("#a-cat").innerHTML = CATS.slice(1).map(c => `<option>${c}</option>`).join("");
const imgOptions = cur => $("#a-img").innerHTML = IMAGES.map(n => `<option value="assets/images/${n}.jpg"${cur === `assets/images/${n}.jpg` ? " selected" : ""}>${n}</option>`).join("") +
  (cur && cur.startsWith("data:") ? `<option value="${cur}" selected>(uploaded image)</option>` : "");
const prev = () => $("#a-prev").src = $("#a-img").value;

function renderArtifacts() {
  $("#atab").innerHTML = ARTIFACTS.map(a => `<tr><td><img class="thumb" src="${esc(a.img)}" alt=""></td><td><b>${esc(a.name)}</b></td><td>${esc(a.category)}</td><td>${esc(a.period)}</td>
    <td><button class="mini" data-act="edit-a" data-id="${a._id}">Edit</button><button class="mini del" data-act="del-a" data-id="${a._id}">Delete</button></td></tr>`).join("");
}
function openForm(a) {
  editing = a ? a._id : null; af.hidden = false; $("#a-err").textContent = "";
  $("#af-title").textContent = a ? "Edit artifact" : "New artifact";
  const f = a || { name: "", category: CATS[1], period: "", img: "assets/images/museum-interior.jpg", short: "", desc: "", material: "", meaning: "", src: "" };
  $("#a-name").value = f.name; $("#a-cat").value = f.category; $("#a-period").value = f.period; imgOptions(f.img); $("#a-file").value = "";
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
    imgOptions(c.toDataURL("image/jpeg", .82)); prev();
  }; im.src = r.result; };
  r.readAsDataURL(file);
};
// Add or edit an artifact through the API (POST for new, PUT for edit).
af.onsubmit = async e => {
  e.preventDefault();
  const v = id => $("#" + id).value.trim();
  if (v("a-name").length < 2 || !v("a-short") || !v("a-desc")) { $("#a-err").textContent = "Name, short and full description are required."; return; }
  const old = ARTIFACTS.find(a => a._id === editing);
  const item = { name: v("a-name"), category: $("#a-cat").value, period: v("a-period") || "Check the official record",
    img: $("#a-img").value, pos: old ? old.pos : "center", short: v("a-short"), desc: v("a-desc"),
    material: v("a-mat") || OFFICIAL, meaning: v("a-mean") || OFFICIAL, src: v("a-src") || "https://gem.eg/en/collection/artefacts/" };
  try {
    if (editing) await Items.update(editing, item); else await Items.create(item);
    af.hidden = true; renderAll();
  } catch (err) { $("#a-err").textContent = err.message; }
};

document.addEventListener("change", async e => {
  if (e.target.dataset.act === "status") { await Bookings.update(e.target.dataset.id, { status: e.target.value }); renderAll(); }
});
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el || el.tagName === "SELECT") return;
  const id = el.dataset.id, act = el.dataset.act;
  if (act === "del-b" && confirm("Delete this booking?")) { await Bookings.remove(id); renderAll(); }
  if (act === "del-m" && confirm("Delete this message?")) { save("gem_msgs", ms().filter(m => m.id != id)); renderAll(); }
  if (act === "read") { save("gem_msgs", ms().map(m => m.id == id ? { ...m, read: !m.read } : m)); renderAll(); }
  if (act === "edit-a") openForm(ARTIFACTS.find(a => a._id === id));
  if (act === "del-a" && confirm("Delete this artifact from the website?")) { await Items.remove(id); renderAll(); }
  if (act === "clr-b" && confirm("Clear ALL bookings?")) { for (const b of BOOKINGS) await Bookings.remove(b._id); renderAll(); }
  if (act === "clr-m" && confirm("Clear ALL messages?")) { save("gem_msgs", []); renderAll(); }
  if (act === "reset-a") alert("To restore the default artifacts, stop the server and run: npm run seed");
  if (act === "seed") {
    const d = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
    const names = [["Mona Hassan", "General admission", 2, 3, "confirmed"], ["Omar Khaled", "Guided tour", 4, 7, "pending"],
      ["Cairo Language School", "School group", 18, 10, "pending"], ["Sara Adel", "General admission", 1, 14, "confirmed"],
      ["Youssef Ali", "Guided tour", 3, 21, "cancelled"]];
    for (const [name, visitType, count, off, status] of names)
      await Bookings.create({ name, email: name.split(" ")[0].toLowerCase() + "@example.com",
        phone: "+20 100 000 0010", count, date: d(off), visitType, notes: "", status });
    save("gem_msgs", [...ms(),
      { id: Date.now(), name: "Hana Mostafa", email: "hana@example.com", subject: "Opening hours", message: "Hello, could you tell me the museum's opening hours on Fridays?", read: false, created: new Date().toISOString() },
      { id: Date.now() + 1, name: "David Miller", email: "david@example.com", subject: "Group visit", message: "We are a group of twelve students visiting in the spring. Do you offer guided tours?", read: false, created: new Date().toISOString() }]);
    renderAll();
  }
});

// Load everything from the API, then draw the page.
async function renderAll() {
  try {
    [ARTIFACTS, BOOKINGS] = await Promise.all([Items.list(), Bookings.list()]);
  } catch (e) { ARTIFACTS = []; BOOKINGS = []; }
  renderOverview(); renderBookings(); renderMessages(); renderArtifacts();
}
gate();
