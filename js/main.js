/* ===========================================================================
   Renders the page from window.SITE (see data/projects.js).

   Nothing in here needs editing to add, remove or reorder a project — it
   reads whatever is in the data file and copes with missing fields. The only
   reason to touch this file is to change *how* a project is laid out.
   =========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) return;

  /* -- tiny DOM helper ---------------------------------------------------- */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    var i;
    if (attrs) {
      for (var key in attrs) {
        if (key === "class") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    for (i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child === null || child === undefined || child === false) continue;
      if (Array.isArray(child)) child.forEach(function (c) { if (c) node.appendChild(c); });
      else if (typeof child === "string") node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    }
    return node;
  }

  // Accepts a string or an array of strings. A blank line inside a string
  // starts a new paragraph, so long copy stays readable in the data file.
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

  function isPlaceholder(href) {
    return !href || href.indexOf("REPLACE-ME") !== -1;
  }

  /* -- hero, about, footer ------------------------------------------------ */
  function fillSite() {
    document.querySelectorAll('[data-site="name"]').forEach(function (n) {
      n.textContent = SITE.name;
    });
    document.querySelectorAll('[data-site="name-small"]').forEach(function (n) {
      n.textContent = SITE.name;
    });

    // No positioning line: drop the element and let the name carry the hero.
    var pos = document.querySelector('[data-site="positioning"]');
    if (pos) {
      if (SITE.positioning) {
        pos.textContent = SITE.positioning;
      } else {
        pos.remove();
        var hero = document.querySelector(".hero");
        if (hero) hero.classList.add("hero--nameled");
      }
    }

    var stand = document.querySelector('[data-site="standfirst"]');
    if (stand) paragraphs(SITE.standfirst).forEach(function (p) { stand.appendChild(p); });

    var about = document.querySelector('[data-site="about"]');
    if (about) paragraphs(SITE.about).forEach(function (p) { about.appendChild(p); });

    var footname = document.querySelector('[data-site="footname"]');
    if (footname) {
      footname.textContent =
        SITE.name + " — built by hand in plain HTML, CSS and JavaScript.";
    }

    document.querySelectorAll('[data-site="links"]').forEach(function (list) {
      (SITE.links || []).forEach(function (link) {
        var item;
        if (isPlaceholder(link.href)) {
          // Render placeholders as plain text, so a visitor can never click
          // through to a dead URL if one is left unfilled.
          item = el("span", {
            "class": "linkrow__ph",
            "data-placeholder": "",
            text: link.label + " — add URL",
          });
        } else {
          item = el("a", { href: link.href, text: link.label });
          if (link.href.indexOf("http") === 0) {
            item.setAttribute("rel", "me noopener");
          }
        }
        list.appendChild(el("li", null, item));
      });
    });
  }

  /* -- screenshot slot: a real image, or a labelled gap to fill ----------- */
  function shotFigure(shot, eager) {
    var fig = el("figure", { "class": "shot" });
    var img = el("img", {
      src: "images/" + shot.file,
      alt: shot.alt || "",
      // The featured lead shot is the one image worth fetching immediately;
      // everything below it waits until it is scrolled near.
      loading: eager ? "eager" : "lazy",
      fetchpriority: eager ? "high" : "auto",
      decoding: "async",
    });

    img.addEventListener("error", function () {
      fig.replaceChild(
        el(
          "div",
          { "class": "shot__empty" },
          el("b", { text: "Screenshot slot" }),
          el("span", { text: "Save it as images/" + shot.file }),
        ),
        img,
      );
    });

    fig.appendChild(img);
    if (shot.caption) fig.appendChild(el("figcaption", { text: shot.caption }));
    return fig;
  }

  function shotGroup(shots, cls, eagerFirst) {
    if (!shots || !shots.length) return null;
    return el(
      "div",
      { "class": cls },
      shots.map(function (shot, i) { return shotFigure(shot, eagerFirst && i === 0); }),
    );
  }

  /* -- the written pieces of a case --------------------------------------- */
  function blockProse(heading, value, extraClass) {
    if (!value) return null;
    return el(
      "div",
      { "class": "block prose" + (extraClass ? " " + extraClass : "") },
      el("h4", { text: heading }),
      paragraphs(value),
    );
  }

  function blockList(heading, items, extraClass) {
    if (!items || !items.length) return null;
    return el(
      "div",
      { "class": "block prose" + (extraClass ? " " + extraClass : "") },
      el("h4", { text: heading }),
      el("ul", null, items.map(function (t) { return el("li", { text: t }); })),
    );
  }

  function blockTech(tech) {
    if (!tech || !tech.length) return null;
    return el(
      "div",
      { "class": "block block--full" },
      el("h4", { "class": "block__h", text: "Built with" }),
      el("ul", { "class": "tech" }, tech.map(function (t) { return el("li", { text: t }); })),
    );
  }

  function decisionsBlock(project) {
    var list = project.decisions || [];
    if (!list.length) return null;

    var heading =
      list.length > 1 ? "Decisions worth explaining" : "A decision worth explaining";

    var items = list.map(function (d, i) {
      var details = el(
        "details",
        { "class": "decision" },
        el("summary", null, el("span", { text: d.title })),
        el("div", { "class": "decision__body prose" }, paragraphs(d.body)),
      );
      // Open the first one on the featured case so the thinking is visible
      // without a click; the rest stay closed to keep the page scannable.
      if (i === 0 && project.scale === "featured") details.setAttribute("open", "");
      return details;
    });

    return el(
      "div",
      { "class": "decisions block--full" },
      el("h4", { text: heading }),
      el("div", { "class": "decisions-grid" }, items),
    );
  }

  function noteBlock(heading, value) {
    if (!value) return null;
    return el(
      "div",
      { "class": "note block--full" },
      el("h4", { text: heading }),
      paragraphs(value),
    );
  }

  function linksBlock(project) {
    var links = (project.links || []).filter(function (l) {
      return !isPlaceholder(l.href);
    });
    if (!links.length && !project.repoPrivate) return null;

    var row = el("div", { "class": "proj__links" });

    links.forEach(function (l) {
      row.appendChild(
        el("a", {
          "class": l.primary ? "cta" : "",
          href: l.href,
          rel: "noopener",
          text: l.label,
        }),
      );
    });

    if (project.repoPrivate) {
      row.appendChild(
        el("span", {
          "class": "private",
          // Deliberately vague between "private repo" and "not pushed
          // anywhere yet" — both are true of different projects here.
          text: project.repoNote || "Source isn't public — happy to walk through it.",
        }),
      );
    }

    return row;
  }

  function head(project) {
    var chip = project.status
      ? el("span", {
          "class": "chip chip--" + (project.status.tone || "built"),
          text: project.status.label,
        })
      : null;

    return el(
      "div",
      { "class": "proj__head" },
      el("h3", { "class": "proj__name", id: "proj-" + project.id, text: project.name }),
      chip,
    );
  }

  /* -- three treatments, by how much room a project has earned ------------ */
  function renderFeatured(project) {
    return el(
      "article",
      { "class": "proj proj--featured", "aria-labelledby": "proj-" + project.id },
      head(project),
      el("p", { "class": "proj__tagline", text: project.tagline }),
      shotGroup(project.shots, "shots--lead", true),
      el(
        "div",
        { "class": "proj__body" },
        blockProse("The problem", project.problem),
        blockList("What I built", project.built),
        blockTech(project.tech),
        decisionsBlock(project),
        noteBlock("How it's put together", project.notes),
        noteBlock("Where it stands", project.status_detail),
      ),
      linksBlock(project),
    );
  }

  function renderSmaller(project, cls) {
    return el(
      "article",
      { "class": "proj " + cls, "aria-labelledby": "proj-" + project.id },
      head(project),
      el("p", { "class": "proj__tagline", text: project.tagline }),
      el(
        "div",
        { "class": "proj__layout" },
        el(
          "div",
          { "class": "proj__main" },
          blockProse("The problem", project.problem),
          blockList("What I built", project.built),
          blockTech(project.tech),
          decisionsBlock(project),
          noteBlock("How it's put together", project.notes),
          noteBlock("Where it stands", project.status_detail),
          linksBlock(project),
        ),
        shotGroup(project.shots, "proj__shots"),
      ),
    );
  }

  /* -- assemble ----------------------------------------------------------- */
  function renderProjects() {
    var mount = document.getElementById("projects");
    if (!mount) return;

    var compacts = null;

    (SITE.projects || []).forEach(function (project) {
      if (project.scale === "featured") {
        mount.appendChild(renderFeatured(project));
        compacts = null;
      } else if (project.scale === "medium") {
        mount.appendChild(renderSmaller(project, "proj--medium"));
        compacts = null;
      } else {
        // compact projects share one ruled list rather than becoming cards
        if (!compacts) {
          compacts = el("div", { "class": "compacts" });
          mount.appendChild(compacts);
        }
        compacts.appendChild(renderSmaller(project, "proj--compact"));
      }
    });
  }

  fillSite();
  renderProjects();
})();
