/* 상세 페이지 목차 자동 생성: <script src="../shared/toc.js" data-sel="제목 선택자" data-accent="#색" defer> */
(function () {
  var s = document.currentScript;
  if (!s) return;
  var heads = [].slice.call(document.querySelectorAll(s.getAttribute("data-sel") || "h2"));
  if (heads.length < 2) return;

  var items = heads.map(function (h, i) {
    var target = h.closest("section") || h;
    if (!target.id) target.id = "sec-" + (i + 1);
    target.classList.add("toc-target");
    return { id: target.id, el: target, text: h.textContent.replace(/\s+/g, " ").trim() };
  });

  var nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "페이지 목차");
  var accent = s.getAttribute("data-accent");
  if (accent) nav.style.setProperty("--c", accent);
  nav.innerHTML =
    '<button type="button" class="toc-btn" aria-expanded="false">☰ 목차</button>' +
    '<div class="toc-panel"><p class="toc-title">목차</p><ol>' +
    items.map(function (it, i) {
      var n = i < 9 ? "0" + (i + 1) : String(i + 1);
      var t = it.text.replace(/^\d+\s*/, "");
      return '<li><a href="#' + it.id + '"><i>' + n + "</i><span></span></a></li>";
    }).join("") +
    "</ol></div>";
  var links = [].slice.call(nav.querySelectorAll("a"));
  links.forEach(function (a, i) { a.lastChild.textContent = items[i].text.replace(/^\d+\s*/, ""); });
  document.body.appendChild(nav);

  var btn = nav.querySelector(".toc-btn");
  function setOpen(v) { nav.classList.toggle("open", v); btn.setAttribute("aria-expanded", v); }
  btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  var ticking = false;
  function update() {
    ticking = false;
    var cur = 0;
    for (var i = 0; i < items.length; i++) { if (items[i].el.getBoundingClientRect().top <= 140) cur = i; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items.length - 1;
    links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
