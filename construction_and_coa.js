// =========================================================================
// construction_and_coa.js
// 1) User Chart of Accounts (COA) Master List
// 2) Construction (04) Voucher Line Entry (UOM, Qty, Rate, Amount, Full/Partial/Unpaid)
// =========================================================================

(function () {
  // 1. Standardized Chart of Accounts from your list
  const CUSTOM_COA_ACCOUNTS = [
    // --- Construction Vendors (04-50) ---
    { code: "04-50-00-000", name: "Construction Vendors", type: "Expense", level: "SubHead" },
    { code: "04-50-01-000", name: "Bait ul Mussa", type: "Expense", level: "Detail" },
    { code: "04-50-02-000", name: "Sanwal House", type: "Expense", level: "Detail" },

    // Bait ul Mussa (04-50-01-xxx)
    { code: "04-50-01-001", name: "Butt Bricks Pattoki", type: "Expense", level: "Account" },
    { code: "04-50-01-002", name: "Liaquat Ali Contractor", type: "Expense", level: "Account" },
    { code: "04-50-01-003", name: "Daily wage Laboure", type: "Expense", level: "Account" },
    { code: "04-50-01-004", name: "Lateef Building Material store", type: "Expense", level: "Account" },
    { code: "04-50-01-006", name: "Local Markete", type: "Expense", level: "Account" },
    { code: "04-50-01-007", name: "Razaqiya Bricks Sher Nagar", type: "Expense", level: "Account" },
    { code: "04-50-01-008", name: "Rikshaw Driver", type: "Expense", level: "Account" },
    { code: "04-50-01-009", name: "Vendor Unfinded", type: "Expense", level: "Account" },

    // Sanwal House (04-50-02-xxx)
    { code: "04-50-02-001", name: "Arif Building Material Store Habibabaad", type: "Expense", level: "Account" },
    { code: "04-50-02-002", name: "Daily wage Laboure", type: "Expense", level: "Account" },
    { code: "04-50-02-003", name: "Farman Sons Lahore", type: "Expense", level: "Account" },
    { code: "04-50-02-004", name: "Hafiz Plumber Habibabad", type: "Expense", level: "Account" },
    { code: "04-50-02-005", name: "Iqbal Contractor", type: "Expense", level: "Account" },
    { code: "04-50-02-006", name: "Irfan Manzoor", type: "Expense", level: "Account" },
    { code: "04-50-02-007", name: "Local Markete", type: "Expense", level: "Account" },
    { code: "04-50-02-008", name: "M.J Tiles (Set 1)", type: "Expense", level: "Account" },
    { code: "04-50-02-009", name: "M.J Tiles (Set 2)", type: "Expense", level: "Account" },
    { code: "04-50-02-010", name: "Misc Vendors", type: "Expense", level: "Account" },
    { code: "04-50-02-011", name: "Mustafai Building material", type: "Expense", level: "Account" },
    { code: "04-50-02-012", name: "Pakistan Electric Store Pattoki", type: "Expense", level: "Account" },
    { code: "04-50-02-013", name: "Qadri Brick Company Habibabad", type: "Expense", level: "Account" },
    { code: "04-50-02-014", name: "Rana Maqsood Hotel", type: "Expense", level: "Account" },
    { code: "04-50-02-015", name: "Shahid karyana Store Habibabad", type: "Expense", level: "Account" },
    { code: "04-50-02-016", name: "Usman Marble Habibabad", type: "Expense", level: "Account" },
    { code: "04-50-02-017", name: "Anwar Electretion", type: "Expense", level: "Account" },
    { code: "04-50-02-018", name: "Majid Welder Haibabad", type: "Expense", level: "Account" },

    // --- 01-05 Income Accounts ---
    { code: "01-05-01-001", name: "Muhammad Yasin", type: "Income", level: "Account" },
    { code: "01-05-01-002", name: "Pro.Zahid Mahmood Vance", type: "Income", level: "Account" },
    { code: "01-05-01-003", name: "Mirza Zain", type: "Income", level: "Account" },

    // --- 02-10, 02-11, 02-12 Accounts ---
    { code: "02-10-01-001", name: "Ch.Muhammad Younas", type: "Expense", level: "Account" },
    { code: "02-10-01-003", name: "Cricut City Mobile", type: "Expense", level: "Account" },
    { code: "02-10-01-004", name: "Makkah Electronic Pattoki", type: "Expense", level: "Account" },
    { code: "02-10-01-005", name: "Naeem Electronics", type: "Expense", level: "Account" },
    { code: "02-11-01-001", name: "Zoya Qazi", type: "Expense", level: "Account" },
    { code: "02-11-01-002", name: "Hani Riaz", type: "Expense", level: "Account" },
    { code: "02-12-01-001", name: "Peer Asif Raza", type: "Expense", level: "Account" },
    { code: "02-12-01-002", name: "Imran Khan Driver CEO Sb.", type: "Expense", level: "Account" },
    { code: "02-12-01-003", name: "Mahmood ul Hassan Sheikh", type: "Expense", level: "Account" },
    { code: "02-12-01-004", name: "Naeem Raza", type: "Expense", level: "Account" },
    { code: "02-12-01-005", name: "Azhar Ayoub Telephone Operator", type: "Expense", level: "Account" },

    // --- Wedding Jaheez (03-02-02) ---
    { code: "03-02-02-000", name: "Wedding Jaheez", type: "Expense", level: "Detail" },
    { code: "03-02-02-001", name: "Artificial Nails", type: "Expense", level: "Account" },
    { code: "03-02-02-002", name: "Bags", type: "Expense", level: "Account" },
    { code: "03-02-02-003", name: "Can-Can (Skirt Support)", type: "Expense", level: "Account" },
    { code: "03-02-02-004", name: "Cap / Cape", type: "Expense", level: "Account" },
    { code: "03-02-02-005", name: "Dinner Set", type: "Expense", level: "Account" },
    { code: "03-02-02-006", name: "Dupatta", type: "Expense", level: "Account" },
    { code: "03-02-02-007", name: "Fabric (Kapra)", type: "Expense", level: "Account" },
    { code: "03-02-02-008", name: "Garment Bags", type: "Expense", level: "Account" },
    { code: "03-02-02-009", name: "Hair Straightener", type: "Expense", level: "Account" },
    { code: "03-02-02-010", name: "Handbag", type: "Expense", level: "Account" },
    { code: "03-02-02-011", name: "Hangers", type: "Expense", level: "Account" },
    { code: "03-02-02-012", name: "Jewelry", type: "Expense", level: "Account" },
    { code: "03-02-02-013", name: "Lehenga", type: "Expense", level: "Account" },
    { code: "03-02-02-014", name: "Piping (Maghzi)", type: "Expense", level: "Account" },
    { code: "03-02-02-015", name: "Plastic Utensils", type: "Expense", level: "Account" },
    { code: "03-02-02-016", name: "Pressure Cooker", type: "Expense", level: "Account" },
    { code: "03-02-02-017", name: "Rolling Pin & Board (Belan Chakla)", type: "Expense", level: "Account" },
    { code: "03-02-02-018", name: "Shawl Leadies", type: "Expense", level: "Account" },
    { code: "03-02-02-019", name: "Shawl Gents", type: "Expense", level: "Account" },
    { code: "03-02-02-020", name: "Shoes leadies", type: "Expense", level: "Account" },
    { code: "03-02-02-021", name: "Shoes gents", type: "Expense", level: "Account" },
    { code: "03-02-02-022", name: "Suit leadies", type: "Expense", level: "Account" },
    { code: "03-02-02-023", name: "Suit Gentes", type: "Expense", level: "Account" },
    { code: "03-02-02-024", name: "Trouser", type: "Expense", level: "Account" },
    { code: "03-02-02-025", name: "Waistcoat", type: "Expense", level: "Account" },

    // --- Wedding Management (03-02-03) ---
    { code: "03-02-03-000", name: "Wedding Management", type: "Expense", level: "Detail" },
    { code: "03-02-03-001", name: "Arshad Faqeer", type: "Expense", level: "Account" },
    { code: "03-02-03-002", name: "Catering on Mehndi", type: "Expense", level: "Account" },
    { code: "03-02-03-003", name: "Cauldron Rent (Degh Rent)", type: "Expense", level: "Account" },
    { code: "03-02-03-004", name: "Chicken", type: "Expense", level: "Account" },
    { code: "03-02-03-005", name: "Cold Drinks & Water", type: "Expense", level: "Account" },
    { code: "03-02-03-006", name: "Firewood (Lakriyan)", type: "Expense", level: "Account" },
    { code: "03-02-03-007", name: "Gas Cylinder", type: "Expense", level: "Account" },
    { code: "03-02-03-008", name: "Grocery Items (Kiryana)", type: "Expense", level: "Account" },
    { code: "03-02-03-009", name: "Hanif Christian (Masihi)", type: "Expense", level: "Account" },
    { code: "03-02-03-010", name: "Ice", type: "Expense", level: "Account" },
    { code: "03-02-03-011", name: "Firewood", type: "Expense", level: "Account" },
    { code: "03-02-03-012", name: "Khalifa Jafar", type: "Expense", level: "Account" },
    { code: "03-02-03-013", name: "Laagi - Sakina Bibi", type: "Expense", level: "Account" },
    { code: "03-02-03-014", name: "Marriage Hall Charges", type: "Expense", level: "Account" },
    { code: "03-02-03-015", name: "Meat (Mutton/Beef)", type: "Expense", level: "Account" },
    { code: "03-02-03-016", name: "Mehndi Supplies / Items", type: "Expense", level: "Account" },
    { code: "03-02-03-017", name: "Miscellaneous", type: "Expense", level: "Account" },
    { code: "03-02-03-018", name: "Miscellaneous Expenses", type: "Expense", level: "Account" },
    { code: "03-02-03-019", name: "Miscellaneous, Vegetables, Cold Drinks, Ice, etc.", type: "Expense", level: "Account" },
    { code: "03-02-03-020", name: "Movie Maker / Videography", type: "Expense", level: "Account" },
    { code: "03-02-03-021", name: "Movies & Sound System", type: "Expense", level: "Account" },
    { code: "03-02-03-022", name: "Muhammad Arshad Kaka", type: "Expense", level: "Account" },
    { code: "03-02-03-023", name: "Petrol / Fuel", type: "Expense", level: "Account" },
    { code: "03-02-03-024", name: "Puffed Rice & Makhana (Phulian Makhane)", type: "Expense", level: "Account" },
    { code: "03-02-03-025", name: "Roti / Naan", type: "Expense", level: "Account" },
    { code: "03-02-03-026", name: "Vegetables (Sabzi Tarkari)", type: "Expense", level: "Account" }
  ];

  // Merge into existing app COA list without duplicating codes
  window.mergeCustomCOA = function () {
    const target = Array.isArray(window.COA_ACCOUNTS)
      ? window.COA_ACCOUNTS
      : (Array.isArray(window.accounts) ? window.accounts : null);

    if (target) {
      const existingCodes = new Set(target.map(a => a.code));
      CUSTOM_COA_ACCOUNTS.forEach(acc => {
        if (!existingCodes.has(acc.code)) {
          target.push(acc);
          existingCodes.add(acc.code);
        }
      });
    }
    window.CUSTOM_COA_ACCOUNTS = CUSTOM_COA_ACCOUNTS;
    if (typeof window.renderCOA === "function") window.renderCOA();
    if (typeof window.populateAccountDropdowns === "function") window.populateAccountDropdowns();
  };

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
        // partial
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

  // Push Construction line(s) into voucher lines array
  // Full Paid    -> Dr Material/Head, Cr Cash/Bank
  // Unpaid       -> Dr Material/Head, Cr Vendor (Full balance stays payable)
  // Partial Paid -> (1) Dr Material/Head, Cr Vendor (Full amount)
  //                 (2) Dr Vendor, Cr Cash/Bank (Paid portion; remaining stays payable for later voucher)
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
      // Total bill booked to Vendor Payable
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

      // Partial payment made now -> Dr Vendor, Cr Cash/Bank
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

  window.addEventListener("DOMContentLoaded", window.mergeCustomCOA);
})();
