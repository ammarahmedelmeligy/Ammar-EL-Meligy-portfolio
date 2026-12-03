(function () {
  var C = window.CONFIG, $ = function (id) { return document.getElementById(id); };
  var lang = "en";
  try { lang = localStorage.getItem("lang") || C.site.defaultLang; } catch (e) { lang = C.site.defaultLang; }
  var lastFocus = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function t(o) { return o && typeof o === "object" ? (o[lang] || o.en || "") : o; }
  function U() { return C.ui[lang]; }
  function set(id, v) { $(id).textContent = v; }

  function links(el) {
    var h = "";
    C.social.forEach(function (s) { if (s.url) h += '<a class="btn" target="_blank" rel="noopener" href="' + esc(s.url) + '">' + esc(s.label) + "</a>"; });
    $(el).innerHTML = h;
  }

  function open(html, trigger) {
    lastFocus = trigger || document.activeElement;
    $("mb").innerHTML = html;
    $("modal").hidden = false;
    document.body.style.overflow = "hidden";
    $("mx").setAttribute("aria-label", U().close);
    $("mx").focus();
  }
  function close() {
    $("modal").hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function dl(pairs) {
    return "<dl>" + pairs.map(function (p) { return "<dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd>"; }).join("") + "</dl>";
  }

  function projectModal(p) {
    var u = U(), d = p.d[lang] || p.d.en, keys = ["overview", "objective", "role", "tech", "architecture", "features", "progress", "tests", "challenges"];
    var pairs = keys.filter(function (k) { return d[k]; }).map(function (k) { return [u[k], d[k]]; });
    if (!pairs.length) pairs = [[u.overview, u.soon]];
    var b = '<div class="row">';
    if (p.github) b += '<a class="btn" target="_blank" rel="noopener" href="' + esc(p.github) + '">' + u.github + "</a>";
    if (p.demo) b += '<a class="btn" target="_blank" rel="noopener" href="' + esc(p.demo) + '">' + u.demo + "</a>";
    b += "</div>";
    open('<h4 id="mt">' + esc(t(p.name)) + "</h4>" + dl(pairs) + b);
  }
  function skillModal(s) {
    var u = U(), h = '<h4 id="mt">' + esc(t(s.title)) + "</h4>" + (s.note ? "<p>" + esc(t(s.note)) + "</p>" : "") + '<div class="row">';
    s.items.forEach(function (i) { h += '<span class="chip">' + esc(i.n) + (i.level ? " · " + esc(t(i.level)) : "") + "</span>"; });
    open(h + "</div>");
  }
  function infoModal(title, text, meta, url) {
    open('<h4 id="mt">' + esc(title) + "</h4>" + (meta ? "<p><b>" + esc(meta) + "</b></p>" : "") + "<p>" + esc(text) + "</p>" + (url ? '<div class="row"><a class="btn" target="_blank" rel="noopener" href="' + esc(url) + '">Verify</a></div>' : ""));
  }

  function card(cls, html, fn) {
    var b = document.createElement("button");
    b.className = "card " + (cls || ""); b.innerHTML = html;
    b.addEventListener("click", function () { fn(b); });
    return b;
  }
  function fill(id, arr, mk) { var el = $(id); el.innerHTML = ""; arr.forEach(function (x, i) { el.appendChild(mk(x, i)); }); }

  function render() {
    var u = U(), c = C.contact;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("lang").textContent = lang === "ar" ? "English" : "العربية";
    document.title = t(C.name) + " — Portfolio";
    $("me").alt = u.portrait;
    $("menu").innerHTML = [["top", "Home"], ["about", u.about], ["skills", u.skills], ["projects", u.projects], ["skills", u.exp], ["skills", u.edu], ["contact", u.contact]]
      .map(function (m) { return '<a href="#' + m[0] + '">' + esc(m[1]) + "</a>"; }).join("");
    $("menu").firstChild.textContent = lang === "ar" ? "الرئيسية" : "Home";
    set("hello", u.hello); set("name", t(C.name)); set("intro", t(C.intro)); set("avail", t(C.available)); set("headline", t(C.headline));
    var r = C.role[lang]; $("role").innerHTML = esc(r[0]) + "<em>" + esc(r[1]) + "</em>";
    $("cv").textContent = u.dl; $("cv").href = c.cv || "#"; if (!c.cv) $("cv").onclick = function (e) { e.preventDefault(); infoModal(u.dl, u.soon); };
    $("cm").textContent = u.cm;
    links("heroSocial"); links("fsocial");

    fill("stats-grid", C.stats, function (s) {
      return card("", '<span class="n">' + (s.value == null ? "—" : esc(s.value)) + "</span><small>" + esc(t(s.label)) + "</small>", function (b) { infoModal(t(s.label), t(s.source), u.source); lastFocus = b; });
    });

    set("projT", u.sel);
    fill("projects-grid", C.projects, function (p) {
      var st = p.status ? '<span class="badge">' + esc(t(p.status)) + "</span>" : "";
      return card("pc", st + '<div class="art">' + esc(t(p.name)) + '</div><div class="meta"><b>' + esc(t(p.name)) + "</b><small>" + esc(t(p.sub) || "") + "</small></div>", function (b) { projectModal(p); lastFocus = b; });
    });

    set("aboutT", u.about); $("aboutBtn").innerHTML = "<p>" + esc(t(C.about).slice(0, 220)) + "…</p>";
    $("aboutBtn").onclick = function () { infoModal(u.about, t(C.about)); };

    set("eduT", u.eduT); set("skillT", u.skills); set("expT", u.expT);
    function tl(x) { return card("", "<b>" + esc(t(x.title)) + "</b><small>" + esc(x.date) + "</small>", function (b) { infoModal(t(x.title), t(x.text), x.date, x.url); lastFocus = b; }); }
    fill("edu-list", C.education, tl); fill("exp-list", C.experience, tl);
    $("skills-grid").innerHTML = "";
    C.skills.forEach(function (s) { var b = document.createElement("button"); b.className = "chip"; b.textContent = t(s.title); b.onclick = function () { skillModal(s); lastFocus = b; }; $("skills-grid").appendChild(b); });

    set("procT", u.procT);
    $("proc").innerHTML = C.process.map(function (p) { var x = p[lang]; return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("");
    set("quote", "“" + t(C.quote) + "”");

    set("workT", u.work); set("workP", t(C.intro)); set("avail2", t(C.available)); $("avail2").href = c.whatsapp;
    var cg = $("contact-grid"); cg.innerHTML = "";
    [["@", c.email, c.emailLabel], ["IG", C.social[0].url, C.social[0].handle], ["☎", c.whatsapp, c.whatsappLabel + " (" + u.wa + ")"], ["☎", c.phone, c.phoneLabel + " (" + u.call + ")"], ["⌖", "", t(c.location)], C.social[2].url ? ["in", C.social[2].url, C.social[2].handle] : null].filter(Boolean).forEach(function (x) {
      var a = document.createElement(x[1] ? "a" : "button");
      a.innerHTML = "<i>" + x[0] + "</i><span>" + esc(x[2]) + "</span>";
      if (x[1]) { a.href = x[1]; if (x[1].indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; } }
      else if (x[0] !== "⌖") a.onclick = function () { infoModal(x[2], u.soon); };
      cg.appendChild(a);
    });
    set("fname", t(C.name)); set("closing", u.closing); set("up", u.up); set("yr", new Date().getFullYear());
  }

  $("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    close(); render();
  });
  $("mx").addEventListener("click", close);
  $("modal").addEventListener("click", function (e) { if (e.target === $("modal")) close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("modal").hidden) close();
    if (e.key === "Tab" && !$("modal").hidden) {
      var f = $("modal").querySelectorAll("a,button"); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  render();
})();
