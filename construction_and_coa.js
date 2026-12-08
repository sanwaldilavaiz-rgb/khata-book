// =========================================================================
// construction_and_coa.js
// 1) Clean COA Merge into state.coa + renderCoaTable() Sync
// 2) Instant Sync of All Live/New/Edited COA Accounts into Main Voucher Dropdowns
//    (Party / Account & Line Account / Combo) when EXC / Construction (04) is used
// 3) Construction (04) Full / Partial / Unpaid & Separate Vendor Balance Helpers
// =========================================================================

(function () {
  // 1. User's Chart of Accounts List
  const CUSTOM_COA_ACCOUNTS = [
    // --- Construction Vendors (04-50) ---
    { code: "04-50-00-000", name: "Construction Vendors", type: "expense" },
    { code: "04-50-01-000", name: "Bait ul Mussa", type: "expense" },
    { code: "04-50-02-000", name: "Sanwal House", type: "expense" },

    // Bait ul Mussa (04-50-01-xxx)
    { code: "04-50-01-001", name: "Butt Bricks Pattoki", type: "expense" },
    { code: "04-50-01-002", name: "Liaquat Ali Contractor", type: "expense" },
    { code: "04-50-01-003", name: "Daily wage Laboure", type: "expense" },
    { code: "04-50-01-004", name: "Lateef Building Material store", type: "expense" },
    { code: "04-50-01-006", name: "Local Markete", type: "expense" },
    { code: "04-50-01-007", name: "Razaqiya Bricks Sher Nagar", type: "expense" },
    { code: "04-50-01-008", name: "Rikshaw Driver", type: "expense" },
    { code: "04-50-01-009", name: "Vendor Unfinded", type: "expense" },

    // Sanwal House (04-50-02-xxx)
    { code: "04-50-02-001", name: "Arif Building Material Store Habibabaad", type: "expense" },
    { code: "04-50-02-002", name: "Daily wage Laboure", type: "expense" },
    { code: "04-50-02-003", name: "Farman Sons Lahore", type: "expense" },
    { code: "04-50-02-004", name: "Hafiz Plumber Habibabad", type: "expense" },
    { code: "04-50-02-005", name: "Iqbal Contractor", type: "expense" },
    { code: "04-50-02-006", name: "Irfan Manzoor", type: "expense" },
    { code: "04-50-02-007", name: "Local Markete", type: "expense" },
    { code: "04-50-02-008", name: "M.J Tiles (Set 1)", type: "expense" },
    { code: "04-50-02-009", name: "M.J Tiles (Set 2)", type: "expense" },
    { code: "04-50-02-010", name: "Misc Vendors", type: "expense" },
    { code: "04-50-02-011", name: "Mustafai Building material", type: "expense" },
    { code: "04-50-02-012", name: "Pakistan Electric Store Pattoki", type: "expense" },
    { code: "04-50-02-013", name: "Qadri Brick Company Habibabad", type: "expense" },
    { code: "04-50-02-014", name: "Rana Maqsood Hotel", type: "expense" },
    { code: "04-50-02-015", name: "Shahid karyana Store Habibabad", type: "expense" },
    { code: "04-50-02-016", name: "Usman Marble Habibabad", type: "expense" },
    { code: "04-50-02-017", name: "Anwar Electretion", type: "expense" },
    { code: "04-50-02-018", name: "Majid Welder Haibabad", type: "expense" },

    // --- 01-05 Income Accounts ---
    { code: "01-05-01-001", name: "Muhammad Yasin", type: "income" },
    { code: "01-05-01-002", name: "Pro.Zahid Mahmood Vance", type: "income" },
    { code: "01-05-01-003", name: "Mirza Zain", type: "income" },

    // --- 02-10, 02-11, 02-12 Accounts ---
    { code: "02-10-01-001", name: "Ch.Muhammad Younas", type: "expense" },
    { code: "02-10-01-003", name: "Cricut City Mobile", type: "expense" },
    { code: "02-10-01-004", name: "Makkah Electronic Pattoki", type: "expense" },
    { code: "02-10-01-005", name: "Naeem Electronics", type: "expense" },
    { code: "02-11-01-001", name: "Zoya Qazi", type: "expense" },
    { code: "02-11-01-002", name: "Hani Riaz", type: "expense" },
    { code: "02-12-01-001", name: "Peer Asif Raza", type: "expense" },
    { code: "02-12-01-002", name: "Imran Khan Driver CEO Sb.", type: "expense" },
    { code: "02-12-01-003", name: "Mahmood ul Hassan Sheikh", type: "expense" },
    { code: "02-12-01-004", name: "Naeem Raza", type: "expense" },
    { code: "02-12-01-005", name: "Azhar Ayoub Telephone Operator", type: "expense" },

    // --- Wedding Jaheez (03-02-02) ---
    { code: "03-02-02-000", name: "Wedding Jaheez", type: "expense" },
    { code: "03-02-02-001", name: "Artificial Nails", type: "expense" },
    { code: "03-02-02-002", name: "Bags", type: "expense" },
    { code: "03-02-02-003", name: "Can-Can (Skirt Support)", type: "expense" },
    { code: "03-02-02-004", name: "Cap / Cape", type: "expense" },
    { code: "03-02-02-005", name: "Dinner Set", type: "expense" },
    { code: "03-02-02-006", name: "Dupatta", type: "expense" },
    { code: "03-02-02-007", name: "Fabric (Kapra)", type: "expense" },
    { code: "03-02-02-008", name: "Garment Bags", type: "expense" },
    { code: "03-02-02-009", name: "Hair Straightener", type: "expense" },
    { code: "03-02-02-010", name: "Handbag", type: "expense" },
    { code: "03-02-02-011", name: "Hangers", type: "expense" },
    { code: "03-02-02-012", name: "Jewelry", type: "expense" },
    { code: "03-02-02-013", name: "Lehenga", type: "expense" },
    { code: "03-02-02-014", name: "Piping (Maghzi)", type: "expense" },
    { code: "03-02-02-015", name: "Plastic Utensils", type: "expense" },
    { code: "03-02-02-016", name: "Pressure Cooker", type: "expense" },
    { code: "03-02-02-017", name: "Rolling Pin & Board (Belan Chakla)", type: "expense" },
    { code: "03-02-02-018", name: "Shawl Leadies", type: "expense" },
    { code: "03-02-02-019", name: "Shawl Gents", type: "expense" },
    { code: "03-02-02-020", name: "Shoes leadies", type: "expense" },
    { code: "03-02-02-021", name: "Shoes gents", type: "expense" },
    { code: "03-02-02-022", name: "Suit leadies", type: "expense" },
    { code: "03-02-02-023", name: "Suit Gentes", type: "expense" },
    { code: "03-02-02-024", name: "Trouser", type: "expense" },
    { code: "03-02-02-025", name: "Waistcoat", type: "expense" },

    // --- Wedding Management (03-02-03) ---
    { code: "03-02-03-000", name: "Wedding Management", type: "expense" },
    { code: "03-02-03-001", name: "Arshad Faqeer", type: "expense" },
    { code: "03-02-03-002", name: "Catering on Mehndi", type: "expense" },
    { code: "03-02-03-003", name: "Cauldron Rent (Degh Rent)", type: "expense" },
    { code: "03-02-03-004", name: "Chicken", type: "expense" },
    { code: "03-02-03-005", name: "Cold Drinks & Water", type: "expense" },
    { code: "03-02-03-006", name: "Firewood (Lakriyan)", type: "expense" },
    { code: "03-02-03-007", name: "Gas Cylinder", type: "expense" },
    { code: "03-02-03-008", name: "Grocery Items (Kiryana)", type: "expense" },
    { code: "03-02-03-009", name: "Hanif Christian (Masihi)", type: "expense" },
    { code: "03-02-03-010", name: "Ice", type: "expense" },
    { code: "03-02-03-011", name: "Firewood", type: "expense" },
    { code: "03-02-03-012", name: "Khalifa Jafar", type: "expense" },
    { code: "03-02-03-013", name: "Laagi - Sakina Bibi", type: "expense" },
    { code: "03-02-03-014", name: "Marriage Hall Charges", type: "expense" },
    { code: "03-02-03-015", name: "Meat (Mutton/Beef)", type: "expense" },
    { code: "03-02-03-016", name: "Mehndi Supplies / Items", type: "expense" },
    { code: "03-02-03-017", name: "Miscellaneous", type: "expense" },
    { code: "03-02-03-018", name: "Miscellaneous Expenses", type: "expense" },
    { code: "03-02-03-019", name: "Miscellaneous, Vegetables, Cold Drinks, Ice, etc.", type: "expense" },
    { code: "03-02-03-020", name: "Movie Maker / Videography", type: "expense" },
    { code: "03-02-03-021", name: "Movies & Sound System", type: "expense" },
    { code: "03-02-03-022", name: "Muhammad Arshad Kaka", type: "expense" },
    { code: "03-02-03-023", name: "Petrol / Fuel", type: "expense" },
    { code: "03-02-03-024", name: "Puffed Rice & Makhana (Phulian Makhane)", type: "expense" },
    { code: "03-02-03-025", name: "Roti / Naan", type: "expense" },
    { code: "03-02-03-026", name: "Vegetables (Sabzi Tarkari)", type: "expense" }
  ];

  let isUpdatingCoa = false;

  // Remove old floating top panel if present so main Voucher Entry Form stays clean
  function removeFloatingTopPanel() {
    const oldPanel = document.getElementById("cVoucherPanel");
    if (oldPanel && oldPanel.parentNode) {
      oldPanel.parentNode.removeChild(oldPanel);
    }
  }

  function ensureCoaArrayOnState() {
    if (typeof state !== "object" || state === null) return null;
    if (!Array.isArray(state.coa)) state.coa = [];
    return state.coa;
  }

  function mergeIntoStateCoa() {
    const coaArr = ensureCoaArrayOnState();
    if (!coaArr) return false;

    let added = false;
    const existingCodes = new Set(coaArr.map(item => String(item?.code || "").trim()));

    if (typeof DEFAULT_COA !== "undefined" && Array.isArray(DEFAULT_COA)) {
      DEFAULT_COA.forEach(defItem => {
        const code = String(defItem?.code || "").trim();
        if (code && !existingCodes.has(code)) {
          coaArr.push({ code, name: defItem.name, type: defItem.type || "expense" });
          existingCodes.add(code);
          added = true;
        }
      });
    }

    CUSTOM_COA_ACCOUNTS.forEach(item => {
      const code = String(item.code || "").trim();
      if (code && !existingCodes.has(code)) {
        coaArr.push({ code, name: item.name, type: item.type || "expense" });
        existingCodes.add(code);
        added = true;
      }
    });

    return added;
  }

  function getLiveCOA() {
    const coaArr = (typeof state === "object" && state !== null && Array.isArray(state.coa))
      ? state.coa
      : CUSTOM_COA_ACCOUNTS;
    return coaArr
      .filter(a => a && a.code)
      .map(a => ({
        code: String(a.code).trim(),
        name: String(a.name || "").trim(),
        type: String(a.type || "expense").trim()
      }));
  }

  function isConstructionHintSelected() {
    return Array.from(document.querySelectorAll("select")).some(sel => {
      const txt = (sel.options[sel.selectedIndex]?.textContent || "").toUpperCase();
      const val = (sel.value || "").toUpperCase();
      return val.includes("EXC") || txt.includes("EXC") || txt.includes("CONSTRUCTION");
    });
  }

  // Sync ALL live/new/edited COA accounts into ALL existing Voucher <select> dropdowns
  window.syncAllVoucherDropdownsWithLiveCOA = function () {
    removeFloatingTopPanel();
    const liveAccounts = getLiveCOA();
    if (!liveAccounts.length) return;

    const excMode = isConstructionHintSelected();

    document.querySelectorAll("select").forEach(sel => {
      const opts = Array.from(sel.options);
      const hasCoaOpt = opts.some(o => /^\d{2}(?:-\d{2,3})*/.test((o.value || "").trim()));
      if (!hasCoaOpt) return;

      const existingMap = new Map(opts.map(o => [(o.value || "").trim(), o]));
      const nonEmpty = opts.map(o => (o.value || "").trim()).filter(v => /^\d{2}/.test(v));
      const prefixes = new Set(nonEmpty.map(v => v.slice(0, 2)));
      const cashOnly = prefixes.size === 1 && prefixes.has("05");

      liveAccounts.forEach(acc => {
        if (cashOnly && !acc.code.startsWith("05-")) return;
        const label = `${acc.code} — ${acc.name}`;
        const ex = existingMap.get(acc.code);
        if (ex) {
          if (ex.textContent !== label) ex.textContent = label;
        } else {
          const opt = document.createElement("option");
          opt.value = acc.code;
          opt.textContent = label;
          if (excMode && acc.code.startsWith("04-")) {
            opt.setAttribute("data-exc-priority", "1");
          }
          sel.appendChild(opt);
          existingMap.set(acc.code, opt);
        }
      });
    });
  };

  window.applyCoaToStateAndTable = function () {
    if (isUpdatingCoa) return;
    isUpdatingCoa = true;
    try {
      removeFloatingTopPanel();
      const added = mergeIntoStateCoa();
      if (added && typeof renderCoaTable === "function") {
        try { renderCoaTable(); } catch (e) {}
      }
      window.syncAllVoucherDropdownsWithLiveCOA();
    } finally {
      isUpdatingCoa = false;
    }
  };

  if (typeof window.renderCoaTable === "function") {
    const origRenderCoaTable = window.renderCoaTable;
    window.renderCoaTable = function (...args) {
      mergeIntoStateCoa();
      const res = origRenderCoaTable.apply(this, args);
      try { window.syncAllVoucherDropdownsWithLiveCOA(); } catch (e) {}
      return res;
    };
  }

  ["editCoaAccount", "deleteCoaAccount", "saveState", "onCombinedCodeChange"].forEach(fnName => {
    if (typeof window[fnName] === "function") {
      const origFn = window[fnName];
      window[fnName] = function (...args) {
        const res = origFn.apply(this, args);
        setTimeout(() => {
          mergeIntoStateCoa();
          window.syncAllVoucherDropdownsWithLiveCOA();
        }, 50);
        return res;
      };
    }
  });

  // Helper for Full / Partial / Unpaid & Separate Vendor Balance Payment lines
  window.pushConstructionVoucherLines = function (linesArr, payload) {
    if (!Array.isArray(linesArr)) return linesArr;

    const total = Number(payload.amount) || 0;
    const paid = payload.payMode === "full"
      ? total
      : payload.payMode === "unpaid"
        ? 0
        : (Number(payload.paidAmount) || 0);
    const remaining = Math.max(0, total - paid);

    if (remaining === 0) {
      linesArr.push({
        code: payload.materialCode,
        name: payload.materialName,
        uom: payload.uom || "",
        qty: Number(payload.qty) || 0,
        rate: Number(payload.rate) || 0,
        debit: total,
        credit: 0,
        payStatus: "Full Paid",
        balanceDue: 0,
        remarks: payload.remarks || ""
      });
      linesArr.push({
        code: payload.cashBankCode,
        name: payload.cashBankName,
        uom: "",
        qty: 0,
        rate: 0,
        debit: 0,
        credit: total,
        payStatus: "Full Paid",
        balanceDue: 0,
        remarks: payload.remarks || ""
      });
    } else {
      linesArr.push({
        code: payload.materialCode,
        name: payload.materialName,
        uom: payload.uom || "",
        qty: Number(payload.qty) || 0,
        rate: Number(payload.rate) || 0,
        debit: total,
        credit: 0,
        payStatus: paid > 0 ? "Partial Paid" : "Unpaid",
        balanceDue: remaining,
        remarks: payload.remarks || ""
      });
      linesArr.push({
        code: payload.vendorCode,
        name: payload.vendorName,
        uom: "",
        qty: 0,
        rate: 0,
        debit: 0,
        credit: total,
        payStatus: paid > 0 ? "Partial Paid" : "Unpaid",
        balanceDue: remaining,
        remarks: `Bill booked (Remaining payable: ${remaining})`
      });

      if (paid > 0) {
        linesArr.push({
          code: payload.vendorCode,
          name: payload.vendorName,
          uom: "",
          qty: 0,
          rate: 0,
          debit: paid,
          credit: 0,
          payStatus: "Partial Settlement",
          balanceDue: remaining,
          remarks: `Partial paid (Baqi: ${remaining})`
        });
        linesArr.push({
          code: payload.cashBankCode,
          name: payload.cashBankName,
          uom: "",
          qty: 0,
          rate: 0,
          debit: 0,
          credit: paid,
          payStatus: "Partial Settlement",
          balanceDue: remaining,
          remarks: payload.remarks || ""
        });
      }
    }

    return linesArr;
  };

  document.addEventListener("change", function () {
    setTimeout(window.syncAllVoucherDropdownsWithLiveCOA, 40);
  }, true);

  document.addEventListener("focusin", function (e) {
    if (e.target && e.target.tagName === "SELECT") {
      window.syncAllVoucherDropdownsWithLiveCOA();
    }
  }, true);

  window.addEventListener("DOMContentLoaded", function () {
    window.applyCoaToStateAndTable();
    setTimeout(window.applyCoaToStateAndTable, 600);
  });
})();
