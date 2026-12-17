// =========================================================================
// KHATA BOOK SUITE — 4 REQUESTED FIXES PATCH (khata_patches.js)
// Drop this script right BEFORE </body> in your index.html (or paste inside <script>).
// =========================================================================
(function () {
  "use strict";

  // -----------------------------------------------------------------------
  // FIX 1: Next entry cursor in Loan Voucher (and GV / Const) starts at DATE
  // -----------------------------------------------------------------------
  function focusDateFieldOfRow(tr) {
    if (!tr) return;
    const dateInput = tr.querySelector(".l-r-date, .gv-r-date, .c-r-date, input[placeholder*='DD-MM-YYYY']");
    const fallback = tr.querySelector('input:not([type="hidden"]):not([disabled])');
    const target = dateInput || fallback;
    if (target) {
      setTimeout(() => {
        target.focus();
        if (typeof target.select === "function") target.select();
      }, 25);
    }
  }

  // Override global focus behavior for newly added rows in Loan / GV / Const tables
  ["loanDetailBody", "gvDetailBody", "constDetailBody"].forEach(tbodyId => {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1 && node.tagName === "TR") {
            // FIX 2: 2nd Last Row Fix — copy values from the row right above the new row
            const rows = Array.from(tbody.querySelectorAll("tr"));
            if (rows.length >= 2) {
              const secondLastRow = rows[rows.length - 2];
              const newRow = rows[rows.length - 1];
              const copyClasses = [
                ".l-r-date", ".l-r-dir", ".l-r-mode", ".l-r-rem",
                ".gv-r-date", ".gv-r-coa", ".gv-r-vendor", ".gv-r-mode", ".gv-r-rem",
                ".c-r-date", ".c-r-item", ".c-r-uom", ".c-r-rate", ".c-r-rem"
              ];
              copyClasses.forEach(sel => {
                const src = secondLastRow.querySelector(sel);
                const dst = newRow.querySelector(sel);
                if (src && dst && !dst.value) {
                  dst.value = src.value;
                  dst.dispatchEvent(new Event("change", { bubbles: true }));
                }
              });
            }
            // Start cursor at DATE field on the new row
            focusDateFieldOfRow(node);
          }
        });
      });
    });
    observer.observe(tbody, { childList: true });
  });

  // -----------------------------------------------------------------------
  // FIX 3: Single-Field Copy Shortcut — Alt + D or Ctrl + '
  // (Alt + C still copies the ENTIRE row above!)
  // -----------------------------------------------------------------------
  document.addEventListener("keydown", function (e) {
    const isSingleCopy = (e.altKey && (e.key === "d" || e.key === "D")) || (e.ctrlKey && e.key === "'");
    if (!isSingleCopy) return;

    const active = document.activeElement;
    if (!active) return;
    const tr = active.closest("tr");
    if (!tr || !tr.parentElement) return;
    const tbody = tr.parentElement;
    if (!["loanDetailBody", "gvDetailBody", "constDetailBody"].includes(tbody.id)) return;

    const rows = Array.from(tbody.querySelectorAll("tr"));
    const rowIdx = rows.indexOf(tr);
    if (rowIdx <= 0) return;

    const prevTr = rows[rowIdx - 1];
    const td = active.closest("td");
    if (!td) return;
    const cellIdx = Array.from(tr.children).indexOf(td);
    const prevTd = prevTr.children[cellIdx];
    if (!prevTd) return;

    const prevControl = prevTd.querySelector("select, input:not([type='hidden']), textarea");
    if (!prevControl) return;

    e.preventDefault();
    e.stopPropagation();

    if (active.classList.contains("combo-input")) {
      const currSel = td.querySelector("select");
      const prevSel = prevTd.querySelector("select");
      if (currSel && prevSel) {
        currSel.value = prevSel.value;
        const opt = Array.from(currSel.options).find(o => o.value === prevSel.value);
        active.value = opt ? opt.text : prevControl.value;
        currSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    } else {
      active.value = prevControl.value;
      active.dispatchEvent(new Event("input", { bubbles: true }));
      active.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });

  // -----------------------------------------------------------------------
  // FIX 4: Auto-append Grand Total row to ALL Report Tables
  // -----------------------------------------------------------------------
  function parseNumericCell(txt) {
    if (!txt) return null;
    const cleaned = String(txt).replace(/,/g, "").trim();
    if (cleaned === "" || cleaned === "-" || cleaned === "—") return null;
    if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
    return parseFloat(cleaned);
  }

  function appendTotalsRowToTable(table) {
    if (!table || !table.tBodies || !table.tBodies.length) return;
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.rows).filter(r => !r.classList.contains("auto-total-row"));
    if (!rows.length) return;

    // Remove existing auto total row if re-rendering
    Array.from(tbody.querySelectorAll(".auto-total-row")).forEach(el => el.remove());

    const colCount = rows[0].cells.length;
    const sums = new Array(colCount).fill(0);
    const hasNumeric = new Array(colCount).fill(false);

    rows.forEach(r => {
      for (let c = 0; c < colCount; c++) {
        const cell = r.cells[c];
        if (!cell) continue;
        const txt = cell.textContent.trim();
        // Skip date columns (DD-MM-YYYY) or voucher numbers
        if (cell.classList.contains("date-col") || /^\d{2}-\d{2}-\d{4}$/.test(txt)) continue;
        const val = parseNumericCell(txt);
        if (val !== null) {
          sums[c] += val;
          hasNumeric[c] = true;
        }
      }
    });

    if (!hasNumeric.some(Boolean)) return;

    const totalTr = document.createElement("tr");
    totalTr.className = "auto-total-row total-row";
    totalTr.style.fontWeight = "800";
    totalTr.style.background = "#e2e8f0";
    totalTr.style.borderTop = "2px solid #334155";

    for (let c = 0; c < colCount; c++) {
      const td = document.createElement("td");
      if (c === 0) {
        td.textContent = "TOTAL";
      } else if (hasNumeric[c]) {
        td.className = "num";
        td.textContent = sums[c].toLocaleString("en-US", { maximumFractionDigits: 2 });
      } else {
        td.textContent = "";
      }
      totalTr.appendChild(td);
    }
    tbody.appendChild(totalTr);
  }

  ["reportPreviewBox", "pdfModalBody"].forEach(id => {
    const container = document.getElementById(id);
    if (!container) return;
    const obs = new MutationObserver(() => {
      container.querySelectorAll("table").forEach(appendTotalsRowToTable);
    });
    obs.observe(container, { childList: true, subtree: true });
  });
})();
