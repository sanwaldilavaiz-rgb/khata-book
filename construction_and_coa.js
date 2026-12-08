// =========================================================================
// construction_and_coa.js
// 1) User Chart of Accounts (COA) Master List merged & protected against cloud pull
// 2) Construction (04) Voucher Line Entry (UOM, Qty, Rate, Amount, Full/Partial/Unpaid)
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

  window.mergeCustomCOA = function () {
    if (isMerging) return;
    isMerging = true;
    try {
      let changed = false;
      if (typeof DEFAULT_COA !== "undefined") {
        if (mergeIntoArray(DEFAULT_COA)) changed = true;
      }
      [window.DEFAULT_COA, window.COA_ACCOUNTS, window.accounts].forEach(arr => {
        if (mergeIntoArray(arr)) changed = true;
      });

      if (typeof state === "object" && state !== null) {
        ["coa", "COA", "accounts", "chartOfAccounts"].forEach(k => {
          if (Array.isArray(state[k])) {
            if (mergeIntoArray(state[k])) changed = true;
          }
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
    } finally {
      isMerging = false;
    }
  };

  // Wrap pullFromCloud so every cloud sync automatically re-applies custom COA
  if (typeof window.pullFromCloud === "function") {
    const origPull = window.pullFromCloud;
    window.pullFromCloud = async function (...args) {
      const res = await origPull.apply(this, args);
      window.mergeCustomCOA();
      return res;
    };
  }

  // 2. Construction (04) Voucher Amount & Payment Calculation
  window.calcConstructionLine = function () {
    const qty = parseFloat(document.getElementById("cQty")?.value) || 0;
    const rate = parseFloat(document.getElementById("cRate")?.value) || 0;
    const amtInput = document.getElementById("cAmount");
    if (amtInput && qty > 0 && rate > 0) {
      amtInput.value = (qty * rate).toFixed(2).replace(/\.00$/, "");
    }
    window.handleConstructionPaymentMode();
  };

  window.handleConstructionPaymentMode = function () {
    const mode = document.getElementById("cPayMode")?.value || "full";
    const totalAmt = parseFloat(document.getElementById("cAmount")?.value) || 0;
    const paidInput = document.getElementById("cPaidAmt");
    const balSpan = document.getElementById("cBalanceDue");

    if (paidInput) {
      if (mode === "full") {
        paidInput.value = totalAmt || "";
        paidInput.readOnly = true;
      } else if (mode === "unpaid") {
        paidInput.value = "0";
        paidInput.readOnly = true;
      } else {
        paidInput.readOnly = false;
        if (parseFloat(paidInput.value) >= totalAmt) paidInput.value = "";
      }
    }

    const paidAmt = parseFloat(paidInput?.value) || 0;
    const balance = Math.max(0, totalAmt - paidAmt);
    if (balSpan) {
      balSpan.textContent = `Baqi Payable: ${balance.toLocaleString("en-US")}`;
    }
  };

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

  window.addEventListener("DOMContentLoaded", function () {
    window.mergeCustomCOA();
    setTimeout(window.mergeCustomCOA, 600);
    setInterval(window.mergeCustomCOA, 7000);
  });
})();
