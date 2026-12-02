(function () {
  var cfg = window.SITE_CONFIG || {};
  var photos = cfg.photos || [];
  var delay = (cfg.secondsPerPhoto || 6) * 1000;

  // ----- Text -----
  if (cfg.hashtag) {
    document.getElementById("hashtag").textContent = cfg.hashtag;
    document.title = cfg.hashtag;
  }
  if (cfg.tagline) {
    var t = document.getElementById("tagline");
    t.textContent = cfg.tagline;
    t.hidden = false;
  }

  // ----- Slides -----
  var stage = document.getElementById("slideshow");
  var slides = photos.map(function (src, i) {
    var slide = document.createElement("div");
    slide.className = "slide";

    var back = document.createElement("div");
    back.className = "backdrop";
    back.style.backgroundImage = 'url("' + src + '")';

    var img = document.createElement("img");
    img.src = src;
    img.alt = "Cat photo " + (i + 1) + " of " + photos.length;
    if (i > 1) img.loading = "lazy";

    slide.appendChild(back);
    slide.appendChild(img);
    stage.appendChild(slide);
    return slide;
  });

  var current = 0;
  var timer = null;
  var paused = false;

  function show(n) {
    if (!slides.length) return;
    slides[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current].classList.add("active");
  }
  function start() { stop(); if (!paused) timer = setInterval(function () { show(current + 1); }, delay); }
  function stop() { clearInterval(timer); timer = null; }

  show(0);
  start();

  // Pause button, arrow keys, space bar
  var btn = document.getElementById("pause");
  function togglePause() {
    paused = !paused;
    btn.textContent = paused ? "▶" : "❚❚";
    btn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    paused ? stop() : start();
  }
  btn.addEventListener("click", togglePause);
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(current + 1); start(); }
    else if (e.key === "ArrowLeft") { show(current - 1); start(); }
    else if (e.key === " ") { e.preventDefault(); togglePause(); }
  });

  // Don't advance while the tab is hidden
  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });

  // ----- Visitor counter (GoatCounter) -----
  var code = (cfg.goatcounterCode || "").trim();
  if (!code) return;
  var base = "https://" + code + ".goatcounter.com";

  // Record this visit
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", base + "/count");
  document.head.appendChild(s);

  // Show the running total of unique visitors
  fetch(base + "/counter/TOTAL.json")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      document.getElementById("counter-number").textContent = data.count;
      document.getElementById("counter").hidden = false;
    })
    .catch(function () { /* counter stays hidden if unavailable */ });
})();
