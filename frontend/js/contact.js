const cform = $("#cf");
if (cform) {
  const val = id => $("#" + id).value.trim();
  const rules = [
    ["c-name", v => v.length >= 2, "Please enter your full name."],
    ["c-email", emailOk, "Please enter a valid email address."],
    ["c-sub", v => v.length >= 3, "Subject must be at least 3 characters."],
    ["c-msg", v => v.length >= 10, "Message must be at least 10 characters."]
  ];
  cform.onsubmit = e => {
    e.preventDefault();
    let ok = true;
    rules.forEach(([id, test, msg]) => {
      const bad = !test(val(id));
      $("#" + id).parentElement.querySelector(".err").textContent = bad ? msg : "";
      if (bad) ok = false;
    });
    if (!ok) return;
    save("gem_msgs", [...load("gem_msgs", []), { id: Date.now(), name: val("c-name"), email: val("c-email"), subject: val("c-sub"), message: val("c-msg"), read: false, created: new Date().toISOString() }]);
    cform.reset();
    $("#cmsg").innerHTML = `<div class="ok" role="status"><strong>Thank you!</strong> Your message was saved. This is a demo, so nothing was actually sent.</div>`;
  };
}
