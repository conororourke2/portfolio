/* ===========================================================================
   Renders the page from window.SITE (see data/projects.js).

   Nothing here needs editing to add, remove or reorder a project. The only
   reason to touch this file is to change *how* the plan is laid out.
   =========================================================================== */

(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) return;

  var IMG = "images/";
  var ABOUT_ID = "about";

  /* ---- tiny DOM helper ------------------------------------------------- */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var key in attrs) {
        if (attrs[key] === null || attrs[key] === undefined || attrs[key] === false) continue;
        if (key === "class") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(node, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) child.forEach(function (c) { append(node, c); });
    else if (typeof child === "string") node.appendChild(document.createTextNode(child));
    else node.appendChild(child);
  }
  function paragraphs(value) {
    var list = Array.isArray(value) ? value : [value];
    var out = [];
    list.filter(Boolean).forEach(function (chunk) {
      String(chunk).split(/\n\s*\n/).forEach(function (part) {
        var text = part.trim();
        if (text) out.push(el("p", { text: text }));
      });
    });
    return out;
  }
  function isPlaceholder(href) { return !href || href.indexOf("REPLACE-ME") !== -1; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var projects = SITE.projects || [];
  function byId(id) {
    for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return projects[i];
    return null;
  }

  /* ---- masthead ----------------------------------------------------------- */
  function fillMasthead() {
    document.querySelectorAll('[data-site="name"]').forEach(function (n) { n.textContent = SITE.name; });
    var stand = document.querySelector('[data-site="standfirst"]');
    if (stand) paragraphs(SITE.standfirst).forEach(function (p) { stand.appendChild(p); });
    document.querySelectorAll('[data-site="links"]').forEach(function (list) { fillLinks(list); });
  }
  function fillLinks(list) {
    (SITE.links || []).forEach(function (link) {
      var item;
      if (isPlaceholder(link.href)) {
        item = el("span", { "class": "ph", text: link.label + " — add URL" });
      } else {
        item = el("a", { href: link.href, text: link.label });
        if (link.href.indexOf("http") === 0) item.setAttribute("rel", "me noopener");
      }
      list.appendChild(el("li", null, item));
    });
  }

  /* ---- shared bits ---------------------------------------------------------- */
  function statusEl(status) {
    if (!status) return null;
    return el("span", { "class": "status status--" + (status.tone || "built") },
      el("i", { "class": "status__dot", "aria-hidden": "true" }),
      el("span", { "class": "status__label", text: status.label }));
  }
  function techList(tech, cls) {
    if (!tech || !tech.length) return null;
    return el("ul", { "class": cls }, tech.map(function (t) { return el("li", { text: t }); }));
  }
  function decisionsHeading(list) {
    return list.length > 1 ? "Decisions worth explaining" : "A decision worth explaining";
  }

  /* ---- the window: first screenshot that loads, else the spec plate --------- */
  function windowFor(project) {
    var pane = el("div", { "class": "tile__pane" });
    var win = el("div", { "class": "tile__window", "aria-hidden": "true" }, pane);
    var plate = el("div", { "class": "plate" }, techList(project.tech, "plate__tech"));
    pane.appendChild(plate);

    var shots = project.shots || [];
    var idx = 0;
    function tryNext() {
      if (idx >= shots.length) {
        if (shots.length) {
          plate.appendChild(el("p", { "class": "plate__note", text: "screenshot pending · images/" + shots[0].file }));
        }
        return;
      }
      var shot = shots[idx++];
      var img = el("img", { src: IMG + shot.file, alt: "", decoding: "async" });
      /* Which part of a wide screenshot survives the crop. Without this a
         tall-and-narrow window shows whatever happens to be top-left, which
         for Pick'em is its navy nav bar and nothing else. */
      if (shot.focus) img.style.objectPosition = shot.focus;
      img.addEventListener("load", function () { win.classList.add("has-img"); });
      img.addEventListener("error", function () { img.remove(); tryNext(); });
      pane.appendChild(img);
    }
    tryNext();
    return win;
  }

  /* ---- a lot on the plan ----------------------------------------------------- */
  function tileFor(project, i) {
    var impact = project.impact || [];
    var nameId = "tile-" + project.id + "-name";
    var tagId = "tile-" + project.id + "-tag";

    var tile = el("a", {
      "class": "tile tile--" + (project.scale || "compact"),
      id: "tile-" + project.id,
      href: "#" + project.id,
      "data-id": project.id,
      "aria-labelledby": nameId,
      "aria-describedby": tagId,
    },
      el("div", { "class": "tile__top" },
        el("span", { "class": "tile__index", "aria-hidden": "true", text: pad(i + 1) }),
        statusEl(project.status)),
      el("div", { "class": "tile__body" },
        el("h3", { "class": "tile__name", id: nameId, text: project.name }),
        el("p", { "class": "tile__tagline", id: tagId, text: project.tagline }),
        techList(project.tech, "tile__tech")),
      windowFor(project),
      el("div", { "class": "tile__reveal" },
        /* Hovering shows what the project actually did. The reasoning behind
           it is still in the case sheet for anyone who wants it, but it is
           not what earns the click. */
        impact.length ? el("span", { "class": "mono", text: "Impact" }) : null,
        impact.length ? el("ul", { "class": "impact" },
          impact.map(function (t) { return el("li", { text: t }); })) : null,
        el("span", { "class": "tile__open", text: "Open the case →" }))
    );
    return tile;
  }

  function aboutTile(i) {
    var about = SITE.about || [];
    var tile = el("a", {
      "class": "tile tile--compact tile--about",
      id: "tile-" + ABOUT_ID,
      href: "#" + ABOUT_ID,
      "data-id": ABOUT_ID,
      "aria-labelledby": "tile-about-name",
    },
      el("div", { "class": "tile__top" },
        el("span", { "class": "tile__index", "aria-hidden": "true", text: pad(i + 1) })),
      el("div", { "class": "tile__body" },
        el("h3", { "class": "tile__name", id: "tile-about-name", text: "About" }),
        el("p", { "class": "tile__tagline", text: about[0] || "" })),
      el("div", { "class": "tile__reveal" },
        el("span", { "class": "tile__open", text: "Read it →" }))
    );
    return tile;
  }


  /* ---- lift bounds ----------------------------------------------------------
     A lifted lot grows over its neighbours by --lift-to on every side. At the
     edge of the plan there is nothing to grow into, so that side gets 0 and
     the opposite side takes double: an edge lot ends up the same size as a
     middle one, just anchored differently. Recomputed on resize because the
     grid reflows. */
  function setLiftBounds() {
    var grid = document.getElementById("grid");
    if (!grid) return;
    var tiles = grid.querySelectorAll(".tile");
    var g = grid.getBoundingClientRect();
    var SLACK = 2;
    tiles.forEach(function (t) {
      var cs = getComputedStyle(t);
      var L = parseFloat(cs.getPropertyValue("--lift-to")) || 0;
      if (!L) return;
      var r = t.getBoundingClientRect();
      var top = (r.top - g.top) > SLACK;
      var bottom = (g.bottom - r.bottom) > SLACK;
      var left = (r.left - g.left) > SLACK;
      var right = (g.right - r.right) > SLACK;
      var vTop = top ? (bottom ? L : 2 * L) : 0;
      var vBot = bottom ? (top ? L : 2 * L) : 0;
      var hLeft = left ? (right ? L : 2 * L) : 0;
      var hRight = right ? (left ? L : 2 * L) : 0;
      t.style.setProperty("--lt", vTop + "px");
      t.style.setProperty("--lb", vBot + "px");
      t.style.setProperty("--ll", hLeft + "px");
      t.style.setProperty("--lr", hRight + "px");
    });
  }

  var liftTimer;
  addEventListener("resize", function () {
    clearTimeout(liftTimer);
    liftTimer = setTimeout(setLiftBounds, 120);
  });
  /* Measure again once webfonts have settled, in case the grid moved, and
     whenever the pointer changes between touch and mouse — a tablet with a
     keyboard attached flips --lift-to on, and the bounds have to exist by
     the time the first hover lands. */
  addEventListener("load", setLiftBounds);
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)");
  if (fineHover.addEventListener) fineHover.addEventListener("change", setLiftBounds);

  function renderPlan() {
    var grid = document.getElementById("grid");
    projects.forEach(function (p, i) { grid.appendChild(tileFor(p, i)); });
    if (SITE.about && SITE.about.length) grid.appendChild(aboutTile(projects.length));
    requestAnimationFrame(setLiftBounds);

    var h = document.getElementById("plan-h");
    h.textContent = "Work · " + projects.length + " projects";
    h.appendChild(el("span", { "class": "only-wide", text: " · area is weight" }));
  }

  /* ---- the sheet ---------------------------------------------------------- */
  function block(heading, children, cls) {
    return el("div", { "class": "block " + (cls || "") }, el("h4", { text: heading }), children);
  }
  function shotFigure(shot) {
    var fig = el("figure");
    var img = el("img", { src: IMG + shot.file, alt: shot.alt || "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", function () {
      fig.replaceChild(
        el("div", { "class": "slot" },
          el("b", { text: "Screenshot slot" }),
          el("span", { text: "save as images/" + shot.file })),
        img);
    });
    fig.appendChild(img);
    if (shot.caption) fig.appendChild(el("figcaption", { text: shot.caption }));
    return fig;
  }

  function projectSheet(project) {
    var decisions = project.decisions || [];
    var links = (project.links || []).filter(function (l) { return !isPlaceholder(l.href); });
    var actions = null;
    if (links.length || project.repoPrivate) {
      actions = el("div", { "class": "sheet__actions" },
        links.map(function (l) {
          return el("a", { "class": l.primary ? "cta" : "", href: l.href, rel: "noopener", text: l.label + " ↗" });
        }),
        project.repoPrivate ? el("span", { "class": "private", text: project.repoNote || "Source isn't public — happy to walk through it." }) : null);
    }

    return [
      el("div", { "class": "sheet__head" },
        el("div", { "class": "sheet__meta" },
          el("span", { "class": "tile__index", "aria-hidden": "true", text: pad(projects.indexOf(project) + 1) }),
          statusEl(project.status)),
        el("h2", { "class": "sheet__name", id: "sheet-title", tabindex: "-1", text: project.name }),
        el("p", { "class": "sheet__tagline", text: project.tagline }),
        actions),
      (project.shots && project.shots.length) ? el("div", { "class": "shots" }, project.shots.map(shotFigure)) : null,
      el("div", { "class": "sheet__cols" },
        el("div", null,
          (project.impact && project.impact.length)
            ? block("Impact", el("ul", { "class": "impact" },
                project.impact.map(function (t) { return el("li", { text: t }); })), "prose") : null,
          project.problem ? block("The problem", paragraphs(project.problem), "prose") : null,
          (project.built && project.built.length) ? block("What I built", el("ul", null, project.built.map(function (t) { return el("li", { text: t }); })), "prose") : null,
          (project.tech && project.tech.length) ? block("Built with", techList(project.tech, "tech")) : null,
          project.status_detail ? block("Where it stands", paragraphs(project.status_detail), "prose aside") : null),
        el("div", null,
          decisions.length ? block(decisionsHeading(decisions), decisions.map(function (d) {
            return el("div", { "class": "decision" }, el("h5", { text: d.title }), paragraphs(d.body));
          }), "prose") : null,
          project.notes ? block("How it's put together", paragraphs(project.notes), "prose aside") : null)),
    ];
  }

  function aboutSheet() {
    var links = el("ul", { "class": "links", "aria-label": "Contact and profiles" });
    fillLinks(links);
    links.style.justifyContent = "flex-start";
    return [
      el("div", { "class": "sheet__head" },
        el("div", { "class": "sheet__meta" }, el("span", { "class": "mono", text: "Not a project" })),
        el("h2", { "class": "sheet__name", id: "sheet-title", tabindex: "-1", text: "About" })),
      el("div", { "class": "sheet__cols" },
        el("div", { "class": "prose" }, paragraphs(SITE.about).map(function (p) { p.style.fontSize = "17px"; p.style.marginBottom = "1em"; return p; })),
        el("div", null, block("Find me", links))),
    ];
  }

  /* ---- open / close state --------------------------------------------------- */
  var stage = document.getElementById("stage");
  var plan = document.getElementById("plan");
  var masthead = document.querySelector(".masthead");
  var sheet = document.getElementById("sheet");
  var sheetBody = document.getElementById("sheet-body");
  var crumb = document.getElementById("sheet-crumb");
  var closeBtn = document.getElementById("sheet-close");
  var smallScreen = window.matchMedia("(max-width: 899px)");
  var baseTitle = document.title;
  var current = null;

  function validId(id) { return id === ABOUT_ID ? !!(SITE.about && SITE.about.length) : !!byId(id); }

  function applyModality() {
    var modal = current !== null && smallScreen.matches;
    sheet.setAttribute("aria-modal", modal ? "true" : "false");
    plan.inert = modal;
    masthead.inert = modal;
    document.body.classList.toggle("is-locked", modal);
  }

  function open(id, moveFocus) {
    var project = id === ABOUT_ID ? null : byId(id);
    sheetBody.innerHTML = "";
    append(sheetBody, project ? projectSheet(project) : aboutSheet());
    crumb.textContent = SITE.name + " · " + (project ? "Work · " + pad(projects.indexOf(project) + 1) : "About");
    document.title = (project ? project.name : "About") + " — " + SITE.name;

    document.querySelectorAll(".tile.is-active").forEach(function (t) { t.classList.remove("is-active"); t.removeAttribute("aria-current"); });
    var tile = document.getElementById("tile-" + id);
    if (tile) { tile.classList.add("is-active"); tile.setAttribute("aria-current", "true"); }

    current = id;
    stage.classList.add("is-open");
    sheetBody.scrollTop = 0;
    applyModality();
    if (moveFocus !== false) {
      var h = document.getElementById("sheet-title");
      if (h) h.focus({ preventScroll: true });
    }
  }

  function close(moveFocus) {
    if (current === null) return;
    var last = current;
    current = null;
    stage.classList.remove("is-open");
    document.title = baseTitle;
    document.querySelectorAll(".tile.is-active").forEach(function (t) { t.classList.remove("is-active"); t.removeAttribute("aria-current"); });
    applyModality();
    var tile = document.getElementById("tile-" + last);
    if (moveFocus !== false && tile) tile.focus({ preventScroll: smallScreen.matches ? false : true });
  }

  // The URL hash is the state. Tiles are real links to #id, so a deep link
  // works and the back button steps out of the sheet.
  function sync() {
    var id = location.hash.replace(/^#/, "");
    if (id && validId(id)) {
      if (id !== current) open(id);
    } else {
      close();
    }
  }

  document.getElementById("grid").addEventListener("click", function (e) {
    var tile = e.target.closest("a.tile");
    if (!tile) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    var id = tile.getAttribute("data-id");
    if (current === null) {
      history.pushState({ fromPlan: true }, "", "#" + id);
    } else {
      history.replaceState(history.state, "", "#" + id);
    }
    sync();
  });

  function requestClose() {
    if (current === null) return;
    if (history.state && history.state.fromPlan) {
      history.back();            // popstate -> sync -> close
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      sync();
    }
  }

  closeBtn.addEventListener("click", requestClose);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && current !== null) { e.preventDefault(); requestClose(); }
  });
  window.addEventListener("popstate", sync);
  window.addEventListener("hashchange", sync);
  if (smallScreen.addEventListener) smallScreen.addEventListener("change", applyModality);
  else smallScreen.addListener(applyModality);

  fillMasthead();
  renderPlan();
  sync();
})();
