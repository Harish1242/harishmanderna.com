(function () {
  var C = window.SITE_CONFIG || {};
  var mq = function (q) { return window.matchMedia(q).matches; };
  var reduce = mq("(prefers-reduced-motion: reduce)");
  var root = document.documentElement;
  root.classList.add("js");

  // Booking tiles (book.html)
  var tiles = document.getElementById("booking-tiles");
  if (tiles && C.booking) {
    tiles.innerHTML = C.booking.map(function (b, i) {
      return '<a class="tile reveal' + (i === 1 ? ' tile-feat' : '') + '" href="' + b.url + '" target="_blank" rel="noopener">' +
        '<span class="tile-min">' + b.minutes + ' min video call</span><span class="tile-price">' + b.price + '<small class="tile-vat">excluding VAT</small></span>' +
        '<span class="tile-title">' + b.title + '</span><span class="tile-desc">' + b.desc + '</span>' +
        '<span class="tile-cta">Pay &amp; book ' + b.minutes + ' minutes</span></a>';
    }).join("");
  }

  // Mobile menu with focus trap and Esc
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
  function setMenu(open) {
    btn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var f = nav.querySelector("a,button"); if (f) f.focus(); } else { btn.focus(); }
  }
  btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    var open = btn.getAttribute("aria-expanded") === "true";
    if (e.key === "Escape") {
      if (open) setMenu(false);
      document.querySelectorAll(".dd.open").forEach(function (d) { d.classList.remove("open"); d.querySelector(".dd-btn").setAttribute("aria-expanded", "false"); });
    }
    if (e.key === "Tab" && open) {
      var f = Array.prototype.filter.call(nav.querySelectorAll("a,button"), function (el) { return el.offsetParent !== null; });
      f.unshift(btn);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("resize", function () { if (!mq("(max-width: 1080px)") && nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; } });

  // Services dropdown: pin the panel under the Services control, including sticky/scrolled headers
  function placeDropdown(d) {
    if (mq("(max-width: 1080px)")) return;
    var panel = d.querySelector(".dd-panel");
    var anchor = d.getBoundingClientRect();
    var width = Math.min(560, window.innerWidth - 32);
    var left = Math.min(Math.max(16, anchor.right - width), window.innerWidth - width - 16);
    panel.style.setProperty("--dd-top", Math.round(anchor.bottom + 10) + "px");
    panel.style.setProperty("--dd-left", Math.round(left) + "px");
    d.style.setProperty("--dd-top", Math.round(anchor.bottom + 10) + "px");
    d.style.setProperty("--dd-left", Math.round(left) + "px");
  }
  function placeOpenDropdowns() {
    document.querySelectorAll(".dd").forEach(function (d) {
      if (d.classList.contains("open") || d.matches(":hover")) placeDropdown(d);
    });
  }
  document.querySelectorAll(".dd").forEach(function (d) {
    var b = d.querySelector(".dd-btn");
    b.addEventListener("click", function (e) { e.stopPropagation(); var o = !d.classList.contains("open"); d.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); if (o) placeDropdown(d); });
    d.addEventListener("mouseenter", function () { placeDropdown(d); });
    d.addEventListener("focusin", function () { placeDropdown(d); });
  });
  window.addEventListener("scroll", placeOpenDropdowns, { passive: true });
  window.addEventListener("resize", placeOpenDropdowns);
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".dd.open").forEach(function (d) { if (!d.contains(e.target)) { d.classList.remove("open"); d.querySelector(".dd-btn").setAttribute("aria-expanded", "false"); } });
  });

  // Header shadow
  var head = document.querySelector(".nav");
  var onScroll = function () { head.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Hero videos on home and inner pages
  var saveData = navigator.connection && navigator.connection.saveData;
  document.querySelectorAll(".hero-video").forEach(function (vid) {
    if (reduce || saveData || !mq("(min-width: 768px)")) { vid.remove(); return; }
    [["mp4", "video/mp4"], ["webm", "video/webm"]].forEach(function (t) {
      var src = vid.getAttribute("data-" + t[0]);
      if (!src) return;
      var s = document.createElement("source"); s.src = src; s.type = t[1]; vid.appendChild(s);
    });
    vid.muted = true;
    vid.addEventListener("playing", function () { vid.classList.add("on"); }, { once: true });
    vid.load();
    var visible = true;
    var host = vid.closest(".hero, .phero") || vid;
    var tryPlay = function () { if (visible && !document.hidden) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else { vid.pause(); } };
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; tryPlay(); }).observe(host);
    document.addEventListener("visibilitychange", tryPlay);
    tryPlay();
  });

  // Counters
  function count(el) {
    var end = +el.getAttribute("data-count"), t0 = null;
    function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  // SAAR Holdings motion: nav height, staggered reveals, scroll progress, hero parallax, card depth
  function navH() { if (head) root.style.setProperty("--navh", Math.round(head.getBoundingClientRect().height) + "px"); }
  navH(); window.addEventListener("resize", navH, { passive: true }); window.addEventListener("load", navH);

  var heads = Array.prototype.slice.call(document.querySelectorAll("main .sec-head, main .split > div:first-child:not(.reveal)"));
  heads.forEach(function (h) { if (!h.classList.contains("reveal")) h.classList.add("rv-head"); });
  document.querySelectorAll(".reveal").forEach(function (el) {
    var p = el.parentNode;
    var sibs = Array.prototype.filter.call(p.children, function (c) { return c.classList && c.classList.contains("reveal"); });
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty("--rv-d", Math.min(i, 8) * 60 + "ms");
  });

  var els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    heads.forEach(function (h) { h.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); e.target.querySelectorAll("[data-count]").forEach(count); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
    var ho = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ho.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });
    heads.forEach(function (h) { ho.observe(h); });
    setTimeout(function () {
      var vh = window.innerHeight;
      document.querySelectorAll(".reveal:not(.in),.rv-head:not(.in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add("in");
      });
    }, 2500);
  }
  window.addEventListener("beforeprint", function () { root.classList.add("rv-safe"); });

  if (head) {
    var prog = document.createElement("span");
    prog.className = "scroll-prog";
    prog.setAttribute("aria-hidden", "true");
    head.appendChild(prog);
    var media = document.querySelector(".hero .hero-media");
    var ticking = false;
    function frame() {
      ticking = false;
      var y = window.scrollY || root.scrollTop || 0;
      var max = root.scrollHeight - window.innerHeight;
      prog.style.setProperty("--sp", max > 0 ? Math.min(1, Math.max(0, y / max)).toFixed(4) : 0);
      if (media && !reduce && window.innerWidth >= 1024) {
        var h = media.parentNode.offsetHeight || window.innerHeight;
        var off = Math.min(y, h) * 0.18;
        media.style.transform = "translate3d(0," + off.toFixed(1) + "px,0) scale(" + (1 + Math.min(y, h) / h * 0.04).toFixed(4) + ")";
      } else if (media) media.style.transform = "";
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req, { passive: true });
    frame();
  }

  if (!reduce && mq("(hover: hover) and (pointer: fine)") && !document.body.classList.contains("page-doc")) {
    document.querySelectorAll(".card:not(.form), .tile, .ctr").forEach(function (c) {
      c.classList.add("sheen");
      var raf = 0, ev = null;
      c.addEventListener("pointerenter", function () { c.classList.add("sheen-on", "tilting"); });
      c.addEventListener("pointermove", function (e) {
        ev = e;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = c.getBoundingClientRect();
          var px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
          c.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          c.style.setProperty("--my", (py * 100).toFixed(1) + "%");
          var ry = ((px - .5) * 6).toFixed(2), rx = ((.5 - py) * 6).toFixed(2);
          c.style.transform = "perspective(1000px) rotateX(" + Math.max(-3, Math.min(3, rx)) + "deg) rotateY(" + Math.max(-3, Math.min(3, ry)) + "deg) translateY(-4px)";
        });
      });
      c.addEventListener("pointerleave", function () {
        c.classList.remove("sheen-on");
        c.style.transform = "";
        setTimeout(function () { c.classList.remove("tilting"); }, 300);
      });
    });
  }

  // Enquiry form: native POST to FormSubmit when FORM_ENDPOINT is set, so _next can redirect back to the site.
  var form = document.getElementById("enquiry-form");
  if (form) {
    var offerMap = { sprint: 1, sourcing: 2, operations: 3 };
    var offerKey = (location.search.match(/[?&]offer=([a-z]+)/) || [])[1];
    var interest = document.getElementById("interest");
    if (interest && offerKey && offerMap[offerKey]) interest.selectedIndex = offerMap[offerKey];
    var status = form.querySelector(".form-status");
    var endpoint = C.FORM_ENDPOINT;
    if (endpoint) form.setAttribute("action", endpoint);
    if (/[?&]enquiry=sent(?:&|#|$)/.test(location.search) && status) {
      status.textContent = "Thank you. I will reply within two working days.";
    }
    form.addEventListener("submit", function (e) {
      var honey = form.querySelector("[name='_honey']");
      if (honey && honey.value) { e.preventDefault(); return; }
      if (!form.checkValidity()) {
        e.preventDefault();
        status.textContent = "Please add your name, a valid email and a short message.";
        form.reportValidity();
        return;
      }
      if (endpoint) {
        status.textContent = "Sending...";
        return;
      }
      e.preventDefault();
      var d = new FormData(form);
      mailto(d);
    });
    var mailto = function (d) {
      var body = "Name: " + d.get("name") + "\nEmail: " + d.get("email") + "\nBased in: " + d.get("location") + "\nDeal size: " + d.get("size") + "\n\n" + d.get("message");
      window.location.href = "mailto:" + C.FALLBACK_EMAIL + "?subject=" + encodeURIComponent("Enquiry from harishmanderna.com") + "&body=" + encodeURIComponent(body);
      status.textContent = "Opening your email app, addressed to " + C.FALLBACK_EMAIL + ".";
    };
  }
  var yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
})();
