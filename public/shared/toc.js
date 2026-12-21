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
    var subs = [].slice.call(target.querySelectorAll("[data-toc]")).map(function (e) {
      e.classList.add("toc-target");
      return { el: e, id: e.id, tab: e.getAttribute("data-tab"), text: e.getAttribute("data-toc"), group: e.getAttribute("data-group") };
    });
    return { id: target.id, el: target, text: h.textContent.replace(/\s+/g, " ").trim(), subs: subs };
  });

  var nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "페이지 목차");
  var accent = s.getAttribute("data-accent");
  if (accent) nav.style.setProperty("--c", accent);
  nav.innerHTML =
    '<button type="button" class="toc-btn" aria-expanded="false">☰ 목차</button>' +
    '<div class="toc-panel"><a class="toc-home" href="../">← 메인으로</a><p class="toc-title">목차</p><ol>' +
    items.map(function (it, i) {
      var n = i < 9 ? "0" + (i + 1) : String(i + 1);
      var t = it.text.replace(/^\d+\s*/, "");
      var sub = it.subs.length
        ? '<ol class="toc-sub">' + it.subs.map(function (x, k) { var gl = x.group && (k === 0 || it.subs[k - 1].group !== x.group) ? '<li class="toc-group" aria-hidden="true">' + x.group + "</li>" : ""; return gl + '<li><a href="#' + x.id + '" class="toc-sublink"><span></span></a></li>'; }).join("") + "</ol>"
        : "";
      return "<li" + (sub ? ' class="has-sub"' : "") + '><a href="#' + it.id + '" class="toc-main"><i>' + n + "</i><span></span></a>" + sub + "</li>";
    }).join("") +
    "</ol></div>";
  var links = [].slice.call(nav.querySelectorAll("a.toc-main"));
  links.forEach(function (a, i) { a.lastChild.textContent = items[i].text.replace(/^\d+\s*/, ""); });
  var subLinks = [];
  items.forEach(function (it, i) {
    var ls = [].slice.call(links[i].parentNode.querySelectorAll("a.toc-sublink"));
    ls.forEach(function (a, j) { a.lastChild.textContent = it.subs[j].text; if (it.subs[j].group) a.setAttribute("aria-label", it.subs[j].group + " " + it.subs[j].text); subLinks.push({ a: a, sub: it.subs[j], parent: i }); });
  });

  var home = document.createElement("a");
  home.className = "home-pill";
  home.href = "../";
  home.textContent = "← 메인으로";
  document.body.insertBefore(home, document.body.firstChild);
  // 목차는 화면에 고정(position: fixed)이라 DOM 위치가 화면에 영향이 없습니다.
  // 키보드·스크린리더 순서가 본문보다 앞서도록 맨 앞에 두고, '본문으로 건너뛰기' 링크를 함께 둡니다.
  document.body.insertBefore(nav, home.nextSibling);
  var main = document.querySelector("main") || document.body;
  if (!main.id) main.id = "main-content";
  main.setAttribute("tabindex", "-1");
  var skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#" + main.id;
  skip.textContent = "본문으로 건너뛰기";
  document.body.insertBefore(skip, document.body.firstChild);

  var btn = nav.querySelector(".toc-btn");
  function setOpen(v) { nav.classList.toggle("open", v); btn.setAttribute("aria-expanded", v); }
  btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  // 지연 로딩 이미지가 뒤늦게 로드되면 높이가 바뀌어 위치가 두 번 움직입니다.
  // 이동하기 전에 대상 탭의 이미지를 먼저 모두 불러옵니다.
  function loadImages(root) {
    var imgs = [].slice.call(root.querySelectorAll("img"));
    imgs.forEach(function (im) { if (im.loading === "lazy") im.loading = "eager"; });
    var waits = imgs.filter(function (im) { return !im.complete; }).map(function (im) {
      return new Promise(function (res) { im.addEventListener("load", res, { once: true }); im.addEventListener("error", res, { once: true }); });
    });
    if (!waits.length) return Promise.resolve();
    return Promise.race([Promise.all(waits), new Promise(function (res) { setTimeout(res, 2500); })]);
  }
  // 페이지 끝 근처 항목은 맨 위까지 올라오지 못해, 직접 누른 항목을 사용자가 스크롤하기 전까지 선택 상태로 고정합니다.
  var pinned = null;
  // 대분류 항목을 직접 누르면 부드럽게 스크롤되는 동안 지나가는 섹션을 따라 하위 메뉴가 닫혔다 열리지 않도록,
  // 도착할 때까지 누른 항목을 현재 항목으로 고정합니다.
  var pinnedMain = null, pinTimer = 0, fixTimer = 0; // fixTimer: 도착 위치 보정(사용자가 스크롤하면 취소)
  function releaseMain() { clearTimeout(pinTimer); window.removeEventListener("scrollend", releaseMain); if (pinnedMain !== null) { pinnedMain = null; update(); } }
  function goSub(sub, instant) {
    pinned = sub;
    loadImages(sub.el.parentNode).then(function () {
      // 탭이 바뀌면 문서 높이가 달라져 현재 위치가 엉뚱한 곳(아래쪽 다른 섹션)이 될 수 있으므로,
      // 탭을 바꾼 경우에는 부드럽게 스크롤하지 않고 곧바로 대상 위치로 이동합니다.
      var switched = false;
      if (sub.tab) {
        var r = document.getElementById(sub.tab);
        if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); switched = true; }
      }
      function scrollTo(behavior) { sub.el.scrollIntoView({ behavior: behavior, block: "start" }); }
      if (switched) scrollTo("instant");
      requestAnimationFrame(function () {
        scrollTo(instant || switched ? "instant" : "smooth");
        if (history.replaceState) history.replaceState(null, "", "#" + sub.id);
        clearTimeout(fixTimer);
        fixTimer = setTimeout(function () {
          if (Math.abs(sub.el.getBoundingClientRect().top - (parseFloat(getComputedStyle(sub.el).scrollMarginTop) || 24)) > 40) scrollTo("auto");
          update();
        }, instant ? 400 : 900);
      });
    });
  }
  // 페이지가 한가할 때 하위 항목의 이미지를 미리 받아 둡니다.
  if (subLinks.length) {
    var warm = function () { subLinks.forEach(function (o) { loadImages(o.sub.el.parentNode); }); };
    if ("requestIdleCallback" in window) window.addEventListener("load", function () { requestIdleCallback(warm, { timeout: 4000 }); });
    else window.addEventListener("load", function () { setTimeout(warm, 1500); });
  }
  links.forEach(function (a, i) {
    a.addEventListener("click", function () {
      // 앞서 하위 항목을 눌러 고정돼 있던 선택을 풀어야 대분류 항목이 선택 상태로 바뀝니다.
      pinned = null;
      clearTimeout(pinTimer);
      window.removeEventListener("scrollend", releaseMain);
      pinnedMain = i;
      update();
      if ("onscrollend" in window) window.addEventListener("scrollend", releaseMain, { once: true });
      pinTimer = setTimeout(releaseMain, 1800);
      // 지연 로딩 이미지 때문에 도착 위치가 어긋나면 한 번 바로잡습니다.
      clearTimeout(fixTimer);
      fixTimer = setTimeout(function () {
        var t = items[i].el;
        if (Math.abs(t.getBoundingClientRect().top - (parseFloat(getComputedStyle(t).scrollMarginTop) || 24)) > 40) t.scrollIntoView({ behavior: "instant", block: "start" });
        update();
      }, 1500);
    });
  });
  subLinks.forEach(function (o) {
    o.a.addEventListener("click", function (e) { e.preventDefault(); goSub(o.sub); setOpen(false); });
  });
  nav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) setOpen(false); });
  // 주소에 #fig-… 가 있으면 해당 탭을 열고 이동
  var hashSub = subLinks.filter(function (o) { return "#" + o.sub.id === location.hash; })[0];
  if (hashSub) {
    var jump = function () { goSub(hashSub.sub, true); };
    if (document.readyState === "complete") jump(); else window.addEventListener("load", jump);
  }
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  var ticking = false;
  function update() {
    ticking = false;
    var cur = 0;
    for (var i = 0; i < items.length; i++) { if (items[i].el.getBoundingClientRect().top <= 140) cur = i; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = items.length - 1;
    if (pinnedMain !== null) cur = pinnedMain;
    if (pinned) { for (var j = 0; j < subLinks.length; j++) { if (subLinks[j].sub === pinned) cur = subLinks[j].parent; } }
    links.forEach(function (a, i) { a.classList.toggle("on", i === cur); a.parentNode.classList.toggle("open-sub", i === cur); });
    var curSub = null;
    subLinks.forEach(function (o) {
      if (o.parent === cur && o.sub.el.offsetParent !== null && o.sub.el.getBoundingClientRect().top <= 140) curSub = o;
    });
    if (pinned) curSub = subLinks.filter(function (o) { return o.sub === pinned; })[0] || curSub;
    subLinks.forEach(function (o) { o.a.classList.toggle("on", o === curSub); });
  }
  // 사용자가 직접 스크롤하면 고정을 풀고 위치에 맞춰 다시 표시합니다.
  function unpin() { clearTimeout(fixTimer); releaseMain(); if (pinned) { pinned = null; update(); } }
  window.addEventListener("wheel", unpin, { passive: true });
  window.addEventListener("touchmove", unpin, { passive: true });
  window.addEventListener("keydown", function (e) { if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].indexOf(e.key) !== -1) unpin(); });
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
