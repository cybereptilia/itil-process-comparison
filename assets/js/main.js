/* ==========================================================================
   ITIL Process Compass – site behavior
   Each feature checks whether its elements exist, so one script serves every page.
   ========================================================================== */
(function () {
  "use strict";

  var base = window.SITE_BASEURL || "";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Escape text before inserting it into HTML.
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Light / dark theme ---------- */
  var themeBtn = $("#theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage may be unavailable */ }
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = $("#nav-toggle");
  var nav = $("#site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Back to top ---------- */
  var topBtn = $("#back-to-top");
  if (topBtn) {
    window.addEventListener("scroll", function () { topBtn.hidden = window.scrollY < 600; }, { passive: true });
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Site search (uses the search.json index that Jekyll builds) ---------- */
  var overlay = $("#search-overlay");
  var input = $("#search-input");
  var results = $("#search-results");
  var index = null;

  function loadIndex() {
    if (index) return Promise.resolve(index);
    return fetch(base + "/search.json")
      .then(function (r) { return r.json(); })
      .then(function (data) { index = data; return index; })
      .catch(function () { index = []; return index; });
  }

  function highlight(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      out = out.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    });
    return out;
  }

  function snippet(content, terms) {
    var lower = content.toLowerCase();
    var pos = -1;
    terms.some(function (t) { pos = lower.indexOf(t); return pos >= 0; });
    if (pos < 0) return content.slice(0, 140) + "…";
    var start = Math.max(0, pos - 60);
    return (start > 0 ? "…" : "") + content.slice(start, start + 160) + "…";
  }

  function runSearch() {
    var q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ""; return; }
    var terms = q.split(/\s+/);
    loadIndex().then(function (items) {
      var scored = items.map(function (item) {
        var title = item.title.toLowerCase();
        var body = (item.tags || []).join(" ").toLowerCase() + " " + item.content.toLowerCase();
        var score = 0;
        var all = terms.every(function (t) {
          var inTitle = title.indexOf(t) >= 0;
          var inBody = body.indexOf(t) >= 0;
          score += (inTitle ? 5 : 0) + (inBody ? 1 : 0);
          return inTitle || inBody;
        });
        return { item: item, score: all ? score : 0 };
      }).filter(function (x) { return x.score > 0; })
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 8);

      if (!scored.length) {
        results.innerHTML = '<li><a tabindex="-1">No results for “' + esc(q) + '”.</a></li>';
        return;
      }
      results.innerHTML = scored.map(function (x) {
        return '<li><a href="' + esc(x.item.url) + '">' +
          '<span class="r-type">' + esc(x.item.type) + "</span><br>" +
          '<span class="r-title">' + highlight(x.item.title, terms) + "</span>" +
          '<span class="r-snippet">' + highlight(snippet(x.item.content, terms), terms) + "</span></a></li>";
      }).join("");
    });
  }

  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    input.focus();
    loadIndex();
  }
  function closeSearch() { if (overlay) overlay.hidden = true; }

  if (overlay) {
    $("#search-open").addEventListener("click", openSearch);
    $("#search-close").addEventListener("click", closeSearch);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
    input.addEventListener("input", runSearch);
    document.addEventListener("keydown", function (e) {
      var typing = /input|textarea|select/i.test((document.activeElement || {}).tagName || "");
      if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") closeSearch();
    });
    $$("[data-open-search]").forEach(function (el) { el.addEventListener("click", openSearch); });
  }

  /* ---------- Post table of contents (built from the h2 headings) ---------- */
  var toc = $("#toc");
  var content = $(".post-content");
  if (toc && content) {
    var heads = $$("h2", content);
    if (heads.length > 1) {
      heads.forEach(function (h, i) {
        if (!h.id) h.id = "section-" + (i + 1);
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        toc.appendChild(a);
      });
      $("#toc-card").hidden = false;
      var links = $$("a", toc);
      var onScroll = function () {
        var current = 0;
        heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 120) current = i; });
        links.forEach(function (l, i) { l.classList.toggle("active", i === current); });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- Home page: filter post cards by topic ---------- */
  var chips = $$("[data-filter]");
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var tag = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
        $$(".card[data-tags]").forEach(function (card) {
          var tags = card.getAttribute("data-tags").split("|");
          card.hidden = tag !== "all" && tags.indexOf(tag) < 0;
        });
      });
    });
  }

  /* ---------- Comparison table: search, filter and sort ---------- */
  var table = $("table.compare");
  if (table) {
    var rows = $$("tbody tr", table);
    var q = $("#compare-search");
    var matchSel = $("#compare-match");
    var count = $("#compare-count");

    var applyFilter = function () {
      var text = q.value.trim().toLowerCase();
      var match = matchSel.value;
      var shown = 0;
      rows.forEach(function (r) {
        var ok = (!text || r.textContent.toLowerCase().indexOf(text) >= 0) &&
                 (match === "all" || r.getAttribute("data-match") === match);
        r.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = "Showing " + shown + " of " + rows.length + " rows";
    };
    q.addEventListener("input", applyFilter);
    matchSel.addEventListener("change", applyFilter);
    applyFilter();

    $$("th", table).forEach(function (th, col) {
      th.setAttribute("tabindex", "0");
      var sort = function () {
        var asc = th.getAttribute("aria-sort") !== "ascending";
        $$("th", table).forEach(function (h) { h.removeAttribute("aria-sort"); });
        th.setAttribute("aria-sort", asc ? "ascending" : "descending");
        var body = $("tbody", table);
        rows.sort(function (a, b) {
          var x = (a.children[col].getAttribute("data-sort") || a.children[col].textContent).trim().toLowerCase();
          var y = (b.children[col].getAttribute("data-sort") || b.children[col].textContent).trim().toLowerCase();
          return asc ? x.localeCompare(y) : y.localeCompare(x);
        }).forEach(function (r) { body.appendChild(r); });
      };
      th.addEventListener("click", sort);
      th.addEventListener("keydown", function (e) { if (e.key === "Enter") sort(); });
    });
  }

  /* ---------- Quiz ---------- */
  var quizData = $("#quiz-data");
  if (quizData) {
    var questions = JSON.parse(quizData.textContent);
    var i = 0, score = 0;
    var card = $("#quiz-card");
    var progress = $("#quiz-progress");

    var render = function () {
      if (i >= questions.length) {
        progress.textContent = "Finished!";
        card.innerHTML = "<h2>You scored " + score + " out of " + questions.length + ".</h2>" +
          "<p>" + (score === questions.length ? "Perfect – you know which practice handles what." :
            "Review the comparison table and the posts linked in each answer, then try again.") + "</p>" +
          '<div class="quiz-actions"><button class="btn btn-primary" id="quiz-restart">Try again</button>' +
          '<a class="btn" href="' + base + '/comparison/">Open the comparison table</a></div>';
        $("#quiz-restart").addEventListener("click", function () { i = 0; score = 0; render(); });
        return;
      }
      var qn = questions[i];
      progress.textContent = "Question " + (i + 1) + " of " + questions.length + " · Score: " + score;
      card.innerHTML = "<h2>" + esc(qn.scenario) + "</h2>" +
        '<div class="options">' + qn.options.map(function (o, k) {
          return '<button class="option" data-k="' + k + '">' + esc(o) + "</button>";
        }).join("") + "</div>" +
        '<div class="feedback" id="feedback" hidden></div>' +
        '<div class="quiz-actions"><button class="btn btn-primary" id="quiz-next" hidden>Next question →</button></div>';

      $$(".option", card).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var k = Number(btn.getAttribute("data-k"));
          var right = k === qn.answer;
          if (right) score++;
          $$(".option", card).forEach(function (b, j) {
            b.disabled = true;
            if (j === qn.answer) b.classList.add("correct");
            else if (j === k) b.classList.add("wrong");
          });
          var fb = $("#feedback");
          fb.hidden = false;
          fb.innerHTML = "<strong>" + (right ? "Correct. " : "Not quite. ") + "</strong>" + esc(qn.explanation) +
            (qn.link ? ' <a href="' + base + esc(qn.link) + '">Read the post →</a>' : "");
          var next = $("#quiz-next");
          next.hidden = false;
          next.focus();
          next.addEventListener("click", function () { i++; render(); });
        });
      });
    };
    render();
  }

  /* ---------- Glossary filter ---------- */
  var gInput = $("#glossary-search");
  if (gInput) {
    var terms = $$(".term");
    var gCount = $("#glossary-count");
    var gFilter = function () {
      var t = gInput.value.trim().toLowerCase();
      var shown = 0;
      terms.forEach(function (el) {
        var ok = !t || el.textContent.toLowerCase().indexOf(t) >= 0;
        el.hidden = !ok;
        if (ok) shown++;
      });
      gCount.textContent = shown + " of " + terms.length + " terms";
    };
    gInput.addEventListener("input", gFilter);
    $$("[data-letter]").forEach(function (b) {
      b.addEventListener("click", function () {
        var letter = b.getAttribute("data-letter");
        gInput.value = "";
        var shown = 0;
        terms.forEach(function (el) {
          var ok = letter === "all" || el.getAttribute("data-first") === letter;
          el.hidden = !ok;
          if (ok) shown++;
        });
        $$("[data-letter]").forEach(function (x) { x.classList.toggle("active", x === b); });
        gCount.textContent = shown + " of " + terms.length + " terms";
      });
    });
    gFilter();
  }
})();
