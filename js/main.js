/* =====================================================================
   SETTINGS: the only lines you normally need to change
   ===================================================================== */
var SETTINGS = {
  // Free form service that emails quote requests to you (https://web3forms.com).
  // Paste the Access Key they email you between the quotes.
  // Until you do, the forms still work: they open the visitor's email app,
  // with their details already filled in, addressed to the email below.
  formAccessKey: "718bf06c-51d7-49e8-b8b4-5f28cd290c2c",

  email: "design@corsagroup.com.au",
  whatsappNumber: "61418844999"   // international format, no + or spaces
};
/* ===================================================================== */

(function () {
  "use strict";

  function q(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Footer year ---------- */
  q("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Package dropdown colour once chosen ---------- */
  q('select.field').forEach(function (s) {
    s.addEventListener("change", function () { s.classList.add("chosen"); });
  });

  /* ---------- Quote forms ---------- */
  var keySet = SETTINGS.formAccessKey && SETTINGS.formAccessKey.indexOf("YOUR_") !== 0;

  function showDone(form, message) {
    var done = form.querySelector(".form-done");
    if (message) done.textContent = message;
    form.classList.remove("failed");
    form.classList.add("sent");
    done.focus({ preventScroll: true });
  }

  function mailtoFallback(form) {
    var d = new FormData(form);
    var lines = [
      "Name: " + d.get("first_name") + " " + d.get("last_name"),
      "Email: " + d.get("email"),
      "Phone: " + d.get("phone"),
      "Package: " + (d.get("package") || ""),
      "Car model: " + (d.get("car") || "")
    ];
    window.location.href = "mailto:" + SETTINGS.email +
      "?subject=" + encodeURIComponent("Quote request") +
      "&body=" + encodeURIComponent("Hi Jules,\n\nI'd like a quote.\n\n" + lines.join("\n") + "\n");
    showDone(form, "Your email app should now open with your details. Just press send.");
  }

  q("[data-quote-form]").forEach(function (form) {
    form.querySelector('[name="access_key"]').value = SETTINGS.formAccessKey;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.botcheck && form.botcheck.checked) return; // spam bot
      if (!keySet) { mailtoFallback(form); return; }

      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending…";
      form.classList.remove("failed");

      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data.success) throw new Error(data.message || "Send failed");
          form.reset();
          q("select.field", form).forEach(function (s) { s.classList.remove("chosen"); });
          showDone(form);
          if (typeof window.gtag === "function") window.gtag("event", "generate_lead");
        })
        .catch(function () { form.classList.add("failed"); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });

  /* ---------- Before / after slider ---------- */
  var c = document.getElementById("compare");
  if (c) {
    var r = c.querySelector("input");
    var set = function () { c.style.setProperty("--pos", r.value + "%"); };
    r.addEventListener("input", set); set();
  }

  /* ---------- Scroll animations ---------- */
  (function () {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("anim");
    function tag(els, step, base) {
      els.forEach(function (el, i) { el.classList.add("rv"); el.style.setProperty("--d", ((base || 0) + i * (step || 0)) + "s"); });
    }
    tag(q(".hero-copy > *"), .12, .1);
    tag(q(".hero .card-form"), 0, .35);
    tag(q(".section .head-row"));
    tag(q(".services .service"), .12);
    tag(q(".ba > *"), .15);
    tag(q(".packages .pack"), .12);
    tag(q(".section .note"));
    tag(q(".team > *"), .15);
    tag(q(".faq"));
    tag(q(".split-copy"));
    q(".reviews .review").forEach(function (el, i) { tag([el], 0, (i < 3 ? i : i - 3) * .12); });
    tag(q(".cta-inner > *"), .15);
    tag(q("footer .wrap"));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    q(".rv").concat(q(".hero-photo,.cta-photo,.split-photo")).forEach(function (el) { io.observe(el); });
  })();

  /* ---------- WhatsApp chat ----------
     Quick-answer buttons show instant information.
     Anything the visitor types is handed to WhatsApp, so it really reaches Jules. */
  (function () {
    var fab = document.getElementById("waFab"), panel = document.getElementById("waPanel"), body = document.getElementById("waBody"),
        form = document.getElementById("waForm"), input = document.getElementById("waInput"), quick = document.getElementById("waQuick"),
        teaser = document.getElementById("waTeaser"), out = document.getElementById("waOut"),
        av = document.getElementById("waAv"), team = document.querySelector("#team .img img");
    if (!fab || !panel) return;

    var waBase = "https://wa.me/" + SETTINGS.whatsappNumber;
    out.href = waBase;
    if (team) { av.style.backgroundImage = "url(" + team.getAttribute("src") + ")"; av.style.backgroundSize = "170px auto"; av.style.backgroundPosition = "-30px -110px"; }

    var ANSWERS = {
      "Package prices": ["Our current specials: New Vehicle Protection from $699 (normally $2,360), Used Vehicle Restoration $1,750 and Sale Ready Detail $550.", "Those prices are for small and medium cars. Tell me what you drive below and I’ll give you an exact quote."],
      "Book a detail": ["I can usually fit you in within the week, and pick-up and drop-off is available.", "Type the day that suits you and your car below, and it’ll come straight through to me on WhatsApp."],
      "Ceramic or graphene?": ["Both give excellent protection against scratches and damage. Ceramic is silica-based, while graphene is a single layer of carbon, so it’s thinner, lighter and more flexible.", "On our packages I use graphene on the paintwork and wheels, and ceramic on the glass."]
    };

    var greeted = false, busy = false;
    function time() { return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
    function scroll() { body.scrollTop = body.scrollHeight; }
    function add(text, dir) {
      var m = document.createElement("div"); m.className = "wa-msg " + dir;
      var t = document.createElement("span"); t.textContent = text; m.appendChild(t);
      var meta = document.createElement("span"); meta.className = "wa-meta"; meta.textContent = time();
      m.appendChild(meta); body.appendChild(m); scroll(); return m;
    }
    function note(text) {
      var n = document.createElement("div"); n.className = "wa-note"; n.textContent = text; body.appendChild(n); scroll();
    }
    var queue = [];
    function reply(texts) {
      if (busy) { queue.push(texts); return; }
      busy = true; var i = 0;
      (function next() {
        if (i >= texts.length) { busy = false; if (queue.length) reply(queue.shift()); return; }
        var ty = document.createElement("div"); ty.className = "wa-typing"; ty.innerHTML = "<i></i><i></i><i></i>";
        body.appendChild(ty); scroll();
        setTimeout(function () { ty.remove(); add(texts[i++], "in"); setTimeout(next, 350); }, Math.min(1400, 500 + texts[i].length * 8));
      })();
    }
    function sendToWhatsApp(text) {
      text = (text || "").trim(); if (!text) return;
      add(text, "out");
      var url = waBase + "?text=" + encodeURIComponent(text);
      out.href = url;
      var win = window.open(url, "_blank");
      if (win) win.opener = null;
      note(win
        ? "Opening WhatsApp so your message reaches Jules. Press send there."
        : "Tap “Continue on WhatsApp” below to send this to Jules.");
    }
    function open() {
      panel.classList.add("open"); panel.removeAttribute("inert"); panel.setAttribute("aria-hidden", "false"); fab.setAttribute("aria-expanded", "true");
      fab.classList.remove("unread"); teaser.classList.remove("show");
      if (!greeted) { greeted = true; reply(["Hi, I’m Jules from Car Converters 👋", "Tap a question for a quick answer, or type a message and it’ll come straight to my WhatsApp."]); }
      setTimeout(function () { input.focus({ preventScroll: true }); }, 300);
    }
    function close() { panel.classList.remove("open"); panel.setAttribute("inert", ""); panel.setAttribute("aria-hidden", "true"); fab.setAttribute("aria-expanded", "false"); fab.focus({ preventScroll: true }); }

    fab.addEventListener("click", function () { panel.classList.contains("open") ? close() : open(); });
    document.getElementById("waClose").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) close(); });
    form.addEventListener("submit", function (e) { e.preventDefault(); sendToWhatsApp(input.value); input.value = ""; });
    quick.addEventListener("click", function (e) {
      var label = e.target.tagName === "BUTTON" && e.target.textContent;
      if (!label || !ANSWERS[label]) return;
      add(label, "out"); reply(ANSWERS[label]);
    });
    teaser.addEventListener("click", function (e) {
      if (e.target.classList.contains("x")) { e.stopPropagation(); teaser.classList.remove("show"); return; }
      open();
    });
    q("[data-chat]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); open(); }); });
    setTimeout(function () { if (!greeted) { teaser.classList.add("show"); fab.classList.add("unread"); } }, 6000);
  })();
})();
