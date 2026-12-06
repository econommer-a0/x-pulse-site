(function () {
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
