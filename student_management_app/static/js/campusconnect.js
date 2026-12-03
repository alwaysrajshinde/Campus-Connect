(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // Mobile sidebar drawer toggle
    var sidebar = document.getElementById("ccSidebar");
    var backdrop = document.getElementById("ccSidebarBackdrop");
    var openBtn = document.getElementById("ccMenuToggle");
    var closeBtn = document.getElementById("ccSidebarClose");

    function openSidebar() {
      if (sidebar) sidebar.classList.add("open");
      if (backdrop) backdrop.classList.add("show");
    }

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove("open");
      if (backdrop) backdrop.classList.remove("show");
    }

    if (openBtn) openBtn.addEventListener("click", openSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
    if (backdrop) backdrop.addEventListener("click", closeSidebar);

    // Live table search for any input with [data-cc-table-search="tableId"]
    var searchInputs = document.querySelectorAll("[data-cc-table-search]");
    searchInputs.forEach(function (input) {
      var targetId = input.getAttribute("data-cc-table-search");
      var table = document.getElementById(targetId);
      if (!table) return;

      input.addEventListener("input", function () {
        var query = input.value.trim().toLowerCase();
        var rows = table.querySelectorAll("tbody tr");
        var visibleCount = 0;

        rows.forEach(function (row) {
          if (row.hasAttribute("data-cc-empty-row")) return;
          var text = row.textContent.toLowerCase();
          var match = text.indexOf(query) !== -1;
          row.style.display = match ? "" : "none";
          if (match) visibleCount++;
        });

        var emptyRow = table.querySelector("[data-cc-empty-row]");
        if (emptyRow) {
          emptyRow.style.display = visibleCount === 0 ? "" : "none";
        }
      });
    });

    // CSV export for any button with [data-cc-export-csv="tableId"]
    document.querySelectorAll("[data-cc-export-csv]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tableId = btn.getAttribute("data-cc-export-csv");
        var filename = btn.getAttribute("data-cc-filename") || "campus-connect-export.csv";
        var table = document.getElementById(tableId);
        if (!table) return;

        var csvRows = [];
        table.querySelectorAll("tr").forEach(function (tr) {
          if (tr.hasAttribute("data-cc-empty-row") || tr.style.display === "none") return;
          var cols = Array.from(tr.querySelectorAll("th, td"));
          if (!cols.length) return;
          var rowVals = cols
            .filter(function (c) { return !c.hasAttribute("data-cc-no-export"); })
            .map(function (c) {
              var txt = c.textContent.replace(/\s+/g, " ").trim().replace(/"/g, '""');
              return '"' + txt + '"';
            });
          if (rowVals.length) csvRows.push(rowVals.join(","));
        });

        var blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
        var link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    });

    // Auto-dismiss info/success alerts after 6 seconds if marked
    setTimeout(function () {
      document.querySelectorAll(".cc-alert[data-auto-dismiss='true']").forEach(function (el) {
        el.style.transition = "opacity 0.3s ease";
        el.style.opacity = "0";
        setTimeout(function () { el.remove(); }, 300);
      });
    }, 6000);
  });
})();
