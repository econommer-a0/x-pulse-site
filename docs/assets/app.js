(function () {
  // Theme toggle is handled by an inline page script so a stale cached
  // copy of this file cannot leave the buttons inert. Skip if that ran.
  if (!window.__xpTheme) {
    var THEME_KEY = "x-pulse-theme";

    function storedTheme() {
      try {
        var t = localStorage.getItem(THEME_KEY);
        if (t === "light" || t === "dark") return t;
      } catch (e) {}
      return null;
    }

    function systemTheme() {
      try {
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      } catch (e) {
        return "light";
      }
    }

    function currentTheme() {
      return storedTheme() || systemTheme();
    }

    function applyTheme(theme, persist) {
      if (theme !== "light" && theme !== "dark") return;
      document.documentElement.setAttribute("data-theme", theme);
      if (persist) {
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
      }
      syncToggle(theme);
    }

    function syncToggle(theme) {
      document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-set") === theme ? "true" : "false");
      });
    }

    function onToggleClick(e) {
      var el = e.target;
      if (el && el.nodeType === 3) el = el.parentNode;
      var btn = el && el.closest ? el.closest("[data-theme-set]") : el;
      if (!btn || !btn.getAttribute) return;
      applyTheme(btn.getAttribute("data-theme-set"), true);
    }

    window.__xpTheme = true;
    applyTheme(currentTheme(), false);
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.addEventListener("click", onToggleClick);
    });

    try {
      if (window.matchMedia) {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        var onChange = function () {
          if (!storedTheme()) applyTheme(systemTheme(), false);
        };
        if (mq.addEventListener) mq.addEventListener("change", onChange);
        else if (mq.addListener) mq.addListener(onChange);
      }
    } catch (e) {}
  }

  function press(group, btn) {
    group.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
  }

  var filters = document.querySelector("[data-post-filters]");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      press(filters, btn);
      var want = btn.getAttribute("data-filter");
      document.querySelectorAll(".posts li").forEach(function (li) {
        var ok = want === "all" || li.getAttribute("data-tag") === want;
        li.classList.toggle("is-hidden", !ok);
      });
    });
  }

  var sorts = document.querySelector("[data-ticker-sort]");
  if (sorts) {
    sorts.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-sort]");
      if (!btn) return;
      press(sorts, btn);
      var mode = btn.getAttribute("data-sort");
      var grid = document.querySelector(".ticker-grid");
      var table = document.querySelector("[data-ticker-table] tbody");
      function byMode(a, b) {
        if (mode === "pct") {
          return Number(b.getAttribute("data-pct")) - Number(a.getAttribute("data-pct"));
        }
        return Number(a.getAttribute("data-ord")) - Number(b.getAttribute("data-ord"));
      }
      if (grid) {
        Array.from(grid.children).sort(byMode).forEach(function (el) { grid.appendChild(el); });
      }
      if (table) {
        Array.from(table.querySelectorAll("tr")).sort(byMode).forEach(function (el) { table.appendChild(el); });
      }
    });
  }
})();
