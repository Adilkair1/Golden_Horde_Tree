(function () {
  "use strict";

  var PEOPLE = window.PEOPLE, EXTRA = window.EXTRA_LINKS, STORIES = window.STORIES,
      SOURCES = window.SOURCES, BRANCHES = window.BRANCHES;
  var byId = {}; PEOPLE.forEach(function (p) { byId[p.id] = p; });
  var srcById = {}; SOURCES.forEach(function (s) { srcById[s.id] = s; });

  // ---------- layout ----------
  var rows = [{ id: "__root", parent: null }].concat(PEOPLE.map(function (p) {
    return { id: p.id, parent: p.parent || "__root" };
  }));
  var root = d3.stratify().id(function (d) { return d.id; }).parentId(function (d) { return d.parent; })(rows);
  d3.tree().nodeSize([112, 1]).separation(function (a, b) { return a.parent === b.parent ? 1 : 1.25; })(root);

  var years = PEOPLE.map(function (p) { return p.year; });
  var yMin = Math.min.apply(null, years) - 15, yMax = Math.max.apply(null, years) + 20;
  var PX_PER_YEAR = 3.4, LATE_FROM = 1550, LATE_PX = 1.0; // time is compressed after 1550
  function yOf(year) {
    var early = Math.min(year, LATE_FROM) - yMin;
    var late = Math.max(0, year - LATE_FROM);
    return early * PX_PER_YEAR + late * LATE_PX;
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
  var yTop = 0, yBot = yOf(yMax);

  // century bands
  for (var c = Math.ceil(yMin / 50) * 50; c <= yMax; c += 50) {
    gBands.append("line").attr("class", "band").attr("x1", xMin - 60).attr("x2", xMax + 60).attr("y1", yOf(c)).attr("y2", yOf(c));
    gBands.append("text").attr("class", "band-label").attr("x", xMin - 54).attr("y", yOf(c) - 4).text(c);
  }

  // descent edges
  var linkGen = d3.linkVertical().x(function (d) { return d.x; }).y(function (d) { return d.y; });
  var edges = [];
  PEOPLE.forEach(function (p) {
    if (!p.parent) return;
    edges.push({ a: p.parent, b: p.id, kind: p.ptype || "descent" });
  });
  var edgeSel = gEdges.selectAll("path").data(edges).enter().append("path")
    .attr("class", function (e) { return "edge " + (e.kind === "descent" ? "" : e.kind); })
    .attr("d", function (e) { return linkGen({ source: pos[e.a], target: pos[e.b] }); });

  // extra relationship curves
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

  // nodes
  var nodeSel = gNodes.selectAll("g").data(PEOPLE).enter().append("g")
    .attr("class", "node")
    .attr("transform", function (p) { return "translate(" + pos[p.id].x + "," + pos[p.id].y + ")"; })
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-label", function (p) { return p.name + ", " + p.years; })
    .on("click", function (ev, p) { showPerson(p.id); })
    .on("keydown", function (ev, p) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); showPerson(p.id); } });
  nodeSel.append("circle").attr("r", function (p) { return p.id === "chinggis" || p.id === "jochi" ? 11 : 8; })
    .attr("fill", function (p) { return BRANCHES[p.branch].color; });
  nodeSel.append("text").attr("y", 24).attr("text-anchor", "middle").text(function (p) { return p.name; });
  nodeSel.append("text").attr("class", "yr").attr("y", 36).attr("text-anchor", "middle").text(function (p) { return p.years; });

  // ---------- zoom ----------
  var zoom = d3.zoom().scaleExtent([0.25, 3]).on("zoom", function (ev) { gAll.attr("transform", ev.transform); });
  svg.call(zoom);
  function size() { var r = svg.node().getBoundingClientRect(); return { w: r.width, h: r.height }; }
  function fitTo(ids, maxK) {
    var s = size();
    var pts = (ids && ids.length ? ids : Object.keys(pos)).map(function (id) { return pos[id]; });
    var x0 = d3.min(pts, function (p) { return p.x; }) - 90, x1 = d3.max(pts, function (p) { return p.x; }) + 90;
    var y0 = d3.min(pts, function (p) { return p.y; }) - 50, y1 = d3.max(pts, function (p) { return p.y; }) + 60;
    var k = Math.min(s.w / (x1 - x0), s.h / (y1 - y0), maxK || 1.5);
    var tx = s.w / 2 - k * (x0 + x1) / 2, ty = s.h / 2 - k * (y0 + y1) / 2;
    svg.transition().duration(650).call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(k));
  }

  // ---------- highlight ----------
  function setFocus(ids) {
    var set = ids ? new Set(ids) : null;
    nodeSel.classed("dim", function (p) { return set && !set.has(p.id); });
    edgeSel.classed("dim", function (e) { return set && !(set.has(e.a) && set.has(e.b)); });
    extraOn(function (e) { return set && set.has(e.from) && set.has(e.to); });
  }
  // extra curves stay faint unless both ends are in focus (or touch the selected person)
  function extraOn(test) {
    extraSel.classed("on", test);
    extraLbl.classed("on", test);
  }

  // ---------- panels ----------
  var $ = function (id) { return document.getElementById(id); };
  function show(which) {
    ["panel-intro", "panel-stories", "panel-story", "panel-person"].forEach(function (id) {
      $(id).hidden = true;
    });
    which.forEach(function (id) { $(id).hidden = false; });
  }
  function chips(el, ids) {
    el.innerHTML = "";
    (ids || []).forEach(function (id) {
      var s = srcById[id]; if (!s) return;
      var a = document.createElement("a");
      a.href = "#src-" + id; a.textContent = s.short; a.className = s.kind === "lecture" ? "lecture" : "";
      a.title = s.cite;
      el.appendChild(a);
    });
  }

  var current = { story: null, step: 0, person: null };

  function showStories() {
    current.story = null; current.person = null;
    nodeSel.classed("sel", false);
    setFocus(null); fitTo(null);
    show(["panel-intro", "panel-stories"]);
  }

  function openStory(i) {
    current.story = i; current.step = 0; current.person = null;
    nodeSel.classed("sel", false);
    show(["panel-story"]);
    renderStep();
  }
  function renderStep() {
    var st = STORIES[current.story], step = st.steps[current.step];
    $("story-title").textContent = st.title;
    $("story-count").textContent = "Step " + (current.step + 1) + " of " + st.steps.length;
    $("step-title").textContent = step.title;
    $("step-text").textContent = step.text;
    chips($("step-src"), step.src);
    $("step-prev").disabled = current.step === 0;
    $("step-next").disabled = current.step === st.steps.length - 1;
    setFocus(step.focus); fitTo(step.focus, 1.3);
  }

  function showPerson(id) {
    var p = byId[id]; current.person = id;
    nodeSel.classed("sel", function (q) { return q.id === id; });
    $("person-name").textContent = p.name;
    $("person-years").textContent = p.years + " · " + BRANCHES[p.branch].label;
    $("person-role").textContent = p.role || "";
    $("person-note").textContent = p.note || "";
    $("person-legacy").textContent = (window.LEGACY && window.LEGACY[id]) ? "Why he is remembered: " + window.LEGACY[id] : "";
    $("person-so").textContent = p.so ? "So what: " + p.so : "";
    $("person-flag").textContent = p.flag ? "Check: " + p.flag : "";
    chips($("person-src"), p.src);
    if (current.story === null) { extraOn(function (e) { return e.from === id || e.to === id; }); }
    var keep = current.story !== null ? ["panel-story"] : ["panel-intro", "panel-stories"];
    show(keep.concat(["panel-person"]));
  }

  var list = $("story-list");
  var lastGroup = null;
  STORIES.forEach(function (st, i) {
    if (st.group && st.group !== lastGroup) {
      var gh = document.createElement("li"); gh.className = "group-head"; gh.textContent = st.group;
      list.appendChild(gh); lastGroup = st.group;
    }
    var li = document.createElement("li");
    var b = document.createElement("button"); b.type = "button";
    b.innerHTML = '<span class="t"></span><span class="b"></span>';
    b.querySelector(".t").textContent = (i + 1) + ". " + st.title;
    b.querySelector(".b").textContent = st.blurb;
    b.addEventListener("click", function () { openStory(i); });
    li.appendChild(b); list.appendChild(li);
  });

  $("story-back").addEventListener("click", showStories);
  $("step-prev").addEventListener("click", function () { if (current.step > 0) { current.step--; renderStep(); } });
  $("step-next").addEventListener("click", function () {
    if (current.step < STORIES[current.story].steps.length - 1) { current.step++; renderStep(); }
  });
  $("person-close").addEventListener("click", function () {
    current.person = null; nodeSel.classed("sel", false);
    if (current.story === null) { extraOn(function () { return false; }); }
    if (current.story !== null) { show(["panel-story"]); } else { show(["panel-intro", "panel-stories"]); }
  });
  $("btn-reset").addEventListener("click", function () { fitTo(null); });
  $("btn-clear").addEventListener("click", function () { if (current.story !== null) showStories(); else setFocus(null); });

  // ---------- legend ----------
  var legend = $("legend");
  Object.keys(BRANCHES).forEach(function (k) {
    var s = document.createElement("span");
    s.innerHTML = '<i style="background:' + BRANCHES[k].color + '"></i>' + BRANCHES[k].label;
    legend.appendChild(s);
  });
  [["Direct descent", "#6f7f92", ""], ["Generations omitted", "#6f7f92", "6 5"], ["Debated", "#e07a5f", "2 5"],
   ["Marriage", "#e8c46a", "1 5"], ["Alliance", "#7fc78a", ""], ["Conflict", "#e0605f", ""]].forEach(function (r) {
    var s = document.createElement("span");
    s.innerHTML = '<svg viewBox="0 0 28 8"><line x1="1" x2="27" y1="4" y2="4" stroke="' + r[1] + '" stroke-width="2" stroke-dasharray="' + r[2] + '"/></svg>' + r[0];
    legend.appendChild(s);
  });

  // ---------- sources section ----------
  var sl = $("source-list");
  [["scholarship", "Scholarship and reference works"], ["lecture", "Course lecture slides"]].forEach(function (grp) {
    var h = document.createElement("h3"); h.textContent = grp[1]; sl.appendChild(h);
    SOURCES.filter(function (s) { return s.kind === grp[0]; }).forEach(function (s) {
      var d = document.createElement("div"); d.className = "src-item " + s.kind; d.id = "src-" + s.id;
      var t = document.createElement("div"); t.textContent = s.cite;
      d.appendChild(t);
      if (s.url) { var a = document.createElement("a"); a.href = s.url; a.textContent = s.url; a.target = "_blank"; a.rel = "noopener"; d.appendChild(a); }
      sl.appendChild(d);
    });
  });

  // ---------- go ----------
  window.addEventListener("resize", function () { if (current.story === null) fitTo(null); });
  show(["panel-intro", "panel-stories"]);
  setTimeout(function () { fitTo(null); }, 30);
})();
