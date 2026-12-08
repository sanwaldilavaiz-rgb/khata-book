// =========================================================================
// construction_and_coa.js
// 1) Clean COA Merge into state.coa + renderCoaTable() Sync
// 2) Step-by-Step Cascading Voucher Logic:
//    - Title / Hint: ONLY 2-step / 3-step Heads (xx-xx or xx-xx-xx)
//    - Party / Account * & Line Account / Combo: 9-digit Accounts (xx-xx-xx-xxx)
//      filtered automatically by selected Title / Hint (and search input)
//    - Preserves selected values without resetting when moving to next field
// =========================================================================

(function () {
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

  // Clean 2-step & 3-step Hints ONLY (NO 9-digit accounts here)
  const STEP_3_HINTS = [
    { prefix: "04-50", label: "CON — Construction Vendors (04-50)", type: "expense" },
    { prefix: "04-50-01", label: "BUM — Bait ul Mussa Vendors (04-50-01)", type: "expense" },
    { prefix: "04-50-02", label: "SHA — Sanwal House Vendors (04-50-02)", type: "expense" },
    { prefix: "03-02-02", label: "WJH — Wedding Jaheez (03-02-02)", type: "expense" },
    { prefix: "03-02-03", label: "WMG — Wedding Management (03-02-03)", type: "expense" },
    { prefix: "01-05-01", label: "INC — General Income Parties (01-05-01)", type: "income" }
  ];

  let isUpdatingCoa = false;

  function removeFloatingTopPanel() {
    const oldPanel = document.getElementById("cVoucherPanel");
    if (oldPanel && oldPanel.parentNode) oldPanel.parentNode.removeChild(oldPanel);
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

  // Extract 2-step or 3-step prefix from Title / Hint (e.g. "(04-50-02)" -> "04-50-02", "(02-07-01)" -> "02-07-01")
  function extractHintPrefix(hintSelect) {
    if (!hintSelect) return "";
    const opt = hintSelect.options[hintSelect.selectedIndex];
    const txt = `${hintSelect.value || ""} ${opt?.textContent || ""}`;
    const m3 = txt.match(/(\d{2}-\d{2}-\d{2})(?!-\d)/);
    if (m3) return m3[1];
    const m2 = txt.match(/(\d{2}-\d{2})(?!-\d)/);
    if (m2) return m2[1];
    return "";
  }

  function findFormSelects() {
    const allSelects = Array.from(document.querySelectorAll("select"));
    let hintSelect = null;
    let partySelect = null;
    let cashBankSelect = null;
    const lineSelects = [];

    allSelects.forEach(sel => {
      const id = (sel.id || "").toLowerCase();
      const opts = Array.from(sel.options);
      const hasParenCode = opts.some(o => /\(\d{2}-\d{2}(?:-\d{2})?\)/.test(o.textContent || ""));
      const has9Digit = opts.some(o => /^\d{2}-\d{2}-\d{2}-\d{3}/.test((o.value || "").trim()) || /^\d{2}-\d{2}-\d{2}-\d{3}/.test((o.textContent || "").trim()));
      const isCashOnly = opts.some(o => (o.value || "").startsWith("05-01")) && !opts.some(o => (o.value || "").startsWith("02-") || (o.value || "").startsWith("04-"));

      if (id.includes("hint") || id.includes("sub") || hasParenCode) {
        hintSelect = sel;
      } else if (id.includes("party") || id.includes("head") || (sel.closest("td, div")?.textContent || "").includes("Party / Account")) {
        if (!partySelect && !isCashOnly) partySelect = sel;
      } else if (isCashOnly || id.includes("cash") || id.includes("bank")) {
        cashBankSelect = sel;
      } else if (has9Digit || sel.closest("table")) {
        lineSelects.push(sel);
      }
    });

    return { hintSelect, partySelect, cashBankSelect, lineSelects };
  }

  // Clean Title / Hint so it ONLY has 2-step / 3-step codes (never 9-digit xx-xx-xx-xxx)
  function cleanAndPopulateHints(hintSelect) {
    if (!hintSelect) return;
    const prevVal = hintSelect.value;

    // Remove any 9-digit options that accidentally got added earlier
    Array.from(hintSelect.options).forEach(opt => {
      const combo = `${opt.value} ${opt.textContent}`;
      if (/\d{2}-\d{2}-\d{2}-\d{3}/.test(combo)) {
        opt.remove();
      }
    });

    // Also add any new 3-step heads (xx-xx-000) created by user in live COA
    const liveAccounts = getLiveCOA();
    const existingText = new Set(Array.from(hintSelect.options).map(o => o.textContent.trim()));

    STEP_3_HINTS.forEach(h => {
      if (!Array.from(hintSelect.options).some(o => (o.textContent || "").includes(`(${h.prefix})`))) {
        const opt = document.createElement("option");
        opt.value = h.prefix;
        opt.textContent = h.label;
        hintSelect.appendChild(opt);
      }
    });

    liveAccounts
      .filter(a => /^\d{2}-\d{2}-\d{2}-000$/.test(a.code))
      .forEach(a => {
        const p3 = a.code.slice(0, 8); // xx-xx-xx
        if (!Array.from(hintSelect.options).some(o => (o.textContent || "").includes(`(${p3})`))) {
          const tag = a.name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase() || "COA";
          const label = `${tag} — ${a.name} (${p3})`;
          if (!existingText.has(label)) {
            const opt = document.createElement("option");
            opt.value = p3;
            opt.textContent = label;
            hintSelect.appendChild(opt);
            existingText.add(label);
          }
        }
      });

    if (prevVal && Array.from(hintSelect.options).some(o => o.value === prevVal)) {
      hintSelect.value = prevVal;
    }
  }

  // Populate 9-digit leaf accounts (xx-xx-xx-xxx where last 3 digits != 000) into target <select>
  // Filtered by selected Title / Hint prefix when chosen, while preserving current selection!
  function populate9DigitSelect(sel, prefixFilter, searchTerm) {
    if (!sel) return;
    const savedVal = sel.value;
    const liveAccounts = getLiveCOA();

    // Only 9-digit operational accounts (exclude -000 group headers)
    let leafAccounts = liveAccounts.filter(a => /^\d{2}-\d{2}-\d{2}-\d{3}$/.test(a.code) && !a.code.endsWith("-000"));

    if (prefixFilter) {
      const matched = leafAccounts.filter(a => a.code.startsWith(prefixFilter));
      if (matched.length > 0) {
        leafAccounts = matched;
      }
    }

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const searched = leafAccounts.filter(a => a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q));
      if (searched.length > 0) {
        leafAccounts = searched;
      }
    }

    const firstOpt = sel.options[0] && !/^\d{2}-\d{2}/.test(sel.options[0].value)
      ? `<option value="${sel.options[0].value}">${sel.options[0].textContent}</option>`
      : `<option value="">-- Select 9-Digit Account --</option>`;

    // Ensure savedVal stays present even if user switches fields so selection never vanishes
    if (savedVal && /^\d{2}-\d{2}-\d{2}-\d{3}$/.test(savedVal) && !leafAccounts.some(a => a.code === savedVal)) {
      const found = liveAccounts.find(a => a.code === savedVal);
      if (found) leafAccounts.unshift(found);
    }

    sel.innerHTML = firstOpt + leafAccounts
      .map(a => `<option value="${a.code}">${a.code} — ${a.name}</option>`)
      .join("");

    if (savedVal && Array.from(sel.options).some(o => o.value === savedVal)) {
      sel.value = savedVal;
    }
  }

  window.syncCascadingVoucherFields = function (forceRefresh) {
    removeFloatingTopPanel();
    const { hintSelect, partySelect, lineSelects } = findFormSelects();

    cleanAndPopulateHints(hintSelect);

    const prefix = extractHintPrefix(hintSelect);
    const partySearchInput = Array.from(document.querySelectorAll("input[type='text'], input:not([type])"))
      .find(inp => (inp.placeholder || "").toLowerCase().includes("search party"));
    const searchQ = (partySearchInput?.value || "").trim();

    if (partySelect) {
      populate9DigitSelect(partySelect, prefix, searchQ);
    }

    lineSelects.forEach(ls => {
      // Do not overwrite while user has an active selection unless hint changed
      if (forceRefresh || !ls.value) {
        populate9DigitSelect(ls, prefix, "");
      } else {
        populate9DigitSelect(ls, prefix, "");
      }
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
      window.syncCascadingVoucherFields(false);
    } finally {
      isUpdatingCoa = false;
    }
  };

  if (typeof window.renderCoaTable === "function") {
    const origRenderCoaTable = window.renderCoaTable;
    window.renderCoaTable = function (...args) {
      mergeIntoStateCoa();
      const res = origRenderCoaTable.apply(this, args);
      try { window.syncCascadingVoucherFields(false); } catch (e) {}
      return res;
    };
  }

  ["editCoaAccount", "deleteCoaAccount", "saveState"].forEach(fnName => {
    if (typeof window[fnName] === "function") {
      const origFn = window[fnName];
      window[fnName] = function (...args) {
        const res = origFn.apply(this, args);
        setTimeout(() => {
          mergeIntoStateCoa();
          window.syncCascadingVoucherFields(false);
        }, 50);
        return res;
      };
    }
  });

  // Listen to Title / Hint change -> cascade filter Party / Account & Line Account
  document.addEventListener("change", function (e) {
    const target = e.target;
    if (!target || target.tagName !== "SELECT") return;
    const { hintSelect } = findFormSelects();
    if (target === hintSelect) {
      setTimeout(() => window.syncCascadingVoucherFields(true), 30);
    }
  }, true);

  // Listen to Party search box input without wiping selected value
  document.addEventListener("input", function (e) {
    const target = e.target;
    if (target && target.tagName === "INPUT" && (target.placeholder || "").toLowerCase().includes("search party")) {
      window.syncCascadingVoucherFields(false);
    }
  }, true);

  window.addEventListener("DOMContentLoaded", function () {
    window.applyCoaToStateAndTable();
    setTimeout(window.applyCoaToStateAndTable, 600);
  });
})();
