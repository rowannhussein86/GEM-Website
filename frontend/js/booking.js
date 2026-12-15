const form = $("#bf");
if (form) {
  const today = new Date().toISOString().slice(0, 10);
  $("#b-date").min = today;
  const val = id => $("#" + id).value.trim();

  const summary = () => {
    const rows = [["Visitor", val("b-name") || "-"], ["Visit type", val("b-type")],
      ["Visitors", val("b-count") || "-"], ["Date", val("b-date") || "-"]];
    $("#sum").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  };
  form.oninput = form.onchange = summary;
  summary();

  const rules = [
    ["b-name", v => v.length > 1, "Please enter your name"],
    ["b-email", emailOk, "Please enter a valid email"],
    ["b-phone", v => /^[+\d][\d\s-]{6,}$/.test(v), "Please enter a valid phone number"],
    ["b-count", v => +v >= 1 && +v <= 20, "Visitors must be between 1 and 20"],
    ["b-date", v => v && v >= today, "Choose today or a future date"]
  ];

  const ics = b => {
    const d = s => s.replaceAll("-", "");
    const end = new Date(b.date); end.setDate(end.getDate() + 1);
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GEM Demo//EN", "BEGIN:VEVENT",
      `UID:${refOf(b)}@gem-demo`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
      `DTSTART;VALUE=DATE:${d(b.date)}`, `DTEND;VALUE=DATE:${d(end.toISOString().slice(0, 10))}`,
      "SUMMARY:Visit to the Grand Egyptian Museum (demo)", `DESCRIPTION:${b.visitType} for ${b.count} - ref ${refOf(b)}`,
      "LOCATION:Grand Egyptian Museum\\, Giza\\, Egypt", "END:VEVENT", "END:VCALENDAR"];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = refOf(b) + ".ics"; a.click();
  };

  form.onsubmit = async e => {
    e.preventDefault();
    let ok = true;
    rules.forEach(([id, test, msg]) => {
      const bad = !test(val(id));
      $("#" + id).parentElement.querySelector(".err").textContent = bad ? msg : "";
      if (bad) ok = false;
    });
    if (!ok) return;
    // Send the booking to the API so it is saved in MongoDB.
    let b;
    try {
      b = await Bookings.create({ name: val("b-name"), email: val("b-email"), phone: val("b-phone"),
        count: Number(val("b-count")), date: val("b-date"), visitType: val("b-type"), notes: val("b-notes") });
    } catch (err) {
      $("#bmsg").innerHTML = `<div class="ticket" role="alert"><h3>Booking failed</h3><p>${esc(err.message)}</p></div>`;
      return;
    }
    form.reset(); summary();
    $("#bmsg").innerHTML = `<div class="ticket" role="status">
      <small>DEMO TICKET &middot; NOT VALID FOR ENTRY</small><h3>${refOf(b)}</h3>
      <p>${esc(b.name)} &middot; ${esc(b.visitType)} &middot; ${b.count} visitor(s)<br>${esc(b.date)}</p>
      <div class="row"><button class="btn small" id="t-cal" type="button">Add to calendar</button>
      <button class="btn small line" id="t-print" type="button">Print</button></div></div>`;
    $("#t-cal").onclick = () => ics(b);
    $("#t-print").onclick = () => print();
    $("#bmsg").scrollIntoView({ behavior: "smooth", block: "center" });
  };
}
