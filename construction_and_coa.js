(function () {
  const CUSTOM_COA_ACCOUNTS = [
    { code: "04-50-00-000", name: "Construction Vendors", type: "expense" },
    { code: "04-50-01-000", name: "Bait ul Mussa", type: "expense" },
    { code: "04-50-02-000", name: "Sanwal House", type: "expense" },

    { code: "04-50-01-001", name: "Butt Bricks Pattoki", type: "expense" },
    { code: "04-50-01-002", name: "Liaquat Ali Contractor", type: "expense" },
    { code: "04-50-01-003", name: "Daily wage Laboure", type: "expense" },
    { code: "04-50-01-004", name: "Lateef Building Material store", type: "expense" },
    { code: "04-50-01-006", name: "Local Markete", type: "expense" },
    { code: "04-50-01-007", name: "Razaqiya Bricks Sher Nagar", type: "expense" },
    { code: "04-50-01-008", name: "Rikshaw Driver", type: "expense" },
    { code: "04-50-01-009", name: "Vendor Unfinded", type: "expense" },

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

    { code: "01-05-01-001", name: "Muhammad Yasin", type: "income" },
    { code: "01-05-01-002", name: "Pro.Zahid Mahmood Vance", type: "income" },
    { code: "01-05-01-003", name: "Mirza Zain", type: "income" },

    { code: "02-10-01-001", name: "Ch.Muhammad Younas", type: "expense" },
    { code: "20-01-03-003", name: "Cricut City Mobile", type: "expense" },
    { code: "20-01-03-001", name: "Makkah Electronic Pattoki", type: "expense" },
    { code: "20-01-03-002", name: "Naeem Electronics", type: "expense" },
    { code: "02-11-01-001", name: "Zoya Qazi", type: "expense" },
    { code: "02-11-01-002", name: "Hani Riaz", type: "expense" },
    { code: "02-12-01-001", name: "Peer Asif Raza", type: "expense" },
    { code: "02-12-01-002", name: "Imran Khan Driver CEO Sb.", type: "expense" },
    { code: "02-12-01-003", name: "Mahmood ul Hassan Sheikh", type: "expense" },
    { code: "02-12-01-004", name: "Naeem Raza", type: "expense" },
    { code: "02-12-01-005", name: "Azhar Ayoub Telephone Operator", type: "expense" },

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

  const CONSTRUCTION_04_50_HINTS = [
    { code: "CON", prefix: "04-50", label: "CON — Construction Vendors (04-50)" },
    { code: "BUM", prefix: "04-50-01", label: "BUM — Bait ul Mussa (04-50-01)" },
    { code: "SHA", prefix: "04-50-02", label: "SHA — Sanwal House (04-50-02)" }
  ];

  let isUpdating = false;
  let syncTimer = null;

  function mergeIntoStateCoa() {
    if (typeof state !== "object" || state === null) return false;
    if (!Array.isArray(state.coa)) state.coa = [];
    let added = false;
    const existingCodes = new Set(state.coa.map(item => String(item?.code || "").trim()));

    CUSTOM_COA_ACCOUNTS.forEach(item => {
      const code = String(item.code || "").trim();
      if (code && !existingCodes.has(code)) {
        state.coa.push({ code, name: item.name, type: item.type || "expense" });
        existingCodes.add(code);
        added = true;
      }
    });

    if (added) {
      state.coa.sort((a, b) => String(a.code || "").localeCompare(String(b.code || ""), undefined, { numeric: true }));
    }
    return added;
  }

  function getActiveHintPrefix() {
    const subSel = document.getElementById("vSubHint");
    if (!subSel) return "";
    const val = (subSel.value || "").trim().toUpperCase();
    if (val === "CON" || val === "04-50") return "04-50";
    if (val === "BUM" || val === "04-50-01") return "04-50-01";
    if (val === "SHA" || val === "04-50-02") return "04-50-02";
    const opt = subSel.options[subSel.selectedIndex];
    const m = (opt?.textContent || "").match(/\((\d{2}-\d{2}(?:-\d{2})?)\)/);
    return m ? m[1] : "";
  }

  function patchHintDropdown() {
    const sel = document.getElementById("vSubHint");
    if (!sel) return;
    const prevVal = sel.value;

    Array.from(sel.options).forEach(opt => {
      const combo = `${opt.value || ""} ${opt.textContent || ""}`;
      if (/\b02-07(?:-\d{2,3})?\b/.test(combo)) opt.remove();
    });

    CONSTRUCTION_04_50_HINTS.forEach(h => {
      const exists = Array.from(sel.options).some(o => o.value === h.code || (o.textContent || "").includes(`(${h.prefix})`));
      if (!exists) {
        const opt = document.createElement("option");
        opt.value = h.code;
        opt.textContent = h.label;
        sel.appendChild(opt);
      }
    });

    if (prevVal && Array.from(sel.options).some(o => o.value === prevVal)) {
      sel.value = prevVal;
    }
  }

  function syncPartyDropdownCleanly() {
    const sel = document.getElementById("vVendor");
    if (!sel) return;

    const prevVal = sel.value;
    const prevCode = prevVal ? prevVal.split(" — ")[0].trim() : "";
    const q = (document.getElementById("vVendorSearch")?.value || "").trim().toLowerCase();
    const vType = document.getElementById("vType")?.value || "expense";
    const prefix = getActiveHintPrefix();
    const liveCoa = Array.isArray(state?.coa) ? state.coa : CUSTOM_COA_ACCOUNTS;

    let pool = liveCoa.filter(c => {
      const code = String(c.code || "").trim();
      const name = String(c.name || "").trim();
      if (!code || code.startsWith("05-") || code.endsWith("-000")) return false;

      const isLeaf =
        /^\d{2}-\d{2}-\d{2}-\d{3}$/.test(code) ||
        code.startsWith("04-50-") ||
        code.split("-").length >= 3;
      if (!isLeaf) return false;

      if (prefix.startsWith("04")) {
        if (!code.startsWith(prefix)) return false;
      } else if (vType === "expense" && !q) {
        if (!code.startsWith("04-") && !code.startsWith("02-")) return false;
      }

      if (!q) return true;
      return code.toLowerCase().includes(q) || name.toLowerCase().includes(q);
    });

    // Fallback: if prefix filtered out a searched item (e.g. searching 04-50-02 while BUM 04-50-01 is selected), search all 04- first, then all COA
    if (q && pool.length === 0) {
      pool = liveCoa.filter(c => {
        const code = String(c.code || "").trim();
        const name = String(c.name || "").trim();
        return code.startsWith("04-") && !code.endsWith("-000") && (code.toLowerCase().includes(q) || name.toLowerCase().includes(q));
      });
    }
    if (q && pool.length === 0) {
      pool = liveCoa.filter(c => {
        const code = String(c.code || "").trim();
        const name = String(c.name || "").trim();
        return code && !code.startsWith("05-") && !code.endsWith("-000") && (code.toLowerCase().includes(q) || name.toLowerCase().includes(q));
      });
    }

    pool.sort((a, b) => String(a.code || "").localeCompare(String(b.code || ""), undefined, { numeric: true }));

    sel.innerHTML =
      `<option value="">-- Select Party / Vendor / Project Head --</option>` +
      pool.map(a => {
        const fullLabel = `${a.code} — ${a.name}`;
        return `<option value="${fullLabel.replace(/"/g, "&quot;")}">${fullLabel}</option>`;
      }).join("");

    if (q && pool.length > 0) {
      const matched = pool.find(a => `${a.code} — ${a.name}`.toLowerCase().includes(q)) || pool[0];
      sel.value = `${matched.code} — ${matched.name}`;
      if (typeof onVendorCodeChange === "function") onVendorCodeChange();
    } else if (prevCode) {
      const matchOpt = Array.from(sel.options).find(o => o.value.startsWith(prevCode + " — "));
      if (matchOpt) sel.value = matchOpt.value;
    }
  }

  window.syncCascadingVoucherFields = function () {
    if (isUpdating) return;
    isUpdating = true;
    try {
      mergeIntoStateCoa();
      patchHintDropdown();
      syncPartyDropdownCleanly();
    } finally {
      isUpdating = false;
    }
  };

  function scheduleSync() {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(window.syncCascadingVoucherFields, 25);
  }

  if (typeof window.populateVendorSelect === "function") {
    const origPopulateVendor = window.populateVendorSelect;
    window.populateVendorSelect = function (...args) {
      origPopulateVendor.apply(this, args);
      window.syncCascadingVoucherFields();
    };
  }

  if (typeof window.renderCoaTable === "function") {
    const origRenderCoa = window.renderCoaTable;
    window.renderCoaTable = function (...args) {
      mergeIntoStateCoa();
      return origRenderCoa.apply(this, args);
    };
  }

  document.addEventListener("change", function (e) {
    if (e.target && ["vType", "vSubHint"].includes(e.target.id)) {
      scheduleSync();
    }
  }, true);

  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "vVendorSearch") {
      scheduleSync();
    }
  }, true);

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", function () {
      mergeIntoStateCoa();
      window.syncCascadingVoucherFields();
    });
  } else {
    mergeIntoStateCoa();
    window.syncCascadingVoucherFields();
  }
})();
