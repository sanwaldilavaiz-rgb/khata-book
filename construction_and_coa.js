// =========================================================================
// construction_and_coa.js
// 1) Master Chart of Accounts (COA) Merge & Cloud-Sync Protection
// 2) Permanent Auto-Sync: Any New/Edited COA Account Instantly Available in All Voucher Dropdowns
// 3) Construction (04) Voucher Header, Material Feeding (UOM, Qty, Rate, Amount),
//    Full / Partial / Unpaid Payment & Separate Vendor Balance Settlement
// =========================================================================

(function () {
  // 1. Standardized Chart of Accounts matching DEFAULT_COA format
  const CUSTOM_COA_ACCOUNTS = [
    // --- Construction Vendors (04-50) ---
    { code: "04-50-00-000", name: "Construction Vendors", type: "expense", level: "SubHead" },
    { code: "04-50-01-000", name: "Bait ul Mussa", type: "expense", level: "Detail" },
    { code: "04-50-02-000", name: "Sanwal House", type: "expense", level: "Detail" },

    // Bait ul Mussa (04-50-01-xxx)
    { code: "04-50-01-001", name: "Butt Bricks Pattoki", type: "expense", level: "Account" },
    { code: "04-50-01-002", name: "Liaquat Ali Contractor", type: "expense", level: "Account" },
    { code: "04-50-01-003", name: "Daily wage Laboure", type: "expense", level: "Account" },
    { code: "04-50-01-004", name: "Lateef Building Material store", type: "expense", level: "Account" },
    { code: "04-50-01-006", name: "Local Markete", type: "expense", level: "Account" },
    { code: "04-50-01-007", name: "Razaqiya Bricks Sher Nagar", type: "expense", level: "Account" },
    { code: "04-50-01-008", name: "Rikshaw Driver", type: "expense", level: "Account" },
    { code: "04-50-01-009", name: "Vendor Unfinded", type: "expense", level: "Account" },

    // Sanwal House (04-50-02-xxx)
    { code: "04-50-02-001", name: "Arif Building Material Store Habibabaad", type: "expense", level: "Account" },
    { code: "04-50-02-002", name: "Daily wage Laboure", type: "expense", level: "Account" },
    { code: "04-50-02-003", name: "Farman Sons Lahore", type: "expense", level: "Account" },
    { code: "04-50-02-004", name: "Hafiz Plumber Habibabad", type: "expense", level: "Account" },
    { code: "04-50-02-005", name: "Iqbal Contractor", type: "expense", level: "Account" },
    { code: "04-50-02-006", name: "Irfan Manzoor", type: "expense", level: "Account" },
    { code: "04-50-02-007", name: "Local Markete", type: "expense", level: "Account" },
    { code: "04-50-02-008", name: "M.J Tiles (Set 1)", type: "expense", level: "Account" },
    { code: "04-50-02-009", name: "M.J Tiles (Set 2)", type: "expense", level: "Account" },
    { code: "04-50-02-010", name: "Misc Vendors", type: "expense", level: "Account" },
    { code: "04-50-02-011", name: "Mustafai Building material", type: "expense", level: "Account" },
    { code: "04-50-02-012", name: "Pakistan Electric Store Pattoki", type: "expense", level: "Account" },
    { code: "04-50-02-013", name: "Qadri Brick Company Habibabad", type: "expense", level: "Account" },
    { code: "04-50-02-014", name: "Rana Maqsood Hotel", type: "expense", level: "Account" },
    { code: "04-50-02-015", name: "Shahid karyana Store Habibabad", type: "expense", level: "Account" },
    { code: "04-50-02-016", name: "Usman Marble Habibabad", type: "expense", level: "Account" },
    { code: "04-50-02-017", name: "Anwar Electretion", type: "expense", level: "Account" },
    { code: "04-50-02-018", name: "Majid Welder Haibabad", type: "expense", level: "Account" },

    // --- 01-05 Income Accounts ---
    { code: "01-05-01-001", name: "Muhammad Yasin", type: "income", level: "Account" },
    { code: "01-05-01-002", name: "Pro.Zahid Mahmood Vance", type: "income", level: "Account" },
    { code: "01-05-01-003", name: "Mirza Zain", type: "income", level: "Account" },

    // --- 02-10, 02-11, 02-12 Accounts ---
    { code: "02-10-01-001", name: "Ch.Muhammad Younas", type: "expense", level: "Account" },
    { code: "02-10-01-003", name: "Cricut City Mobile", type: "expense", level: "Account" },
    { code: "02-10-01-004", name: "Makkah Electronic Pattoki", type: "expense", level: "Account" },
    { code: "02-10-01-005", name: "Naeem Electronics", type: "expense", level: "Account" },
    { code: "02-11-01-001", name: "Zoya Qazi", type: "expense", level: "Account" },
    { code: "02-11-01-002", name: "Hani Riaz", type: "expense", level: "Account" },
    { code: "02-12-01-001", name: "Peer Asif Raza", type: "expense", level: "Account" },
    { code: "02-12-01-002", name: "Imran Khan Driver CEO Sb.", type: "expense", level: "Account" },
    { code: "02-12-01-003", name: "Mahmood ul Hassan Sheikh", type: "expense", level: "Account" },
    { code: "02-12-01-004", name: "Naeem Raza", type: "expense", level: "Account" },
    { code: "02-12-01-005", name: "Azhar Ayoub Telephone Operator", type: "expense", level: "Account" },

    // --- Wedding Jaheez (03-02-02) ---
    { code: "03-02-02-000", name: "Wedding Jaheez", type: "expense", level: "Detail" },
    { code: "03-02-02-001", name: "Artificial Nails", type: "expense", level: "Account" },
    { code: "03-02-02-002", name: "Bags", type: "expense", level: "Account" },
    { code: "03-02-02-003", name: "Can-Can (Skirt Support)", type: "expense", level: "Account" },
    { code: "03-02-02-004", name: "Cap / Cape", type: "expense", level: "Account" },
    { code: "03-02-02-005", name: "Dinner Set", type: "expense", level: "Account" },
    { code: "03-02-02-006", name: "Dupatta", type: "expense", level: "Account" },
    { code: "03-02-02-007", name: "Fabric (Kapra)", type: "expense", level: "Account" },
    { code: "03-02-02-008", name: "Garment Bags", type: "expense", level: "Account" },
    { code: "03-02-02-009", name: "Hair Straightener", type: "expense", level: "Account" },
    { code: "03-02-02-010", name: "Handbag", type: "expense", level: "Account" },
    { code: "03-02-02-011", name: "Hangers", type: "expense", level: "Account" },
    { code: "03-02-02-012", name: "Jewelry", type: "expense", level: "Account" },
    { code: "03-02-02-013", name: "Lehenga", type: "expense", level: "Account" },
    { code: "03-02-02-014", name: "Piping (Maghzi)", type: "expense", level: "Account" },
    { code: "03-02-02-015", name: "Plastic Utensils", type: "expense", level: "Account" },
    { code: "03-02-02-016", name: "Pressure Cooker", type: "expense", level: "Account" },
    { code: "03-02-02-017", name: "Rolling Pin & Board (Belan Chakla)", type: "expense", level: "Account" },
    { code: "03-02-02-018", name: "Shawl Leadies", type: "expense", level: "Account" },
    { code: "03-02-02-019", name: "Shawl Gents", type: "expense", level: "Account" },
    { code: "03-02-02-020", name: "Shoes leadies", type: "expense", level: "Account" },
    { code: "03-02-02-021", name: "Shoes gents", type: "expense", level: "Account" },
    { code: "03-02-02-022", name: "Suit leadies", type: "expense", level: "Account" },
    { code: "03-02-02-023", name: "Suit Gentes", type: "expense", level: "Account" },
    { code: "03-02-02-024", name: "Trouser", type: "expense", level: "Account" },
    { code: "03-02-02-025", name: "Waistcoat", type: "expense", level: "Account" },

    // --- Wedding Management (03-02-03) ---
    { code: "03-02-03-000", name: "Wedding Management", type: "expense", level: "Detail" },
    { code: "03-02-03-001", name: "Arshad Faqeer", type: "expense", level: "Account" },
    { code: "03-02-03-002", name: "Catering on Mehndi", type: "expense", level: "Account" },
    { code: "03-02-03-003", name: "Cauldron Rent (Degh Rent)", type: "expense", level: "Account" },
    { code: "03-02-03-004", name: "Chicken", type: "expense", level: "Account" },
    { code: "03-02-03-005", name: "Cold Drinks & Water", type: "expense", level: "Account" },
    { code: "03-02-03-006", name: "Firewood (Lakriyan)", type: "expense", level: "Account" },
    { code: "03-02-03-007", name: "Gas Cylinder", type: "expense", level: "Account" },
    { code: "03-02-03-008", name: "Grocery Items (Kiryana)", type: "expense", level: "Account" },
    { code: "03-02-03-009", name: "Hanif Christian (Masihi)", type: "expense", level: "Account" },
    { code: "03-02-03-010", name: "Ice", type: "expense", level: "Account" },
    { code: "03-02-03-011", name: "Firewood", type: "expense", level: "Account" },
    { code: "03-02-03-012", name: "Khalifa Jafar", type: "expense", level: "Account" },
    { code: "03-02-03-013", name: "Laagi - Sakina Bibi", type: "expense", level: "Account" },
    { code: "03-02-03-014", name: "Marriage Hall Charges", type: "expense", level: "Account" },
    { code: "03-02-03-015", name: "Meat (Mutton/Beef)", type: "expense", level: "Account" },
    { code: "03-02-03-016", name: "Mehndi Supplies / Items", type: "expense", level: "Account" },
    { code: "03-02-03-017", name: "Miscellaneous", type: "expense", level: "Account" },
    { code: "03-02-03-018", name: "Miscellaneous Expenses", type: "expense", level: "Account" },
    { code: "03-02-03-019", name: "Miscellaneous, Vegetables, Cold Drinks, Ice, etc.", type: "expense", level: "Account" },
    { code: "03-02-03-020", name: "Movie Maker / Videography", type: "expense", level: "Account" },
    { code: "03-02-03-021", name: "Movies & Sound System", type: "expense", level: "Account" },
    { code: "03-02-03-022", name: "Muhammad Arshad Kaka", type: "expense", level: "Account" },
    { code: "03-02-03-023", name: "Petrol / Fuel", type: "expense", level: "Account" },
    { code: "03-02-03-024", name: "Puffed Rice & Makhana (Phulian Makhane)", type: "expense", level: "Account" },
    { code: "03-02-03-025", name: "Roti / Naan", type: "expense", level: "Account" },
    { code: "03-02-03-026", name: "Vegetables (Sabzi Tarkari)", type: "expense", level: "Account" }
  ];

  let isMerging = false;
  const CUSTOM_UI_SELECT_IDS = new Set([
    "cHdrVendor",
    "cRowMaterial",
    "cHdrCashBank",
    "cHdrProject",
    "cRowPayStatus"
  ]);

  function mergeIntoArray(arr) {
    if (!Array.isArray(arr)) return false;
    let added = false;
    const seen = new Set(arr.map(item => `${item.code || ""}||${item.name || ""}`));
    CUSTOM_COA_ACCOUNTS.forEach(acc => {
      const key = `${acc.code}||${acc.name}`;
      if (!seen.has(key)) {
        arr.push({ ...acc });
        seen.add(key);
        added = true;
      }
    });
    return added;
  }

  // Always gathers the live, up-to-date list of ALL COA accounts (including newly created/edited ones)
  function getAllCOAAccounts() {
    const map = new Map();
    const sources = [];
    if (typeof state === "object" && state !== null) {
      ["coa", "COA", "accounts", "chartOfAccounts"].forEach(k => {
        if (Array.isArray(state[k])) sources.push(state[k]);
      });
    }
    if (typeof DEFAULT_COA !== "undefined") sources.push(DEFAULT_COA);
    if (Array.isArray(window.DEFAULT_COA)) sources.push(window.DEFAULT_COA);
    if (Array.isArray(window.COA_ACCOUNTS)) sources.push(window.COA_ACCOUNTS);
    if (Array.isArray(window.accounts)) sources.push(window.accounts);
    sources.push(CUSTOM_COA_ACCOUNTS);

    sources.forEach(arr => {
      if (!Array.isArray(arr)) return;
      arr.forEach(item => {
        if (item && item.code) {
          const code = String(item.code).trim();
          const existing = map.get(code);
          // Prefer live state/edited name if present
          if (!existing || (item.name && existing.name !== item.name)) {
            map.set(code, { ...item, code });
          }
        }
      });
    });

    return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  // Syncs ALL live COA accounts (including any user-created or edited codes) into EVERY voucher dropdown
  window.syncAllVoucherDropdownsWithLiveCOA = function () {
    const allAccounts = getAllCOAAccounts();
    if (!allAccounts.length) return;

    // 1. Update Construction (04) Panel Dropdowns
    const vendorSel = document.getElementById("cHdrVendor");
    const matSel = document.getElementById("cRowMaterial");
    const cbSel = document.getElementById("cHdrCashBank");

    const vendors = allAccounts.filter(a => {
      const c = a.code;
      return c.startsWith("04-50-01") || c.startsWith("04-50-02") || c.startsWith("20-");
    });

    const materials = allAccounts.filter(a => a.code.startsWith("04-"));
    const cashBanks = allAccounts.filter(a => a.code.startsWith("05-01-"));

    if (vendorSel) {
      const prev = vendorSel.value;
      vendorSel.innerHTML =
        `<option value="">-- Vendor / Head (04-50) Select Karein --</option>` +
        vendors.map(v => `<option value="${v.code}">${v.code} — ${v.name}</option>`).join("");
      if (prev) vendorSel.value = prev;
    }

    if (matSel) {
      const prev = matSel.value;
      matSel.innerHTML =
        `<option value="">-- Material / Head (04) Select Karein --</option>` +
        materials.map(m => `<option value="${m.code}">${m.code} — ${m.name}</option>`).join("");
      if (prev) matSel.value = prev;
    }

    if (cbSel) {
      const prev = cbSel.value;
      const list = cashBanks.length ? cashBanks : [{ code: "05-01-01-001", name: "Cash in Hand" }];
      cbSel.innerHTML = list.map(cb => `<option value="${cb.code}">${cb.code} — ${cb.name}</option>`).join("");
      if (prev) cbSel.value = prev;
      else if (!cbSel.value) cbSel.value = "05-01-01-001";
    }

    // 2. Auto-inject any live COA account (newly opened or edited) into existing app <select> dropdowns
    document.querySelectorAll("select").forEach(sel => {
      if (CUSTOM_UI_SELECT_IDS.has(sel.id)) return;
      const opts = Array.from(sel.options);
      // Detect if this <select> holds COA codes (e.g. values like 01-..., 04-..., 05-...)
      const looksLikeCoaSelect = opts.some(o => /^\d{2}(?:-\d{2,3})*/.test((o.value || "").trim()));
      if (!looksLikeCoaSelect) return;

      const byVal = new Map();
      opts.forEach(o => byVal.set((o.value || "").trim(), o));

      // Detect whether this select filters by a specific prefix (like 05- for cash/bank only)
      const nonEmptyCodes = opts.map(o => (o.value || "").trim()).filter(v => /^\d{2}/.test(v));
      const uniquePrefixes = new Set(nonEmptyCodes.map(v => v.slice(0, 2)));
      const isCashOnly = uniquePrefixes.size === 1 && uniquePrefixes.has("05");

      allAccounts.forEach(acc => {
        if (isCashOnly && !acc.code.startsWith("05-")) return;
        const label = `${acc.code} — ${acc.name}`;
        const existingOpt = byVal.get(acc.code);
        if (existingOpt) {
          if (existingOpt.textContent !== label) existingOpt.textContent = label;
        } else {
          const opt = document.createElement("option");
          opt.value = acc.code;
          opt.textContent = label;
          sel.appendChild(opt);
          byVal.set(acc.code, opt);
        }
      });
    });
  };

  window.mergeCustomCOA = function () {
    if (isMerging) return;
    isMerging = true;
    try {
      let changed = false;
      if (typeof DEFAULT_COA !== "undefined" && mergeIntoArray(DEFAULT_COA)) changed = true;
      [window.DEFAULT_COA, window.COA_ACCOUNTS, window.accounts].forEach(arr => {
        if (mergeIntoArray(arr)) changed = true;
      });
      if (typeof state === "object" && state !== null) {
        ["coa", "COA", "accounts", "chartOfAccounts"].forEach(k => {
          if (Array.isArray(state[k]) && mergeIntoArray(state[k])) changed = true;
        });
      }
      window.CUSTOM_COA_ACCOUNTS = CUSTOM_COA_ACCOUNTS;

      if (changed) {
        if (typeof saveState === "function") {
          try { saveState(); } catch (e) {}
        }
        if (typeof renderAll === "function") {
          try { renderAll(); } catch (e) {}
        } else if (typeof window.renderCOA === "function") {
          try { window.renderCOA(); } catch (e) {}
        }
        if (typeof populateAccountDropdowns === "function") {
          try { populateAccountDropdowns(); } catch (e) {}
        }
      }

      window.syncAllVoucherDropdownsWithLiveCOA();
    } finally {
      isMerging = false;
    }
  };

  // Wrap cloud sync & common app render/save functions so any newly added/edited COA code updates everywhere immediately
  if (typeof window.pullFromCloud === "function") {
    const origPull = window.pullFromCloud;
    window.pullFromCloud = async function (...args) {
      const res = await origPull.apply(this, args);
      window.mergeCustomCOA();
      return res;
    };
  }

  ["saveState", "renderAll", "renderCOA", "populateAccountDropdowns", "onCombinedCodeChange"].forEach(fnName => {
    if (typeof window[fnName] === "function") {
      const origFn = window[fnName];
      window[fnName] = function (...args) {
        const out = origFn.apply(this, args);
        try { window.syncAllVoucherDropdownsWithLiveCOA(); } catch (e) {}
        return out;
      };
    }
  });

  // 2. Construction (04) Voucher Panel & Logic
  function getDraftLinesRef() {
    if (Array.isArray(window.draftLines)) return window.draftLines;
    if (typeof draftLines !== "undefined" && Array.isArray(draftLines)) return draftLines;
    if (typeof state === "object" && state !== null && Array.isArray(state.draftLines)) return state.draftLines;
    return null;
  }

  function renderDraftSafely() {
    if (typeof renderDraftLines === "function") renderDraftLines();
    else if (typeof window.renderDraftLines === "function") window.renderDraftLines();
    if (typeof renderAll === "function") renderAll();
  }

  function ensureConstructionUI() {
    if (document.getElementById("cVoucherPanel")) {
      window.syncAllVoucherDropdownsWithLiveCOA();
      return;
    }

    const anchor =
      document.getElementById("voucherSection") ||
      document.getElementById("voucherEntry") ||
      document.querySelector('[data-section="voucher"]') ||
      document.querySelector(".voucher-card") ||
      document.body;

    const panel = document.createElement("div");
    panel.id = "cVoucherPanel";
    panel.style.cssText = [
      "margin:12px 0",
      "padding:12px",
      "border:1px solid #cbd5e1",
      "border-radius:8px",
      "background:#f8fafc",
      "font-size:14px",
      "direction:ltr"
    ].join(";");

    panel.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">
        <strong style="color:#0f172a;">Construction (04) Voucher — Material, Payment & Vendor Khata</strong>
        <span id="cPayableSummary" style="font-weight:600;color:#b45309;">Line Status: Full Settled (PKR 0 Due)</span>
      </div>

      <!-- Header Fields -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:10px;">
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Voucher No</label>
          <input id="cHdrVoucherNo" type="text" placeholder="EXC-0001" style="width:100%;padding:5px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Date (DD-MM-YYYY)</label>
          <input id="cHdrDate" type="text" placeholder="DD-MM-YYYY" style="width:100%;padding:5px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Project (04)</label>
          <select id="cHdrProject" style="width:100%;padding:5px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;">
            <option value="04-01">04-01 — Bait ul Mussa</option>
            <option value="04-02">04-02 — Sanwal House</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Vendor / Head (04-50)</label>
          <select id="cHdrVendor" style="width:100%;padding:5px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;"></select>
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Cash / Bank</label>
          <select id="cHdrCashBank" style="width:100%;padding:5px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;"></select>
        </div>
      </div>

      <!-- Material Line Feeding Row -->
      <div style="display:grid;grid-template-columns:2fr 80px 85px 95px 105px 125px 105px 1.2fr auto;gap:6px;align-items:end;overflow-x:auto;">
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Material / Head</label>
          <select id="cRowMaterial" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;"></select>
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">UOM</label>
          <input id="cRowUom" type="text" placeholder="Bag/CFT" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Qty</label>
          <input id="cRowQty" type="number" step="any" placeholder="0" oninput="window.calcConstructionRow()" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Rate</label>
          <input id="cRowRate" type="number" step="any" placeholder="0" oninput="window.calcConstructionRow()" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Amount</label>
          <input id="cRowAmount" type="number" step="any" placeholder="0" oninput="window.syncConstructionPayment()" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Payment</label>
          <select id="cRowPayStatus" onchange="window.syncConstructionPayment()" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;background:#fff;">
            <option value="full">Full Paid</option>
            <option value="partial">Partial Paid</option>
            <option value="unpaid">Unpaid (Udhaar)</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Paid Now</label>
          <input id="cRowPaidNow" type="number" step="any" placeholder="0" oninput="window.syncConstructionPayment()" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:#475569;">Remarks</label>
          <input id="cRowRemarks" type="text" placeholder="Detail / bill ref" style="width:100%;padding:5px 6px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        </div>
        <div>
          <button type="button" onclick="window.addConstructionMaterialEntry()" style="padding:6px 12px;font-size:14px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;white-space:nowrap;">+ Add Line</button>
        </div>
      </div>

      <!-- Separate Voucher for Remaining Vendor Balance -->
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;padding-top:8px;border-top:1px dashed #cbd5e1;">
        <span style="font-size:13px;color:#334155;">Baqi Vendor Balance Payment (Alag Voucher):</span>
        <input id="cSettleAmt" type="number" step="any" placeholder="Baqi payment amount" style="width:165px;padding:4px 7px;font-size:14px;border:1px solid #cbd5e1;border-radius:4px;">
        <button type="button" onclick="window.addSeparateVendorPaymentLine()" style="padding:5px 10px;font-size:13px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">+ Pay Balance Line</button>
      </div>
    `;

    if (anchor === document.body) {
      document.body.prepend(panel);
    } else {
      anchor.prepend(panel);
    }

    const vDateEl = document.getElementById("vDate");
    const cDateEl = document.getElementById("cHdrDate");
    if (cDateEl && !cDateEl.value && vDateEl?.value) cDateEl.value = vDateEl.value;

    window.syncAllVoucherDropdownsWithLiveCOA();
    window.syncConstructionPayment();
  }

  window.calcConstructionRow = function () {
    const qty = parseFloat(document.getElementById("cRowQty")?.value) || 0;
    const rate = parseFloat(document.getElementById("cRowRate")?.value) || 0;
    const amtEl = document.getElementById("cRowAmount");
    if (amtEl && qty > 0 && rate > 0) {
      amtEl.value = (qty * rate).toFixed(2).replace(/\.00$/, "");
    }
    window.syncConstructionPayment();
  };

  window.syncConstructionPayment = function () {
    const status = document.getElementById("cRowPayStatus")?.value || "full";
    const total = parseFloat(document.getElementById("cRowAmount")?.value) || 0;
    const paidEl = document.getElementById("cRowPaidNow");
    const sumEl = document.getElementById("cPayableSummary");

    if (paidEl) {
      if (status === "full") {
        paidEl.value = total || "";
        paidEl.readOnly = true;
        paidEl.style.background = "#e2e8f0";
      } else if (status === "unpaid") {
        paidEl.value = "0";
        paidEl.readOnly = true;
        paidEl.style.background = "#e2e8f0";
      } else {
        paidEl.readOnly = false;
        paidEl.style.background = "#ffffff";
        if (parseFloat(paidEl.value) >= total) paidEl.value = "";
      }
    }

    const paidNow = parseFloat(paidEl?.value) || 0;
    const bal = Math.max(0, total - paidNow);
    if (sumEl) {
      sumEl.textContent = bal > 0
        ? `Line Balance Payable: PKR ${bal.toLocaleString("en-US")}`
        : "Line Status: Full Settled (PKR 0 Due)";
    }
  };

  window.addConstructionMaterialEntry = function () {
    const draft = getDraftLinesRef();
    if (!draft) return alert("Draft lines list nahi mili; pehle Voucher Entry tab open karein.");

    const vNo = (document.getElementById("cHdrVoucherNo")?.value || "").trim();
    const vDate = (document.getElementById("cHdrDate")?.value || "").trim();
    const project = document.getElementById("cHdrProject")?.value || "04-01";
    const vendorSel = document.getElementById("cHdrVendor");
    const vendorCode = vendorSel?.value || "";
    const vendorName = (vendorSel?.options[vendorSel.selectedIndex]?.textContent || "Construction Vendor")
      .replace(/^\d{2}(?:-\d{2,3})+\s*—\s*/, "").trim();
    const cashBankCode = document.getElementById("cHdrCashBank")?.value || "05-01-01-001";

    const matSel = document.getElementById("cRowMaterial");
    const matCode = matSel?.value || "";
    const matText = matSel?.options[matSel.selectedIndex]?.textContent || "";
    const matName = matText.replace(/^\d{2}(?:-\d{2,3})+\s*—\s*/, "").trim();

    const uom = (document.getElementById("cRowUom")?.value || "").trim();
    const qty = parseFloat(document.getElementById("cRowQty")?.value) || 0;
    const rate = parseFloat(document.getElementById("cRowRate")?.value) || 0;
    const amount = parseFloat(document.getElementById("cRowAmount")?.value) || (qty * rate);
    const status = document.getElementById("cRowPayStatus")?.value || "full";
    const paidNow = status === "full"
      ? amount
      : (status === "unpaid" ? 0 : (parseFloat(document.getElementById("cRowPaidNow")?.value) || 0));
    const remarks = (document.getElementById("cRowRemarks")?.value || "").trim();

    if (!matCode) return alert("Material / Expense head select karein.");
    if (!amount || amount <= 0) return alert("Amount darj karein.");
    if (paidNow > amount) return alert("Paid Now total amount se zyada nahi ho sakti.");
    if (paidNow < amount && !vendorCode) {
      return alert("Partial ya Unpaid entry ke liye Header mein Vendor (04-50) select karna zaroori hai.");
    }

    const balDue = Math.max(0, amount - paidNow);
    const metaTag = [vNo, vDate, `Proj:${project}`, uom ? `${qty} ${uom} @ ${rate}` : "", remarks].filter(Boolean).join(" | ");

    if (balDue === 0) {
      draft.push({
        code: matCode,
        accountCode: matCode,
        name: matName,
        description: `${matName} (${metaTag}) [Full Paid]`,
        debit: amount,
        credit: 0,
        uom, qty, rate, amount, paidAmount: paidNow, balanceDue: 0, payStatus: "Full Paid"
      });
      draft.push({
        code: cashBankCode,
        accountCode: cashBankCode,
        name: "Cash / Bank",
        description: `Paid for ${matName} (${metaTag})`,
        debit: 0,
        credit: amount,
        uom: "", qty: 0, rate: 0, amount, paidAmount: paidNow, balanceDue: 0, payStatus: "Full Paid"
      });
    } else {
      // 1) Total bill to Vendor Payable
      draft.push({
        code: matCode,
        accountCode: matCode,
        name: matName,
        description: `${matName} (${metaTag})`,
        debit: amount,
        credit: 0,
        uom, qty, rate, amount, paidAmount: paidNow, balanceDue: balDue,
        payStatus: paidNow > 0 ? "Partial Paid" : "Unpaid"
      });
      draft.push({
        code: vendorCode,
        accountCode: vendorCode,
        name: vendorName,
        description: `Bill booked (${metaTag}) — Bal Due: ${balDue}`,
        debit: 0,
        credit: amount,
        uom: "", qty: 0, rate: 0, amount, paidAmount: paidNow, balanceDue: balDue,
        payStatus: paidNow > 0 ? "Partial Paid" : "Unpaid"
      });

      // 2) Partial payment now (if any)
      if (paidNow > 0) {
        draft.push({
          code: vendorCode,
          accountCode: vendorCode,
          name: vendorName,
          description: `Partial paid (${metaTag}) — Baqi: ${balDue}`,
          debit: paidNow,
          credit: 0,
          uom: "", qty: 0, rate: 0, amount: paidNow, paidAmount: paidNow, balanceDue: balDue,
          payStatus: "Partial Settlement"
        });
        draft.push({
          code: cashBankCode,
          accountCode: cashBankCode,
          name: "Cash / Bank",
          description: `Partial cash/bank paid (${metaTag})`,
          debit: 0,
          credit: paidNow,
          uom: "", qty: 0, rate: 0, amount: paidNow, paidAmount: paidNow, balanceDue: balDue,
          payStatus: "Partial Settlement"
        });
      }
    }

    renderDraftSafely();
  };

  // Separate voucher / payment line for settling remaining vendor balance later
  window.addSeparateVendorPaymentLine = function () {
    const draft = getDraftLinesRef();
    if (!draft) return alert("Draft lines list nahi mili.");

    const vendorSel = document.getElementById("cHdrVendor");
    const vendorCode = vendorSel?.value || "";
    const vendorName = (vendorSel?.options[vendorSel.selectedIndex]?.textContent || "Construction Vendor")
      .replace(/^\d{2}(?:-\d{2,3})+\s*—\s*/, "").trim();
    const cashBankCode = document.getElementById("cHdrCashBank")?.value || "05-01-01-001";
    const payAmt = parseFloat(document.getElementById("cSettleAmt")?.value) || 0;
    const vNo = (document.getElementById("cHdrVoucherNo")?.value || "").trim();
    const vDate = (document.getElementById("cHdrDate")?.value || "").trim();

    if (!vendorCode) return alert("Baqi payment ke liye Vendor (04-50) select karein.");
    if (!payAmt || payAmt <= 0) return alert("Baqi payment ki raqam darj karein.");

    const info = [vNo, vDate, "Vendor Balance Settlement"].filter(Boolean).join(" | ");
    draft.push({
      code: vendorCode,
      accountCode: vendorCode,
      name: vendorName,
      description: info,
      debit: payAmt,
      credit: 0,
      payStatus: "Balance Settlement"
    });
    draft.push({
      code: cashBankCode,
      accountCode: cashBankCode,
      name: "Cash / Bank",
      description: info,
      debit: 0,
      credit: payAmt,
      payStatus: "Balance Settlement"
    });

    renderDraftSafely();
  };

  // Auto-sync whenever user clicks, changes, or focuses any select/button (e.g. after opening/editing a new COA account)
  document.addEventListener("click", function () {
    setTimeout(window.syncAllVoucherDropdownsWithLiveCOA, 60);
  }, true);
  document.addEventListener("focusin", function (e) {
    if (e.target && e.target.tagName === "SELECT") {
      window.syncAllVoucherDropdownsWithLiveCOA();
    }
  }, true);

  window.addEventListener("DOMContentLoaded", function () {
    window.mergeCustomCOA();
    ensureConstructionUI();
    setTimeout(function () {
      window.mergeCustomCOA();
      ensureConstructionUI();
    }, 600);
    setInterval(function () {
      window.mergeCustomCOA();
      ensureConstructionUI();
    }, 7000);
  });
})();
