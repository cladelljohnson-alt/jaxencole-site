(function () {
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");

  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  function encodeForm(form) {
    return new URLSearchParams(new FormData(form)).toString();
  }

  document.querySelectorAll("form[data-netlify]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById(form.getAttribute("data-success"));
      var submit = form.querySelector("[type=submit]");
      if (submit) submit.disabled = true;
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(form)
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Form submit failed");
          form.hidden = true;
          if (status) {
            status.hidden = false;
            status.classList.add("is-visible");
            status.setAttribute("tabindex", "-1");
            status.focus();
          }
        })
        .catch(function () {
          if (submit) submit.disabled = false;
          form.submit();
        });
    });
  });

  var emailSlot = document.getElementById("contact-email");
  if (emailSlot) {
    var key = 90;
    var codes = [50, 63, 54, 54, 53, 26, 48, 59, 34, 63, 52, 57, 53, 54, 63, 116, 57, 53, 55];
    emailSlot.textContent = codes
      .map(function (code) {
        return String.fromCharCode(code ^ key);
      })
      .join("");
  }
})();
