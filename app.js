(function () {
  var L = window.GD, M = document.getElementById("main"), Q = document.getElementById("q");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var size = function (n) { return n > 1e6 ? (n / 1e6).toFixed(2) + " MB" : Math.round(n / 1e3) + " KB"; };
  var last = function (l) { return l.builds[l.builds.length - 1]; };
  var byId = function (id) { return L.filter(function (l) { return l.id === id; })[0]; };
  var nBuilds = L.reduce(function (n, l) { return n + l.builds.length; }, 0);

  function art(l, big) {
    var c = l.c, s = (l.id.length * 37) % 5, spikes = "";
    for (var i = 0; i < 3 + (s % 3); i++) { var x = 250 + i * 22 + s * 14; spikes += '<path d="M' + x + ' 170l11-30 11 30z" fill="' + c[2] + '"/>'; }
    return '<svg class="art" viewBox="0 0 460 215" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(l.name) + '">' +
      '<rect width="460" height="215" fill="' + c[0] + '"/><rect y="170" width="460" height="45" fill="' + c[1] + '"/>' +
      '<rect y="168" width="460" height="3" fill="' + c[2] + '" opacity=".7"/>' +
      '<rect x="' + (90 + s * 9) + '" y="130" width="40" height="40" fill="' + c[2] + '" stroke="#000" stroke-opacity=".4" stroke-width="3"/>' +
      '<rect x="' + (104 + s * 9) + '" y="142" width="8" height="8" fill="' + c[0] + '"/><rect x="' + (118 + s * 9) + '" y="142" width="8" height="8" fill="' + c[0] + '"/>' +
      '<rect x="' + (170 + s * 6) + '" y="140" width="30" height="30" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="2"/>' + spikes +
      '<text x="30" y="40" font-family="Arial,sans-serif" font-weight="700" font-size="17" fill="#fff" opacity=".92">' + esc(l.name.replace("Geometry Dash ", "")) + '</text>' +
      '<text x="30" y="58" font-family="Arial,sans-serif" font-size="11" fill="' + c[2] + '">GEOMETRY DASH</text></svg>';
  }
  var tags = function (l) { return '<div class="tags">' + l.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>"; };
  var dl = function (b, cls) { return '<a class="btn ' + (cls || "b") + '" href="builds/' + b.file + '" download="' + b.file + '">Download</a>'; };
  var play = function (l, b, cls) { return '<a class="btn ' + (cls || "g") + '" href="#/play/' + l.id + "/" + b.v + '">Play now</a>'; };
  var label = function (b) { return "Patch " + b.v + (b.t ? " \u00b7 " + esc(b.t) : ""); };

  function row(l) {
    var b = last(l);
    return '<div class="row"><a class="th" href="#/g/' + l.id + '">' + art(l) + '</a><div class="nm"><a href="#/g/' + l.id + '"><b>' + esc(l.name) + "</b></a><small>" + label(b) + " \u00b7 " + l.builds.length + (l.builds.length > 1 ? " patches" : " build") + "</small>" + tags(l) + '</div><div class="pt">' + size(b.size) + "</div>" + play(l, b, "g btn sm") + " " + dl(b, "s btn sm") + "</div>";
  }

  function store() {
    var f = L.slice().sort(function (a, b) { return b.builds.length - a.builds.length; }).slice(0, 5), cur = 0;
    var h = '<h2 class="sec">Featured &amp; recommended</h2><div class="feat"><a class="hero" id="hero"></a><div class="fl">' +
      f.map(function (l, i) { return '<button data-i="' + i + '"><b>' + esc(l.name) + "</b><small>" + label(last(l)) + "</small></button>"; }).join("") + "</div></div>" +
      '<h2 class="sec">All builds <span style="color:var(--mut)" id="cnt"></span></h2><div class="rows" id="list"></div>';
    M.innerHTML = h;
    function show(i) {
      var l = f[i], b = last(l); cur = i;
      var hero = $("#hero"); hero.href = "#/g/" + l.id;
      hero.innerHTML = art(l) + '<div class="cap"><b>' + esc(l.name) + "</b><span>" + esc(l.desc) + "</span></div>";
      [].forEach.call(M.querySelectorAll(".fl button"), function (x, j) { x.className = j === i ? "on" : ""; });
    }
    [].forEach.call(M.querySelectorAll(".fl button"), function (x) { x.onmouseenter = x.onclick = function () { show(+x.dataset.i); }; });
    show(0);
    filter();
  }
  function filter() {
    var list = $("#list"); if (!list) return;
    var q = Q.value.trim().toLowerCase();
    var r = L.filter(function (l) { return !q || (l.name + " " + l.tags.join(" ") + " " + l.desc).toLowerCase().indexOf(q) > -1; });
    list.innerHTML = r.length ? r.map(row).join("") : '<div class="box">Nothing matches that search.</div>';
    $("#cnt").textContent = "(" + r.length + " of " + L.length + ")";
  }
  Q.oninput = function () { if (location.hash && location.hash !== "#/") location.hash = "#/"; else filter(); };

  function notes(l, b) {
    return '<div class="news"><h4>' + label(b) + '<em>' + size(b.size) + '</em></h4><ul>' + b.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
      (b.orig.length > 1 ? '<div class="meta">Identical copies in the archive: ' + b.orig.map(esc).join(", ") + "</div>" : '<div class="meta">Archive file: ' + esc(b.orig[0]) + "</div>") + "</div>";
  }

  function game(id) {
    var l = byId(id); if (!l) return nf();
    var b = last(l), hist = l.builds.slice().reverse();
    M.innerHTML = '<div class="crumb"><a href="#/">All builds</a> &gt; ' + esc(l.name) + '</div><h1 class="t">' + esc(l.name) + "</h1>" +
      '<div class="app"><div class="cp">' + art(l) + '</div><div class="side"><p>' + esc(l.desc) + '</p><dl class="kv"><dt>Latest:</dt><dd>' + label(b) + "</dd><dt>Patches:</dt><dd>" + l.builds.length + "</dd><dt>Size:</dt><dd>" + size(b.size) + "</dd><dt>Needs:</dt><dd>A modern browser and an internet connection</dd></dl>" + tags(l) + "</div></div>" +
      '<div class="buy"><h3>Play ' + esc(l.name) + "</h3>" + play(l, b) + " " + dl(b) + "</div>" +
      '<h2 class="sec">Patch notes</h2>' + hist.map(function (x) { return notes(l, x); }).join("") +
      '<h2 class="sec">Files</h2>' + table(hist.map(function (x) { return [l, x]; }), true);
  }

  function table(rows, noName) {
    return '<table><thead><tr>' + (noName ? "" : "<th>Game</th>") + '<th>Patch</th><th class="m">File</th><th class="r">Size</th><th class="m">SHA-256</th><th class="r"></th></tr></thead><tbody>' +
      rows.map(function (p) {
        var l = p[0], b = p[1];
        return "<tr>" + (noName ? "" : '<td><a href="#/g/' + l.id + '">' + esc(l.name.replace("Geometry Dash ", "")) + "</a></td>") + "<td>" + label(b) + '</td><td class="m">' + b.file + '</td><td class="r">' + size(b.size) + '</td><td class="m" title="' + b.sha + '">' + b.sha.slice(0, 12) + '\u2026</td><td class="r">' + play(l, b, "g btn sm") + " " + dl(b, "b btn sm") + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  function chips(cur, base) {
    return '<div class="chips"><a href="' + base + '"' + (!cur ? ' class="on"' : "") + ">All</a>" + L.map(function (l) { return '<a href="' + base + "/" + l.id + '"' + (cur === l.id ? ' class="on"' : "") + ">" + esc(l.name.replace("Geometry Dash ", "")) + "</a>"; }).join("") + "</div>";
  }
  function downloads(id) {
    var rows = []; L.forEach(function (l) { if (!id || id === l.id) l.builds.slice().reverse().forEach(function (b) { rows.push([l, b]); }); });
    M.innerHTML = '<h1 class="t">Downloads</h1><div class="box"><p>Each build is a single <code>.html</code> file. Save it anywhere and open it in a browser. The game files load online from the host named inside the file, so you need a connection the first time you play.</p></div>' + chips(id, "#/downloads") + table(rows);
  }
  function patches(id) {
    var h = '<h1 class="t">Patch notes</h1>' + chips(id, "#/patches");
    L.forEach(function (l) { if (!id || id === l.id) h += '<h2 class="sec"><a href="#/g/' + l.id + '">' + esc(l.name) + "</a></h2>" + l.builds.slice().reverse().map(function (b) { return notes(l, b); }).join(""); });
    M.innerHTML = h;
  }

  function player(id, v) {
    var l = byId(id), b = l && l.builds.filter(function (x) { return x.v === v; })[0] || (l && last(l)); if (!l) return nf();
    M.innerHTML = '<div class="crumb"><a href="#/">All builds</a> &gt; <a href="#/g/' + l.id + '">' + esc(l.name) + '</a> &gt; Play</div>' +
      '<div class="pbar"><b>' + esc(l.name) + '</b><select id="ver" aria-label="Patch">' + l.builds.slice().reverse().map(function (x) { return '<option value="' + x.v + '"' + (x === b ? " selected" : "") + ">" + label(x).replace("&middot;", "-") + "</option>"; }).join("") +
      '</select><button class="btn s sm" id="rl">Reload</button><a class="btn s sm" target="_blank" rel="noopener" href="builds/' + b.file + '">New tab</a><button class="btn g sm" id="fs">Fullscreen</button>' + dl(b, "b btn sm") + "</div>" +
      '<div class="pl"><iframe id="fr" src="builds/' + b.file + '" title="' + esc(l.name) + '" allow="fullscreen; autoplay; gamepad; clipboard-write; web-share" allowfullscreen></iframe></div>' +
      '<div class="note">Click inside the game to give it keyboard focus. If audio is silent, click once first; browsers block sound until you interact.</div>' +
      '<h2 class="sec">What changed in this patch</h2>' + notes(l, b);
    $("#ver").onchange = function () { location.hash = "#/play/" + l.id + "/" + this.value; };
    $("#rl").onclick = function () { $("#fr").src = "builds/" + b.file; };
    $("#fs").onclick = function () { var f = $("#fr"); (f.requestFullscreen || f.webkitRequestFullscreen || function () {}).call(f); f.focus(); };
  }

  function about() {
    M.innerHTML = '<h1 class="t">About this archive</h1><div class="box"><p>This is an unofficial archive of ' + nBuilds + " browser builds of Geometry Dash across " + L.length + " lines. Patch numbers here are sequential per line, assigned by this archive. Original file names are listed on every patch.</p><p>Geometry Dash is made by RobTop Games. This site is not affiliated with or endorsed by RobTop. If you like the game, buy the official version.</p><p>The builds are single files that fetch game data from third-party hosts, and some include proxy lists for online features. Only enter account details into a build you trust.</p></div>" +
      '<h2 class="sec">Hosting</h2><div class="box"><p>This is a static site. Upload the folder to GitHub Pages, Cloudflare Pages or Netlify as it is. No build step is needed.</p><p>To change names, notes or ordering, edit <code>tools/build.py</code> and run it, or edit <code>data.js</code> directly.</p></div>';
  }
  function nf() { M.innerHTML = '<h1 class="t">Not found</h1><div class="box"><a href="#/">Back to the store</a></div>'; }

  function route() {
    var p = (location.hash || "#/").slice(2).split("/"), r = p[0] || "";
    [].forEach.call(document.querySelectorAll(".bar nav a"), function (a) { a.className = a.dataset.r === (r === "g" || r === "play" ? "" : r) ? "on" : ""; });
    if (r === "") store(); else if (r === "g") game(p[1]); else if (r === "play") player(p[1], p[2]);
    else if (r === "downloads") downloads(p[1]); else if (r === "patches") patches(p[1]); else if (r === "about") about(); else nf();
    document.title = (M.querySelector("h1") ? M.querySelector("h1").textContent + " \u2013 " : "") + "GD Archive";
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route); route();
})();
