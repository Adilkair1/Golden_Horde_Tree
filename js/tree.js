(function () {
  "use strict";

  var PEOPLE = window.PEOPLE, EXTRA = window.EXTRA_LINKS, SOURCES = window.SOURCES,
      BRANCHES = window.BRANCHES, REGIONS = window.REGIONS, CITIES = window.CITIES, LAND = window.WORLD_LAND;
  var byId = {}; PEOPLE.forEach(function (p) { byId[p.id] = p; });
  var children = {}; PEOPLE.forEach(function (p) { if (p.parent) { (children[p.parent] = children[p.parent] || []).push(p.id); } });
  var $ = function (id) { return document.getElementById(id); };

  // ---------- layout ----------
  var rows = [{ id: "__root", parent: null }].concat(PEOPLE.map(function (p) {
    return { id: p.id, parent: p.parent || "__root" };
  }));
  var root = d3.stratify().id(function (d) { return d.id; }).parentId(function (d) { return d.parent; })(rows);
  d3.tree().nodeSize([104, 1]).separation(function (a, b) { return a.parent === b.parent ? 1 : 1.2; })(root);

  var years = PEOPLE.map(function (p) { return p.year; });
  var yMin = Math.min.apply(null, years) - 15, yMax = Math.max.apply(null, years) + 20;
  var PX_PER_YEAR = 3.4, LATE_FROM = 1550, LATE_PX = 1.9; // time is squeezed after 1550
  function yOf(year) {
    return (Math.min(year, LATE_FROM) - yMin) * PX_PER_YEAR + Math.max(0, year - LATE_FROM) * LATE_PX;
  }
  var pos = {};
  root.descendants().forEach(function (n) {
    if (n.id === "__root") return;
    pos[n.id] = { x: n.x, y: yOf(byId[n.id].year) };
  });

  // ---------- svg ----------
  var svg = d3.select("#tree");
  var gAll = svg.append("g");
  var gBands = gAll.append("g"), gEdges = gAll.append("g"), gExtra = gAll.append("g"), gNodes = gAll.append("g");

  var xs = Object.keys(pos).map(function (k) { return pos[k].x; });
  var xMin = Math.min.apply(null, xs) - 90, xMax = Math.max.apply(null, xs) + 90;

  for (var c = Math.ceil(yMin / 50) * 50; c <= yMax; c += 50) {
    gBands.append("line").attr("class", "band").attr("x1", xMin - 60).attr("x2", xMax + 60).attr("y1", yOf(c)).attr("y2", yOf(c));
    gBands.append("text").attr("class", "band-label").attr("x", xMin - 54).attr("y", yOf(c) - 4).text(c);
  }

  var linkGen = d3.linkVertical().x(function (d) { return d.x; }).y(function (d) { return d.y; });
  var edges = [];
  PEOPLE.forEach(function (p) { if (p.parent) edges.push({ a: p.parent, b: p.id, kind: p.ptype || "descent" }); });
  var edgeSel = gEdges.selectAll("path").data(edges).enter().append("path")
    .attr("class", function (e) { return "edge " + (e.kind === "descent" ? "" : e.kind); })
    .attr("d", function (e) { return linkGen({ source: pos[e.a], target: pos[e.b] }); });

  var extraSel = gExtra.selectAll("path").data(EXTRA).enter().append("path")
    .attr("class", function (e) { return "extra " + e.type; })
    .attr("d", function (e) {
      var a = pos[e.from], b = pos[e.to];
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var off = Math.min(70, len * 0.22);
      var cx = mx + (-dy / len) * off, cy = my + (dx / len) * off;
      e._lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
      e._ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
      return "M" + a.x + "," + a.y + " Q" + cx + "," + cy + " " + b.x + "," + b.y;
    });
  var extraLbl = gExtra.selectAll("text").data(EXTRA).enter().append("text")
    .attr("class", "extra-label").attr("text-anchor", "middle")
    .attr("x", function (e) { return e._lx; }).attr("y", function (e) { return e._ly; })
    .text(function (e) { return e.label; });

  var nodeSel = gNodes.selectAll("g").data(PEOPLE).enter().append("g")
    .attr("class", "node")
    .attr("transform", function (p) { return "translate(" + pos[p.id].x + "," + pos[p.id].y + ")"; })
    .attr("tabindex", 0).attr("role", "button")
    .attr("aria-label", function (p) { return p.name + ", " + p.years; })
    .on("click", function (ev, p) { showPerson(p.id); })
    .on("keydown", function (ev, p) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); showPerson(p.id); } });
  nodeSel.append("circle").attr("r", function (p) { return p.id === "chinggis" || p.id === "jochi" ? 11 : 8; })
    .attr("fill", function (p) { return BRANCHES[p.branch].color; });
  nodeSel.append("text").attr("y", 24).attr("text-anchor", "middle").text(function (p) { return p.name; });
  nodeSel.append("text").attr("class", "yr").attr("y", 36).attr("text-anchor", "middle").text(function (p) { return p.years; });

  // ---------- zoom ----------
  var zoom = d3.zoom().scaleExtent([0.2, 3]).on("zoom", function (ev) { gAll.attr("transform", ev.transform); });
  svg.call(zoom);
  function size() { var r = svg.node().getBoundingClientRect(); return { w: r.width, h: r.height }; }
  function fitTo(ids, maxK) {
    var s = size();
    var pts = (ids && ids.length ? ids : Object.keys(pos)).map(function (id) { return pos[id]; });
    var x0 = d3.min(pts, function (p) { return p.x; }) - 100, x1 = d3.max(pts, function (p) { return p.x; }) + 100;
    var y0 = d3.min(pts, function (p) { return p.y; }) - 60, y1 = d3.max(pts, function (p) { return p.y; }) + 70;
    var k = Math.min(s.w / (x1 - x0), s.h / (y1 - y0), maxK || 1.5);
    var tx = s.w / 2 - k * (x0 + x1) / 2, ty = s.h / 2 - k * (y0 + y1) / 2;
    svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(k));
  }

  // ---------- highlight ----------
  function extraOn(test) { extraSel.classed("on", test); extraLbl.classed("on", test); }
  function setFocus(ids) {
    var set = ids ? new Set(ids) : null;
    nodeSel.classed("dim", function (p) { return set && !set.has(p.id); });
    edgeSel.classed("dim", function (e) { return set && !(set.has(e.a) && set.has(e.b)); });
    extraSel.classed("dim", function (e) { return set && !(set.has(e.from) && set.has(e.to)); });
    extraLbl.classed("dim", function (e) { return set && !(set.has(e.from) && set.has(e.to)); });
    extraOn(function (e) { return set && set.has(e.from) && set.has(e.to); });
  }

  // ---------- profile ----------
  var currentId = null, activeBranch = null;

  function pathToRoot(id) {
    var out = [], p = byId[id];
    while (p) { out.push(p.id); p = p.parent ? byId[p.parent] : null; }
    return out;
  }

  function showPerson(id) {
    var p = byId[id]; currentId = id; activeBranch = null;
    $("view-browse").hidden = true; $("view-person").hidden = false;
    $("p-name").innerHTML = '<span class="dot" style="background:' + BRANCHES[p.branch].color + '"></span>';
    $("p-name").appendChild(document.createTextNode(p.name));
    $("p-years").textContent = p.years + " · " + BRANCHES[p.branch].label;
    $("p-bio").textContent = p.bio;
    drawMap(p);

    // family buttons
    var rel = $("p-rel"); rel.innerHTML = "";
    function group(label, ids, gapNote) {
      if (!ids.length) return;
      var l = document.createElement("span"); l.className = "lbl"; l.textContent = label; rel.appendChild(l);
      ids.forEach(function (rid) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = byId[rid].name;
        b.addEventListener("click", function () { showPerson(rid); });
        rel.appendChild(b);
      });
    }
    if (p.parent) group(p.ptype === "gap" || p.ptype === "debated" ? "Comes from:" : "Father:", [p.parent]);
    group("Goes on to:", children[id] || []);

    var focus = pathToRoot(id).concat(children[id] || []);
    setFocus(focus);
    nodeSel.classed("sel", function (q) { return q.id === id; });
    extraOn(function (e) { return e.from === id || e.to === id || (new Set(focus).has(e.from) && new Set(focus).has(e.to)); });
    fitTo([id].concat(p.parent ? [p.parent] : [], children[id] || []), 1.4);
    $("view-person").scrollTop = 0; document.querySelector(".panel").scrollTop = 0;
  }

  function showBrowse() {
    currentId = null;
    $("view-person").hidden = true; $("view-browse").hidden = false;
    nodeSel.classed("sel", false);
    setFocus(null); extraOn(function () { return false; });
    clearLegend(); fitTo(null);
  }

  // ---------- map ----------
  function fixRing(r) {
    var f = { type: "Polygon", coordinates: [r] };
    return d3.geoArea(f) > 2 * Math.PI ? r.slice().reverse() : r;
  }
  function drawMap(p) {
    var host = $("p-map"); host.innerHTML = "";
    if (!p.land) {
      host.innerHTML = '<div class="nomap">No land to show for him. He is on the tree because of the family he comes from.</div>';
      $("p-maplabel").textContent = ""; return;
    }
    var W = 360, H = 230;
    var rings = [], lonMin = 999, lonMax = -999, latMin = 999, latMax = -999;
    p.land.regions.forEach(function (rid) {
      var reg = REGIONS[rid];
      reg.rings.forEach(function (r) {
        rings.push({ ring: fixRing(r), claimed: !!reg.claimed });
        r.forEach(function (pt) {
          lonMin = Math.min(lonMin, pt[0]); lonMax = Math.max(lonMax, pt[0]);
          latMin = Math.min(latMin, pt[1]); latMax = Math.max(latMax, pt[1]);
        });
      });
    });
    var cx = (lonMin + lonMax) / 2, cy = (latMin + latMax) / 2;
    var sx = Math.max((lonMax - lonMin) * 1.6, 44), sy = Math.max((latMax - latMin) * 1.7, 24);
    var proj = d3.geoMercator().fitExtent([[4, 4], [W - 4, H - 4]],
      { type: "MultiPoint", coordinates: [[cx - sx / 2, cy - sy / 2], [cx + sx / 2, cy + sy / 2]] });
    var path = d3.geoPath(proj);
    var color = BRANCHES[p.branch].color;

    var s = d3.select(host).append("svg").attr("viewBox", "0 0 " + W + " " + H).attr("role", "img")
      .attr("aria-label", "Map of " + p.land.label);
    s.append("rect").attr("width", W).attr("height", H).attr("fill", "#0e141b");
    s.append("clipPath").attr("id", "landclip").append("path").attr("d", path(LAND));
    s.append("path").attr("d", path(LAND)).attr("fill", "#26323f").attr("stroke", "#33414f").attr("stroke-width", 0.6);
    var g = s.append("g").attr("clip-path", "url(#landclip)");
    rings.forEach(function (r) {
      g.append("path").attr("d", path({ type: "Polygon", coordinates: [r.ring] }))
        .attr("fill", color).attr("fill-opacity", r.claimed ? 0.18 : 0.55)
        .attr("stroke", color).attr("stroke-width", 1.4).attr("stroke-dasharray", r.claimed ? "4 3" : null);
    });
    var placed = [];
    CITIES.forEach(function (ct) {
      var q = proj([ct.x, ct.y]);
      if (!q || q[0] < 14 || q[0] > W - 44 || q[1] < 10 || q[1] > H - 8) return;
      if (placed.some(function (o) { return Math.abs(o[0] - q[0]) < 46 && Math.abs(o[1] - q[1]) < 11; })) return;
      placed.push(q);
      s.append("circle").attr("cx", q[0]).attr("cy", q[1]).attr("r", 2.4).attr("fill", "#e9e4d8");
      s.append("text").attr("x", q[0] + 5).attr("y", q[1] + 3).attr("font-size", 9).attr("fill", "#e9e4d8")
        .attr("paint-order", "stroke").attr("stroke", "#0e141b").attr("stroke-width", 2.5).text(ct.n);
    });
    $("p-maplabel").textContent = p.land.label + " (rough outline)";
  }

  // ---------- browse list ----------
  var listEl = $("people-list");
  function renderList(filter) {
    listEl.innerHTML = "";
    var f = (filter || "").trim().toLowerCase();
    Object.keys(BRANCHES).forEach(function (bk) {
      var items = PEOPLE.filter(function (p) {
        return p.branch === bk && (!f || p.name.toLowerCase().indexOf(f) !== -1);
      }).sort(function (a, b) { return a.year - b.year; });
      if (!items.length) return;
      var h = document.createElement("div"); h.className = "pl-group";
      h.innerHTML = '<i style="background:' + BRANCHES[bk].color + '"></i>';
      h.appendChild(document.createTextNode(BRANCHES[bk].label)); listEl.appendChild(h);
      items.forEach(function (p) {
        var b = document.createElement("button"); b.type = "button";
        b.innerHTML = '<span></span><span class="yr"></span>';
        b.children[0].textContent = p.name; b.children[1].textContent = p.years;
        b.addEventListener("click", function () { showPerson(p.id); });
        listEl.appendChild(b);
      });
    });
  }
  renderList("");
  $("search").addEventListener("input", function (e) { renderList(e.target.value); });
  $("person-back").addEventListener("click", showBrowse);
  $("btn-reset").addEventListener("click", function () { fitTo(null); });
  $("btn-clear").addEventListener("click", showBrowse);

  // ---------- legend (click a branch to light it up) ----------
  var legend = $("legend"), legendSpans = {};
  function clearLegend() { activeBranch = null; Object.keys(legendSpans).forEach(function (k) { legendSpans[k].classList.remove("on"); }); }
  Object.keys(BRANCHES).forEach(function (k) {
    var s = document.createElement("span"); s.className = "clk"; s.title = "Click to highlight this branch";
    s.innerHTML = '<i style="background:' + BRANCHES[k].color + '"></i>' + BRANCHES[k].label;
    s.addEventListener("click", function () {
      if (activeBranch === k) { showBrowse(); return; }
      $("view-person").hidden = true; $("view-browse").hidden = false; nodeSel.classed("sel", false);
      clearLegend(); activeBranch = k; s.classList.add("on");
      var ids = PEOPLE.filter(function (p) { return p.branch === k; }).map(function (p) { return p.id; });
      var withParents = new Set(ids);
      ids.forEach(function (id) { pathToRoot(id).forEach(function (a) { withParents.add(a); }); });
      setFocus(Array.from(withParents)); fitTo(Array.from(withParents), 1.2);
    });
    legendSpans[k] = s; legend.appendChild(s);
  });
  [["Direct descent", "#6f7f92", ""], ["Generations left out", "#6f7f92", "6 5"], ["Debated", "#e07a5f", "2 5"],
   ["Marriage", "#e8c46a", "1 5"], ["Alliance", "#7fc78a", ""], ["Conflict", "#e0605f", ""]].forEach(function (r) {
    var s = document.createElement("span");
    s.innerHTML = '<svg viewBox="0 0 28 8"><line x1="1" x2="27" y1="4" y2="4" stroke="' + r[1] + '" stroke-width="2" stroke-dasharray="' + r[2] + '"/></svg>' + r[0];
    legend.appendChild(s);
  });

  // ---------- general sources (bottom of the page) ----------
  var sl = $("source-list");
  [["scholarship", "Scholarship and reference works"], ["lecture", "Course lecture slides"]].forEach(function (grp) {
    var h = document.createElement("h3"); h.textContent = grp[1]; sl.appendChild(h);
    SOURCES.filter(function (s) { return s.kind === grp[0]; }).forEach(function (s) {
      var d = document.createElement("div"); d.className = "src-item " + s.kind;
      var t = document.createElement("div"); t.textContent = s.cite; d.appendChild(t);
      if (s.url) { var a = document.createElement("a"); a.href = s.url; a.textContent = s.url; a.target = "_blank"; a.rel = "noopener"; d.appendChild(a); }
      sl.appendChild(d);
    });
  });

  window.addEventListener("resize", function () { if (currentId === null && activeBranch === null) fitTo(null); });
  setTimeout(function () { fitTo(null); }, 30);
})();
