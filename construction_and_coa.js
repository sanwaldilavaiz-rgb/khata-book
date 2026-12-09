/**
 * construction_and_coa.js (Final Verified Build + Strict Expense Income-Strip Guard)
 * Strict Cascade for Voucher Entry (Expense / Neundrajaat / Income / Construction),
 * Auto-Merge of New DEFAULT_COA Entries into Existing localStorage,
 * Automatic Removal of 01 - Income & Unrelated Options During Expense Mode,
 * Neundrajaat (03-01-00) Vendors with Parentage/Address/Phone, Combo Items 1-10
 * with UOM, Qty, Amount & Remarks, Edit/Delete on Saved Neundrajaat Vouchers,
 * and COA Manager with Live Sync.
 */
(function () {
  "use strict";

  const COA_STORAGE_KEY = "khata_coa_accounts_v1";
  const VOUCHER_STORAGE_KEY = "khata_neundrajaat_vouchers_v1";
  const ROOT_CONTAINER_ID = "khata-step-workflow-root";

  const COMBO_ITEMS_10 = [
    "1. نقد رقم (Cash)",
    "2. کپڑے / سوٹ (Clothes)",
    "3. سونا / زیور (Gold / Jewelry)",
    "4. چاندی / برتن (Silver / Utensils)",
    "5. مٹھائی / تحفہ (Sweets / Gift)",
    "6. گھریلو سامان (Household Item)",
    "7. کومبو آئٹم 7",
    "8. کومبو آئٹم 8",
    "9. کومبو آئٹم 9",
    "10. کومبو آئٹم 10"
  ];

  const DEFAULT_COA = [
    // 02 - Expenses -> Utility Bills (ONLY utility bills; NO external vendor column by default)
    {
      id: "coa-02-01-01",
      mainHead: "02 - Expenses",
      subHeadCode: "02-01",
      subHeadName: "Utility Bills",
      subHeadDescription: "بجلی، گیس اور پانی کے بل",
      detailCode: "02-01-01",
      detailName: "بجلی کا بل (Electricity Bill)",
      description: "گھر/مکان نمبر یا کنکشن نمبر کے ساتھ بجلی کا بل",
      requiresVendor: false,
      branchType: "utility_bill"
    },
    {
      id: "coa-02-01-02",
      mainHead: "02 - Expenses",
      subHeadCode: "02-01",
      subHeadName: "Utility Bills",
      subHeadDescription: "بجلی، گیس اور پانی کے بل",
      detailCode: "02-01-02",
      detailName: "گیس کا بل (Gas Bill)",
      description: "گیس بل کی ادائیگی",
      requiresVendor: false,
      branchType: "utility_bill"
    },
    {
      id: "coa-02-01-03",
      mainHead: "02 - Expenses",
      subHeadCode: "02-01",
      subHeadName: "Utility Bills",
      subHeadDescription: "بجلی، گیس اور پانی کے بل",
      detailCode: "02-01-03",
      detailName: "پانی کا بل (Water Bill)",
      description: "پانی بل کی ادائیگی",
      requiresVendor: false,
      branchType: "utility_bill"
    },
    // 02 - Expenses -> Installment (requires vendor)
    {
      id: "coa-02-02-01",
      mainHead: "02 - Expenses",
      subHeadCode: "02-02",
      subHeadName: "Installment",
      subHeadDescription: "اقساط پر لی گئی اشیاء",
      detailCode: "02-02-01",
      detailName: "الیکٹرانکس / فریج / اے سی / بیٹری / موبائل",
      description: "قسط وار خریداری کی مکمل تفصیل",
      requiresVendor: true,
      branchType: "installment"
    },
    // 02 - Expenses -> Building Material & Grocery (requires vendor)
    {
      id: "coa-02-03-01",
      mainHead: "02 - Expenses",
      subHeadCode: "02-03",
      subHeadName: "Building Material",
      subHeadDescription: "تعمیراتی سامان کی خریداری",
      detailCode: "02-03-01",
      detailName: "اینٹ، سیمنٹ، سریہ و دیگر مٹیریل",
      description: "بلڈنگ مٹیریل وینڈر اور تفصیل",
      requiresVendor: true,
      branchType: "vendor_purchase"
    },
    {
      id: "coa-02-03-02",
      mainHead: "02 - Expenses",
      subHeadCode: "02-03",
      subHeadName: "Building Material",
      subHeadDescription: "تعمیراتی سامان کی خریداری",
      detailCode: "02-03-02",
      detailName: "qadri Brick",
      description: "قادری برک — اینٹ و تعمیراتی سپلائی",
      requiresVendor: true,
      branchType: "vendor_purchase"
    },
    {
      id: "coa-02-04-01",
      mainHead: "02 - Expenses",
      subHeadCode: "02-04",
      subHeadName: "Grocery / Ration",
      subHeadDescription: "گھر کا راشن و روزمرہ اشیاء",
      detailCode: "02-04-01",
      detailName: "گھر کا راشن (Household Ration)",
      description: "راشن خریداری و وینڈر تفصیل",
      requiresVendor: true,
      branchType: "vendor_purchase"
    },
    // 03 - Neundrajaat Vendors under 03-01-00 & Wedding Inflow/Outflow
    {
      id: "coa-03-01-00-001",
      mainHead: "03 - Neundrajaat",
      subHeadCode: "03-01-00",
      subHeadName: "Neundrajaat Vendors",
      subHeadDescription: "نیوندراجات کے وینڈرز (03-01-00 کے تحت)",
      detailCode: "03-01-00-001",
      detailName: "برکت علی",
      parentage: "ولد امام دین",
      address: "مقامی پتہ درج کریں",
      phone: "0300-0000000",
      description: "برکت علی ولد امام دین — نیوندراجات وینڈر",
      requiresVendor: true,
      requiresEvent: true,
      branchType: "neundrajaat"
    },
    {
      id: "coa-03-02-01",
      mainHead: "03 - Neundrajaat",
      subHeadCode: "03-02",
      subHeadName: "Wedding Events",
      subHeadDescription: "شادی بیاہ نیوندراجات (Inflow / Outflow)",
      detailCode: "03-02-01",
      detailName: "Wedding Inflow & Outflow",
      description: "شادی کی تقریبات کے نیوندراجات ان فلو اور آؤٹ فلو",
      requiresVendor: true,
      requiresEvent: true,
      branchType: "neundrajaat"
    },
    // 01 - Income (strictly isolated to Income voucher type only)
    {
      id: "coa-01-01-01",
      mainHead: "01 - Income",
      subHeadCode: "01-01",
      subHeadName: "General Income",
      subHeadDescription: "آمدنی کے کھاتے",
      detailCode: "01-01-01",
      detailName: "متفرق آمدنی",
      description: "آمدنی کی تفصیل",
      requiresVendor: false,
      branchType: "standard"
    },
    // 04 - Construction
    {
      id: "coa-04-01-01",
      mainHead: "04 - Construction",
      subHeadCode: "04-01",
      subHeadName: "Construction Works",
      subHeadDescription: "تعمیراتی کھاتے",
      detailCode: "04-01-01",
      detailName: "تعمیراتی کام و مٹیریل",
      description: "پروجیکٹ وینڈر و تفصیل",
      requiresVendor: true,
      branchType: "construction"
    },
    {
      id: "coa-04-01-02",
      mainHead: "04 - Construction",
      subHeadCode: "04-01",
      subHeadName: "Construction Works",
      subHeadDescription: "تعمیراتی کھاتے",
      detailCode: "04-01-02",
      detailName: "qadri Brick — Construction Supply",
      description: "تعمیراتی پروجیکٹ کے لیے قادری برک سپلائی",
      requiresVendor: true,
      branchType: "construction"
    }
  ];

  const state = {
    coa: [],
    vouchers: [],
    coaMode: "new",
    coaEditingId: null,
    editingVoucherId: null,
    isSanitizingExternal: false
  };

  function escapeHtml(val) {
    return String(val || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mergeDefaultCoaIntoState(existingList) {
    const mapById = new Map();
    const existingCodes = new Set();

    (Array.isArray(existingList) ? existingList : []).forEach((item) => {
      if (!item) return;
      const copy = { ...item };
      if (copy.id) mapById.set(copy.id, copy);
      const codeKey = `${String(copy.mainHead || "").toLowerCase()}|${String(copy.detailCode || "").toLowerCase()}|${String(copy.detailName || "").toLowerCase()}`;
      existingCodes.add(codeKey);
    });

    let added = false;
    DEFAULT_COA.forEach((def) => {
      const codeKey = `${String(def.mainHead || "").toLowerCase()}|${String(def.detailCode || "").toLowerCase()}|${String(def.detailName || "").toLowerCase()}`;
      if (!mapById.has(def.id) && !existingCodes.has(codeKey)) {
        mapById.set(def.id, { ...def });
        existingCodes.add(codeKey);
        added = true;
      }
    });

    return { list: Array.from(mapById.values()), added };
  }

  function loadData() {
    try {
      const rawCoa = localStorage.getItem(COA_STORAGE_KEY);
      if (rawCoa) {
        const parsed = JSON.parse(rawCoa);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = mergeDefaultCoaIntoState(parsed);
          state.coa = merged.list;
          if (merged.added) {
            saveCOA();
          }
        }
      }
    } catch (e) {
      console.error("COA load failed:", e);
    }

    if (!state.coa.length) {
      state.coa = DEFAULT_COA.map((x) => ({ ...x }));
      saveCOA();
    }

    try {
      const rawV = localStorage.getItem(VOUCHER_STORAGE_KEY);
      if (rawV) {
        const parsedV = JSON.parse(rawV);
        if (Array.isArray(parsedV)) {
          state.vouchers = parsedV;
        }
      }
    } catch (e) {
      console.error("Vouchers load failed:", e);
    }
  }

  function saveCOA() {
    try {
      localStorage.setItem(COA_STORAGE_KEY, JSON.stringify(state.coa));
    } catch (e) {
      console.error("COA save failed:", e);
    }
    if (typeof window.syncCOAToCloud === "function") {
      try {
        window.syncCOAToCloud(state.coa);
      } catch (e) {
        console.warn("syncCOAToCloud warning:", e);
      }
    }
  }

  function saveVouchers() {
    try {
      localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify(state.vouchers));
    } catch (e) {
      console.error("Vouchers save failed:", e);
    }
    if (typeof window.syncVouchersToCloud === "function") {
      try {
        window.syncVouchersToCloud(state.vouchers);
      } catch (e) {
        console.warn("syncVouchersToCloud warning:", e);
      }
    }
  }

  function getActiveVoucherType() {
    const internalType = document.getElementById("step1VoucherType")?.value;
    if (internalType) return internalType;

    const extTypeEl = document.querySelector(
      "#voucherType, #voucherTypeSelect, select[name='voucherType'], select[data-voucher-type]"
    );
    if (extTypeEl && extTypeEl.value) return extTypeEl.value;

    return "Expense";
  }

  // Strictly filter COA by Voucher Type so Income/Construction/Neundrajaat never leak into Expense
  function getAccountsForVoucherType(vType) {
    const type = String(vType || "Expense").trim().toLowerCase();
    if (type === "expense" || type === "expance") {
      return state.coa.filter((a) => String(a.mainHead || "").toLowerCase().includes("expense"));
    }
    if (type === "neundrajaat") {
      return state.coa.filter((a) => String(a.mainHead || "").toLowerCase().includes("neundrajaat"));
    }
    if (type === "income") {
      return state.coa.filter((a) => String(a.mainHead || "").toLowerCase().includes("income"));
    }
    if (type === "construction") {
      return state.coa.filter((a) => String(a.mainHead || "").toLowerCase().includes("construction"));
    }
    return [];
  }

  function getNeundrajaatVendors() {
    return state.coa.filter(
      (item) =>
        String(item.mainHead || "").toLowerCase().includes("neundrajaat") ||
        String(item.subHeadCode || "").startsWith("03-01-00") ||
        String(item.detailCode || "").startsWith("03-01-00")
    );
  }

  function getPurchaseVendors() {
    return state.coa.filter(
      (item) =>
        item.requiresVendor === true &&
        !String(item.mainHead || "").toLowerCase().includes("neundrajaat") &&
        !String(item.mainHead || "").toLowerCase().includes("income")
    );
  }

  function isIncomeOptionTextOrValue(val, text) {
    const combined = `${String(val || "")} ${String(text || "")}`.trim().toLowerCase();
    if (!combined) return false;
    if (
      combined.startsWith("01 -") ||
      combined.startsWith("01—") ||
      combined.startsWith("01-") ||
      combined.startsWith("01 ") ||
      combined.includes("01 — income") ||
      combined.includes("01 - income") ||
      combined.includes("regular monthly salary") ||
      combined.includes("food subsidy") ||
      combined.includes("petrol subsidy") ||
      combined.includes("anvail bounce") ||
      /\bincome\b/.test(combined)
    ) {
      return true;
    }
    return false;
  }

  function isExpenseContextSelect(sel) {
    if (!sel || sel.closest(`#${ROOT_CONTAINER_ID}`)) return false;
    if (sel.matches("select[data-strict-coa='true'], #partyAccountSelect, #voucherAccountSelect")) {
      return true;
    }
    const firstOptText = String(sel.options?.[0]?.textContent || "").toLowerCase();
    const ariaOrId = `${sel.id || ""} ${sel.name || ""} ${sel.getAttribute("aria-label") || ""}`.toLowerCase();
    return (
      firstOptText.includes("expense") ||
      ariaOrId.includes("expense") ||
      ariaOrId.includes("party") ||
      ariaOrId.includes("account")
    );
  }

  // Strip 01 - Income & non-Expense options whenever Voucher Type is Expense
  function enforceStrictExternalDropdowns(strictAccounts = null, preserveExisting = true) {
    if (state.isSanitizingExternal) return;
    state.isSanitizingExternal = true;

    try {
      const activeType = String(getActiveVoucherType() || "Expense").trim().toLowerCase();
      const isExpenseMode = activeType === "expense" || activeType === "expance";

      const allSelects = Array.from(document.querySelectorAll("select"));
      allSelects.forEach((sel) => {
        if (sel.closest(`#${ROOT_CONTAINER_ID}`)) return;

        if (strictAccounts && sel.matches("select[data-strict-coa='true'], #partyAccountSelect, #voucherAccountSelect")) {
          const prevVal = preserveExisting ? sel.value : "";
          sel.innerHTML = `<option value="">-- منتخب کھاتہ --</option>`;
          strictAccounts.forEach((acc) => {
            const code = acc.accountCode || acc.detailCode || acc.subHeadCode || acc.id;
            const name = acc.accountName || acc.detailName || acc.subHeadName || "";
            if (isExpenseMode && isIncomeOptionTextOrValue(code, name)) return;
            const opt = document.createElement("option");
            opt.value = code;
            opt.textContent = `${code} — ${name}`;
            sel.appendChild(opt);
          });
          if (prevVal && Array.from(sel.options).some((o) => o.value === prevVal)) {
            sel.value = prevVal;
          }
        }

        if (isExpenseMode && isExpenseContextSelect(sel)) {
          let removedAny = false;
          Array.from(sel.options).forEach((opt, idx) => {
            if (idx === 0 && (!opt.value || String(opt.textContent || "").trim().startsWith("--"))) {
              return;
            }
            if (isIncomeOptionTextOrValue(opt.value, opt.textContent)) {
              opt.remove();
              removedAny = true;
            }
          });
          if (removedAny && sel.selectedIndex === -1 && sel.options.length > 0) {
            sel.selectedIndex = 0;
          }
        }
      });
    } finally {
      state.isSanitizingExternal = false;
    }
  }

  function installDropdownGuardObserver() {
    if (typeof MutationObserver === "undefined" || !document.body) return;
    const observer = new MutationObserver(() => {
      if (!state.isSanitizingExternal) {
        enforceStrictExternalDropdowns(null, true);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function renderLayout() {
    let root = document.getElementById(ROOT_CONTAINER_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ROOT_CONTAINER_ID;
      document.body.appendChild(root);
    }

    const comboOptionsHtml = COMBO_ITEMS_10.map(
      (item, idx) => `<option value="${idx + 1}">${escapeHtml(item)}</option>`
    ).join("");

    root.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#0f172a;display:grid;gap:18px;margin:14px 0;">

        <!-- STEP-BY-STEP VOUCHER ENTRY -->
        <div style="border:1px solid #cbd5e1;border-radius:10px;padding:16px;background:#ffffff;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:17px;">مرحلہ وار واؤچر انٹری (Strict Step-by-Step Cascade &amp; Full Form)</h3>
            <span id="voucherEditBadge" style="font-size:12px;padding:4px 10px;border-radius:999px;background:#e2e8f0;">نیا واؤچر (New Entry)</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">
            <div>
              <label for="step1VoucherType" style="display:block;font-weight:600;margin-bottom:4px;">Step 1: Voucher Type</label>
              <select id="step1VoucherType" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;">
                <option value="Expense" selected>Expense (ایکسپنس)</option>
                <option value="Neundrajaat">Neundrajaat (نیوندراجات)</option>
                <option value="Income">Income (آمدنی)</option>
                <option value="Construction">Construction (تعمیرات)</option>
              </select>
            </div>

            <div id="ndDirectionWrap" style="display:none;">
              <label for="ndFlowDirection" style="display:block;font-weight:600;margin-bottom:4px;">نیوندراجات نوعیت (Inflow / Outflow)</label>
              <select id="ndFlowDirection" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;">
                <option value="Outflow">Outflow (آؤٹ فلو — دیا گیا)</option>
                <option value="Inflow">Inflow (ان فلو — موصول ہوا)</option>
              </select>
            </div>

            <div>
              <label for="step2SubHead" style="display:block;font-weight:600;margin-bottom:4px;">Step 2: Sub Head / قسم</label>
              <select id="step2SubHead" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>

            <div>
              <label for="step3DetailHead" style="display:block;font-weight:600;margin-bottom:4px;">Step 3: Detail Head / ذیلی قسم</label>
              <select id="step3DetailHead" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>

            <div>
              <label for="step4Account" style="display:block;font-weight:600;margin-bottom:4px;">Step 4: Account / تفصیل</label>
              <select id="step4Account" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>
          </div>

          <!-- Conditional Vendor & Event Columns -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px;">
            <div id="conditionalVendorCol" style="display:none;">
              <label id="vendorColLabel" for="voucherVendorSelect" style="display:block;font-weight:600;margin-bottom:4px;">Vendor (وینڈر)</label>
              <select id="voucherVendorSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>

            <div id="conditionalEventCol" style="display:none;">
              <label for="voucherEventInput" style="display:block;font-weight:600;margin-bottom:4px;">Event (ایونٹ / تقریب)</label>
              <input type="text" id="voucherEventInput" placeholder="مثال: بیٹی سمیرا کی شادی یا محمد اون کی شادی" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>
          </div>

          <!-- Branch Full Form -->
          <div id="branchFullFormBox" style="margin-top:14px;padding:14px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;">
            <div id="fullFormTitle" style="font-weight:700;margin-bottom:10px;">مطلوبہ فل فارم (Full Form)</div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
              <div id="utilityLocationWrap" style="display:none;">
                <label for="utilityLocationInput" style="display:block;font-weight:600;margin-bottom:4px;">گھر / جگہ / کنکشن نمبر</label>
                <input type="text" id="utilityLocationInput" placeholder="مثال: مکان نمبر / میٹر یا کنکشن نمبر" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
              </div>

              <div id="installmentItemWrap" style="display:none;">
                <label for="installmentItemInput" style="display:block;font-weight:600;margin-bottom:4px;">آئٹم / قسط کی تفصیل</label>
                <input type="text" id="installmentItemInput" placeholder="مثال: فریج / اے سی / بیٹری / موبائل قسط" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
              </div>

              <div id="neundrajaatComboWrap" style="display:none;grid-column:1 / -1;">
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
                  <div>
                    <label for="comboItemSelect" style="display:block;font-weight:600;margin-bottom:4px;">Voucher Detail / Combo (1–10)</label>
                    <select id="comboItemSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;">
                      <option value="">-- کومبو آئٹم منتخب کریں --</option>
                      ${comboOptionsHtml}
                    </select>
                  </div>
                  <div>
                    <label for="comboItemDesc" style="display:block;font-weight:600;margin-bottom:4px;">چیز کی تفصیل (Item Detail)</label>
                    <input type="text" id="comboItemDesc" placeholder="مثال: سوٹ، سونا یا کومبو تفصیل" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                  </div>
                  <div>
                    <label for="comboUomInput" style="display:block;font-weight:600;margin-bottom:4px;">UOM (یونٹ)</label>
                    <input type="text" id="comboUomInput" placeholder="مثال: عدد، تولہ، جوڑا، کلو" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                  </div>
                  <div>
                    <label for="comboQtyInput" style="display:block;font-weight:600;margin-bottom:4px;">Qty (مقدار)</label>
                    <input type="number" step="any" id="comboQtyInput" placeholder="1" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                  </div>
                </div>
              </div>

              <div>
                <label for="voucherAmountInput" style="display:block;font-weight:600;margin-bottom:4px;">Amount (رقم)</label>
                <input type="number" step="any" id="voucherAmountInput" placeholder="0" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
              </div>

              <div style="grid-column:1 / -1;">
                <label for="voucherRemarksInput" style="display:block;font-weight:600;margin-bottom:4px;">Remarks (ریمارکس — ہمیشہ کھلا)</label>
                <input type="text" id="voucherRemarksInput" placeholder="مزید تفصیل یا کومبو ریمارکس لکھیں" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
              </div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
              <button type="button" id="saveVoucherBtn" style="padding:8px 18px;border-radius:6px;border:none;background:#15803d;color:#fff;font-weight:600;cursor:pointer;">واؤچر محفوظ کریں (Save Voucher)</button>
              <button type="button" id="resetVoucherBtn" style="padding:8px 14px;border-radius:6px;border:1px solid #94a3b8;background:#fff;color:#0f172a;cursor:pointer;">نیا / صاف کریں (Clear)</button>
            </div>
          </div>

          <!-- Saved Neundrajaat Vouchers with Edit & Delete -->
          <div style="margin-top:18px;">
            <div style="font-weight:700;margin-bottom:8px;">محفوظ شدہ نیوندراجات واؤچرز — Inflow / Outflow (Edit &amp; Delete)</div>
            <div id="neundrajaatVouchersList" style="border:1px solid #e2e8f0;border-radius:8px;padding:10px;background:#ffffff;max-height:280px;overflow:auto;"></div>
          </div>
        </div>

        <!-- COA MANAGER -->
        <div style="border:1px solid #cbd5e1;border-radius:10px;padding:16px;background:#ffffff;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:17px;">Chart of Accounts منیجر (Sub Head, Detail Head &amp; نیا وینڈر 03-01-00)</h3>
            <div style="display:flex;gap:8px;">
              <button type="button" id="coaNewBtn" style="padding:6px 12px;border-radius:6px;border:1px solid #0f172a;background:#0f172a;color:#fff;cursor:pointer;">+ نیا کوڈ / وینڈر</button>
              <button type="button" id="coaEditBtn" style="padding:6px 12px;border-radius:6px;border:1px solid #64748b;background:#fff;color:#0f172a;cursor:pointer;">✎ منتخب ایڈٹ کریں</button>
            </div>
          </div>

          <div id="coaModeText" style="padding:8px 12px;border-radius:6px;background:#f1f5f9;margin-bottom:12px;font-size:13px;">
            موڈ: <strong>نیا (New)</strong> — پرانا ریکارڈ محفوظ رہے گا۔
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">
            <div>
              <label for="coaMainHeadInput" style="display:block;font-weight:600;margin-bottom:4px;">Main Head</label>
              <select id="coaMainHeadInput" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;">
                <option value="02 - Expenses" selected>02 - Expenses</option>
                <option value="03 - Neundrajaat">03 - Neundrajaat</option>
                <option value="01 - Income">01 - Income</option>
                <option value="04 - Construction">04 - Construction</option>
              </select>
            </div>

            <div>
              <label for="coaSubHeadSelect" style="display:block;font-weight:600;margin-bottom:4px;">موجودہ Sub Head</label>
              <select id="coaSubHeadSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>

            <div>
              <label for="coaSubCodeInput" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Code</label>
              <input type="text" id="coaSubCodeInput" placeholder="مثال: 02-01 یا 03-01-00" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>

            <div>
              <label for="coaSubNameInput" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Name</label>
              <input type="text" id="coaSubNameInput" placeholder="Sub Head کا نام" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>

            <div style="grid-column:1 / -1;">
              <label for="coaSubDescInput" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Description (ہمیشہ کھلا)</label>
              <input type="text" id="coaSubDescInput" placeholder="Sub Head کی Description" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>

            <div>
              <label for="coaDetailSelect" style="display:block;font-weight:600;margin-bottom:4px;">موجودہ Detail Head</label>
              <select id="coaDetailSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;"></select>
            </div>

            <div>
              <label for="coaDetailCodeInput" style="display:block;font-weight:600;margin-bottom:4px;">Detail / Account Code</label>
              <input type="text" id="coaDetailCodeInput" placeholder="مثال: 02-01-04 یا 03-01-00-002" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>

            <div>
              <label for="coaDetailNameInput" style="display:block;font-weight:600;margin-bottom:4px;">Detail / Vendor Name (نام)</label>
              <input type="text" id="coaDetailNameInput" placeholder="نام / تفصیل" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
            </div>

            <div style="grid-column:1 / -1;">
              <label for="coaDetailDescInput" style="display:block;font-weight:600;margin-bottom:4px;">Detail Head Description (ہمیشہ کھلا)</label>
              <textarea id="coaDetailDescInput" rows="2" placeholder="Detail Head کی Description لکھیں" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;"></textarea>
            </div>

            <div id="ndVendorExtraFields" style="display:none;grid-column:1 / -1;padding:10px;border:1px dashed #94a3b8;border-radius:8px;background:#f8fafc;">
              <div style="font-weight:700;margin-bottom:8px;">نیا نیوندراجات وینڈر (03-01-00) کی لازمی تفصیل</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
                <div>
                  <label for="coaParentageInput" style="display:block;font-weight:600;margin-bottom:4px;">ولدیت (Parentage)</label>
                  <input type="text" id="coaParentageInput" placeholder="مثال: ولد امام دین" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                </div>
                <div>
                  <label for="coaAddressInput" style="display:block;font-weight:600;margin-bottom:4px;">پتہ (Address)</label>
                  <input type="text" id="coaAddressInput" placeholder="مکمل پتہ" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                </div>
                <div>
                  <label for="coaPhoneInput" style="display:block;font-weight:600;margin-bottom:4px;">فون نمبر (Phone)</label>
                  <input type="text" id="coaPhoneInput" placeholder="03XX-XXXXXXX" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;box-sizing:border-box;" />
                </div>
              </div>
            </div>

            <div>
              <label for="coaRequiresVendorSelect" style="display:block;font-weight:600;margin-bottom:4px;">کیا اس کوڈ میں Vendor کالم آئے؟</label>
              <select id="coaRequiresVendorSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#fff;">
                <option value="auto">خودکار (Auto — خریداری/قسط/نیوندراجات میں ہاں، بل میں نہیں)</option>
                <option value="yes">ہاں (Yes)</option>
                <option value="no">نہیں (No)</option>
              </select>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" id="coaSaveBtn" style="padding:8px 18px;border-radius:6px;border:none;background:#1d4ed8;color:#fff;font-weight:600;cursor:pointer;">COA محفوظ کریں (Save COA)</button>
            <button type="button" id="coaClearBtn" style="padding:8px 14px;border-radius:6px;border:1px solid #94a3b8;background:#fff;color:#0f172a;cursor:pointer;">صاف کریں (Clear)</button>
          </div>
        </div>

      </div>
    `;

    bindAllEvents();
    syncStepCascade(true);
    refreshCoaSubHeads();
    refreshCoaDetails();
    toggleNdVendorExtraFields();
    renderNeundrajaatVouchers();
    installDropdownGuardObserver();
  }

  function syncStepCascade(forceExternalSync = false) {
    const vType = document.getElementById("step1VoucherType")?.value || "Expense";
    const ndWrap = document.getElementById("ndDirectionWrap");
    if (ndWrap) {
      ndWrap.style.display = vType === "Neundrajaat" ? "block" : "none";
    }

    const typeAccounts = getAccountsForVoucherType(vType);
    if (forceExternalSync) {
      enforceStrictExternalDropdowns(typeAccounts, true);
    } else {
      enforceStrictExternalDropdowns(null, true);
    }

    const subSelect = document.getElementById("step2SubHead");
    if (!subSelect) return;

    const prevSub = subSelect.value;
    const subMap = new Map();
    typeAccounts.forEach((acc) => {
      const key = `${acc.subHeadCode || ""}||${acc.subHeadName || ""}`;
      if (!subMap.has(key)) {
        subMap.set(key, acc);
      }
    });

    subSelect.innerHTML = `<option value="">-- Sub Head منتخب کریں --</option>`;
    subMap.forEach((acc, key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${acc.subHeadCode ? acc.subHeadCode + " — " : ""}${acc.subHeadName || ""}`;
      subSelect.appendChild(opt);
    });

    if (prevSub && subMap.has(prevSub)) {
      subSelect.value = prevSub;
    } else if (subSelect.options.length > 1) {
      subSelect.selectedIndex = 1;
    }

    syncStep3AndStep4(forceExternalSync);
  }

  function syncStep3AndStep4(forceExternalSync = false) {
    const vType = document.getElementById("step1VoucherType")?.value || "Expense";
    const subKey = document.getElementById("step2SubHead")?.value || "";
    const [subCode, subName] = subKey.split("||");

    const step3 = document.getElementById("step3DetailHead");
    const step4 = document.getElementById("step4Account");
    if (!step3 || !step4) return;

    const filtered = getAccountsForVoucherType(vType).filter((acc) => {
      if (!subKey) return false;
      return (acc.subHeadCode || "") === (subCode || "") && (acc.subHeadName || "") === (subName || "");
    });

    const prev3 = step3.value;
    step3.innerHTML = `<option value="">-- Detail Head منتخب کریں --</option>`;
    filtered.forEach((acc) => {
      const opt = document.createElement("option");
      opt.value = acc.id;
      opt.textContent = `${acc.detailCode ? acc.detailCode + " — " : ""}${acc.detailName || ""}`;
      step3.appendChild(opt);
    });
    if (prev3 && filtered.some((x) => x.id === prev3)) {
      step3.value = prev3;
    } else if (step3.options.length > 1) {
      step3.selectedIndex = 1;
    }

    const selectedAcc = filtered.find((x) => x.id === step3.value) || null;
    step4.innerHTML = `<option value="">-- Account / تفصیل منتخب کریں --</option>`;
    if (selectedAcc) {
      const label = selectedAcc.accountCode
        ? `${selectedAcc.accountCode} — ${selectedAcc.accountName || selectedAcc.detailName}`
        : `${selectedAcc.detailCode || ""} — ${selectedAcc.detailName || ""}`;
      const opt = document.createElement("option");
      opt.value = selectedAcc.id;
      opt.textContent = label;
      step4.appendChild(opt);
      step4.value = selectedAcc.id;
    }

    if (forceExternalSync) {
      enforceStrictExternalDropdowns(filtered, true);
    } else {
      enforceStrictExternalDropdowns(null, true);
    }
    updateConditionalColumnsAndFullForm(vType, selectedAcc);
  }

  function updateConditionalColumnsAndFullForm(vType, selectedAcc) {
    const vendorCol = document.getElementById("conditionalVendorCol");
    const vendorLabel = document.getElementById("vendorColLabel");
    const vendorSelect = document.getElementById("voucherVendorSelect");
    const eventCol = document.getElementById("conditionalEventCol");

    const utilWrap = document.getElementById("utilityLocationWrap");
    const instWrap = document.getElementById("installmentItemWrap");
    const ndComboWrap = document.getElementById("neundrajaatComboWrap");
    const formTitle = document.getElementById("fullFormTitle");

    const branchType = selectedAcc?.branchType || "standard";
    const subNameLower = String(selectedAcc?.subHeadName || "").toLowerCase();
    const isUtility = branchType === "utility_bill" || subNameLower.includes("utility");
    const isInstallment = branchType === "installment" || subNameLower.includes("installment");
    const isNeundrajaat = vType === "Neundrajaat";

    let showVendor = false;
    if (selectedAcc?.requiresVendor === true) {
      showVendor = true;
    } else if (selectedAcc?.requiresVendor === false) {
      showVendor = false;
    } else if (isNeundrajaat || isInstallment || branchType === "vendor_purchase" || vType === "Construction") {
      showVendor = true;
    }
    if (isUtility && selectedAcc?.requiresVendor !== true) {
      showVendor = false;
    }

    if (vendorCol) {
      vendorCol.style.display = showVendor ? "block" : "none";
    }

    if (showVendor && vendorSelect) {
      const prevV = vendorSelect.value;
      vendorSelect.innerHTML = `<option value="">-- Vendor منتخب کریں --</option>`;
      if (isNeundrajaat) {
        if (vendorLabel) vendorLabel.textContent = "Vendor (نیوندراجات — 03-01-00)";
        getNeundrajaatVendors().forEach((v) => {
          const fullName = `${v.detailName || ""}${v.parentage ? " " + v.parentage : ""}`.trim();
          const opt = document.createElement("option");
          opt.value = fullName || v.detailCode;
          opt.textContent = `${v.detailCode ? v.detailCode + " — " : ""}${fullName}`;
          vendorSelect.appendChild(opt);
        });
      } else {
        if (vendorLabel) vendorLabel.textContent = "Vendor (سپلائر / دکاندار)";
        const purchaseList = getPurchaseVendors();
        if (purchaseList.length > 0) {
          purchaseList.forEach((v) => {
            const opt = document.createElement("option");
            opt.value = v.detailName || v.detailCode;
            opt.textContent = `${v.detailCode ? v.detailCode + " — " : ""}${v.detailName}`;
            vendorSelect.appendChild(opt);
          });
        } else {
          const opt = document.createElement("option");
          opt.value = "General Vendor / Supplier";
          opt.textContent = "General Vendor / Supplier";
          vendorSelect.appendChild(opt);
        }
      }
      if (prevV && Array.from(vendorSelect.options).some((o) => o.value === prevV)) {
        vendorSelect.value = prevV;
      }
    }

    if (eventCol) {
      eventCol.style.display = isNeundrajaat || selectedAcc?.requiresEvent ? "block" : "none";
    }

    if (utilWrap) utilWrap.style.display = isUtility ? "block" : "none";
    if (instWrap) instWrap.style.display = isInstallment ? "block" : "none";
    if (ndComboWrap) ndComboWrap.style.display = isNeundrajaat ? "block" : "none";

    if (formTitle) {
      if (isNeundrajaat) {
        const flow = document.getElementById("ndFlowDirection")?.value || "Outflow";
        formTitle.textContent = `نیوندراجات (${flow}) — Vendor، Event اور Combo (UOM، Qty، Amount، Remarks) فل فارم`;
      } else if (isUtility) {
        formTitle.textContent = `${selectedAcc?.detailName || "یوٹیلیٹی بل"} — فل فارم (گھر / جگہ / کنکشن نمبر و تفصیل)`;
      } else if (isInstallment) {
        formTitle.textContent = "انسٹالمنٹ فل فارم (وینڈر، آئٹم/قسط و تفصیل)";
      } else {
        formTitle.textContent = `${selectedAcc?.detailName || "اکاؤنٹ"} — فل فارم`;
      }
    }
  }

  function handleSaveVoucher() {
    const vType = document.getElementById("step1VoucherType")?.value || "Expense";
    const direction = document.getElementById("ndFlowDirection")?.value || "Outflow";
    const subKey = document.getElementById("step2SubHead")?.value || "";
    const detailId = document.getElementById("step3DetailHead")?.value || "";
    const accountId = document.getElementById("step4Account")?.value || detailId;
    const vendor = (document.getElementById("voucherVendorSelect")?.value || "").trim();
    const eventName = (document.getElementById("voucherEventInput")?.value || "").trim();
    const utilityLocation = (document.getElementById("utilityLocationInput")?.value || "").trim();
    const installmentItem = (document.getElementById("installmentItemInput")?.value || "").trim();
    const comboItem = document.getElementById("comboItemSelect")?.value || "";
    const comboDesc = (document.getElementById("comboItemDesc")?.value || "").trim();
    const comboUom = (document.getElementById("comboUomInput")?.value || "").trim();
    const comboQty = (document.getElementById("comboQtyInput")?.value || "").trim();
    const amount = Number(document.getElementById("voucherAmountInput")?.value || 0);
    const remarks = (document.getElementById("voucherRemarksInput")?.value || "").trim();

    const accObj = state.coa.find((x) => x.id === accountId || x.id === detailId) || null;

    const record = {
      id: state.editingVoucherId || `vch-${Date.now()}`,
      voucherType: vType,
      direction: vType === "Neundrajaat" ? direction : null,
      subHead: subKey,
      accountId: accObj?.id || accountId,
      accountLabel: accObj
        ? `${accObj.accountCode || accObj.detailCode || ""} — ${accObj.accountName || accObj.detailName || ""}`
        : accountId,
      vendor,
      eventName,
      utilityLocation,
      installmentItem,
      comboItem,
      comboDesc,
      comboUom,
      comboQty,
      amount,
      remarks,
      updatedAt: new Date().toISOString()
    };

    if (state.editingVoucherId) {
      const idx = state.vouchers.findIndex((v) => v.id === state.editingVoucherId);
      if (idx !== -1) state.vouchers[idx] = record;
      else state.vouchers.unshift(record);
    } else {
      state.vouchers.unshift(record);
    }

    saveVouchers();
    resetVoucherForm();
    renderNeundrajaatVouchers();
  }

  function startEditVoucher(voucherId) {
    const v = state.vouchers.find((item) => item.id === voucherId);
    if (!v) return;

    state.editingVoucherId = v.id;
    const badge = document.getElementById("voucherEditBadge");
    if (badge) {
      badge.textContent = `ایڈٹ واؤچر: ${v.direction || v.voucherType}`;
      badge.style.background = "#fef08a";
    }

    document.getElementById("step1VoucherType").value = v.voucherType || "Neundrajaat";
    if (v.direction) {
      document.getElementById("ndFlowDirection").value = v.direction;
    }
    syncStepCascade(false);

    if (v.subHead) {
      const subSel = document.getElementById("step2SubHead");
      if (Array.from(subSel.options).some((o) => o.value === v.subHead)) {
        subSel.value = v.subHead;
        syncStep3AndStep4(false);
      }
    }
    if (v.accountId) {
      const detSel = document.getElementById("step3DetailHead");
      if (Array.from(detSel.options).some((o) => o.value === v.accountId)) {
        detSel.value = v.accountId;
        syncStep3AndStep4(false);
      }
    }

    if (v.vendor) document.getElementById("voucherVendorSelect").value = v.vendor;
    document.getElementById("voucherEventInput").value = v.eventName || "";
    document.getElementById("utilityLocationInput").value = v.utilityLocation || "";
    document.getElementById("installmentItemInput").value = v.installmentItem || "";
    document.getElementById("comboItemSelect").value = v.comboItem || "";
    document.getElementById("comboItemDesc").value = v.comboDesc || "";
    document.getElementById("comboUomInput").value = v.comboUom || "";
    document.getElementById("comboQtyInput").value = v.comboQty || "";
    document.getElementById("voucherAmountInput").value = v.amount || "";
    document.getElementById("voucherRemarksInput").value = v.remarks || "";
  }

  function deleteVoucher(voucherId) {
    state.vouchers = state.vouchers.filter((item) => item.id !== voucherId);
    if (state.editingVoucherId === voucherId) {
      resetVoucherForm();
    }
    saveVouchers();
    renderNeundrajaatVouchers();
  }

  function resetVoucherForm() {
    state.editingVoucherId = null;
    const badge = document.getElementById("voucherEditBadge");
    if (badge) {
      badge.textContent = "نیا واؤچر (New Entry)";
      badge.style.background = "#e2e8f0";
    }
    document.getElementById("voucherEventInput").value = "";
    document.getElementById("utilityLocationInput").value = "";
    document.getElementById("installmentItemInput").value = "";
    document.getElementById("comboItemSelect").value = "";
    document.getElementById("comboItemDesc").value = "";
    document.getElementById("comboUomInput").value = "";
    document.getElementById("comboQtyInput").value = "";
    document.getElementById("voucherAmountInput").value = "";
    document.getElementById("voucherRemarksInput").value = "";
  }

  function renderNeundrajaatVouchers() {
    const list = document.getElementById("neundrajaatVouchersList");
    if (!list) return;

    const ndList = state.vouchers.filter((v) => v.voucherType === "Neundrajaat");
    if (!ndList.length) {
      list.innerHTML = `<div style="color:#64748b;padding:6px;">ابھی کوئی نیوندراجات (Inflow / Outflow) واؤچر محفوظ نہیں ہے۔</div>`;
      return;
    }

    list.innerHTML = ndList
      .map(
        (v) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px;border-bottom:1px solid #f1f5f9;flex-wrap:wrap;">
          <div>
            <strong>[${escapeHtml(v.direction || "Neundrajaat")}]</strong>
            <span>Vendor: <strong>${escapeHtml(v.vendor || "-")}</strong></span>
            ${v.eventName ? ` | Event: <strong>${escapeHtml(v.eventName)}</strong>` : ""}
            <div style="font-size:12px;color:#475569;">
              Amount: <strong>${escapeHtml(String(v.amount || 0))}</strong>
              ${v.comboItem ? ` | Combo #${escapeHtml(v.comboItem)}` : ""}
              ${v.comboDesc ? ` (${escapeHtml(v.comboDesc)})` : ""}
              ${v.comboQty ? ` | Qty: ${escapeHtml(String(v.comboQty))}` : ""}
              ${v.comboUom ? ` ${escapeHtml(v.comboUom)}` : ""}
              ${v.remarks ? ` | Remarks: ${escapeHtml(v.remarks)}` : ""}
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" data-nd-edit="${escapeHtml(v.id)}" style="padding:5px 10px;border-radius:5px;border:1px solid #0284c7;background:#f0f9ff;color:#0369a1;cursor:pointer;">Edit</button>
            <button type="button" data-nd-del="${escapeHtml(v.id)}" style="padding:5px 10px;border-radius:5px;border:1px solid #dc2626;background:#fef2f2;color:#b91c1c;cursor:pointer;">Delete</button>
          </div>
        </div>
      `
      )
      .join("");

    list.querySelectorAll("button[data-nd-edit]").forEach((btn) => {
      btn.addEventListener("click", () => startEditVoucher(btn.getAttribute("data-nd-edit")));
    });
    list.querySelectorAll("button[data-nd-del]").forEach((btn) => {
      btn.addEventListener("click", () => deleteVoucher(btn.getAttribute("data-nd-del")));
    });
  }

  function toggleNdVendorExtraFields() {
    const mainHead = document.getElementById("coaMainHeadInput")?.value || "";
    const subCode = document.getElementById("coaSubCodeInput")?.value || "";
    const detCode = document.getElementById("coaDetailCodeInput")?.value || "";
    const wrap = document.getElementById("ndVendorExtraFields");
    if (!wrap) return;

    const show =
      mainHead.includes("Neundrajaat") ||
      subCode.startsWith("03-01-00") ||
      detCode.startsWith("03-01-00");
    wrap.style.display = show ? "block" : "none";
  }

  function refreshCoaSubHeads() {
    const mainHead = document.getElementById("coaMainHeadInput")?.value || "";
    const sel = document.getElementById("coaSubHeadSelect");
    if (!sel) return;

    const map = new Map();
    state.coa.forEach((a) => {
      if (a.mainHead !== mainHead) return;
      const key = `${a.subHeadCode || ""}||${a.subHeadName || ""}`;
      if ((a.subHeadCode || a.subHeadName) && !map.has(key)) {
        map.set(key, a);
      }
    });

    sel.innerHTML = `<option value="">-- نیا Sub Head لکھیں --</option>`;
    map.forEach((a, key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${a.subHeadCode ? a.subHeadCode + " — " : ""}${a.subHeadName || ""}`;
      sel.appendChild(opt);
    });
  }

  function refreshCoaDetails() {
    const mainHead = document.getElementById("coaMainHeadInput")?.value || "";
    const subKey = document.getElementById("coaSubHeadSelect")?.value || "";
    const [subCode, subName] = subKey.split("||");
    const sel = document.getElementById("coaDetailSelect");
    if (!sel) return;

    const items = state.coa.filter((a) => {
      if (a.mainHead !== mainHead) return false;
      if (!subKey) return true;
      return (a.subHeadCode || "") === (subCode || "") && (a.subHeadName || "") === (subName || "");
    });

    sel.innerHTML = `<option value="">-- نیا Detail Head لکھیں --</option>`;
    items.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a.id;
      opt.textContent = `${a.detailCode ? a.detailCode + " — " : ""}${a.detailName || ""}`;
      sel.appendChild(opt);
    });
  }

  function setCoaMode(mode, record = null) {
    const banner = document.getElementById("coaModeText");
    if (mode === "edit" && record) {
      state.coaMode = "edit";
      state.coaEditingId = record.id;
      document.getElementById("coaMainHeadInput").value = record.mainHead || "02 - Expenses";
      document.getElementById("coaSubCodeInput").value = record.subHeadCode || "";
      document.getElementById("coaSubNameInput").value = record.subHeadName || "";
      document.getElementById("coaSubDescInput").value = record.subHeadDescription || "";
      document.getElementById("coaDetailCodeInput").value = record.detailCode || "";
      document.getElementById("coaDetailNameInput").value = record.detailName || "";
      document.getElementById("coaDetailDescInput").value = record.description || "";
      document.getElementById("coaParentageInput").value = record.parentage || "";
      document.getElementById("coaAddressInput").value = record.address || "";
      document.getElementById("coaPhoneInput").value = record.phone || "";
      if (banner) {
        banner.innerHTML = `موڈ: <strong>ایڈٹ (Edit)</strong> — <strong>${escapeHtml(record.detailCode || record.id)}</strong> میں ترمیم ہو رہی ہے۔`;
      }
    } else {
      state.coaMode = "new";
      state.coaEditingId = null;
      if (banner) {
        banner.innerHTML = `موڈ: <strong>نیا (New)</strong> — نیا ریکارڈ الگ سے محفوظ ہوگا، پرانا ریکارڈ نہیں بدلے گا۔`;
      }
    }
    toggleNdVendorExtraFields();
  }

  function handleSaveCoa() {
    const mainHead = (document.getElementById("coaMainHeadInput")?.value || "").trim();
    const subHeadCode = (document.getElementById("coaSubCodeInput")?.value || "").trim();
    const subHeadName = (document.getElementById("coaSubNameInput")?.value || "").trim();
    const subHeadDescription = (document.getElementById("coaSubDescInput")?.value || "").trim();
    const detailCode = (document.getElementById("coaDetailCodeInput")?.value || "").trim();
    const detailName = (document.getElementById("coaDetailNameInput")?.value || "").trim();
    const description = (document.getElementById("coaDetailDescInput")?.value || "").trim();
    const parentage = (document.getElementById("coaParentageInput")?.value || "").trim();
    const address = (document.getElementById("coaAddressInput")?.value || "").trim();
    const phone = (document.getElementById("coaPhoneInput")?.value || "").trim();
    const reqVendorChoice = document.getElementById("coaRequiresVendorSelect")?.value || "auto";

    if (!mainHead || (!subHeadName && !detailName && !detailCode)) {
      alert("براہ کرم Main Head کے ساتھ Sub Head یا Detail Head کا نام/کوڈ درج کریں۔");
      return;
    }

    let requiresVendor = null;
    if (reqVendorChoice === "yes") requiresVendor = true;
    else if (reqVendorChoice === "no") requiresVendor = false;

    if (state.coaMode === "edit" && state.coaEditingId) {
      const idx = state.coa.findIndex((a) => a.id === state.coaEditingId);
      if (idx !== -1) {
        state.coa[idx] = {
          ...state.coa[idx],
          mainHead,
          subHeadCode,
          subHeadName,
          subHeadDescription,
          detailCode,
          detailName,
          description,
          parentage,
          address,
          phone,
          requiresVendor
        };
      }
    } else {
      const base = detailCode || subHeadCode || String(Date.now());
      const id = state.coa.some((a) => a.id === `coa-${base}`)
        ? `coa-${base}-${Math.random().toString(36).slice(2, 6)}`
        : `coa-${base}`;

      state.coa.push({
        id,
        mainHead,
        subHeadCode,
        subHeadName,
        subHeadDescription,
        detailCode,
        detailName,
        description,
        parentage,
        address,
        phone,
        requiresVendor,
        requiresEvent: mainHead.includes("Neundrajaat")
      });
    }

    saveCOA();
    refreshCoaSubHeads();
    refreshCoaDetails();
    syncStepCascade(true);
    setCoaMode("new");
  }

  function bindAllEvents() {
    document.getElementById("step1VoucherType")?.addEventListener("change", () => syncStepCascade(true));
    document.getElementById("ndFlowDirection")?.addEventListener("change", () => syncStep3AndStep4(false));
    document.getElementById("step2SubHead")?.addEventListener("change", () => syncStep3AndStep4(false));
    document.getElementById("step3DetailHead")?.addEventListener("change", () => syncStep3AndStep4(false));

    document.addEventListener("change", (e) => {
      if (e.target && e.target.tagName === "SELECT") {
        enforceStrictExternalDropdowns(null, true);
      }
    });

    document.getElementById("saveVoucherBtn")?.addEventListener("click", handleSaveVoucher);
    document.getElementById("resetVoucherBtn")?.addEventListener("click", resetVoucherForm);

    document.getElementById("coaMainHeadInput")?.addEventListener("change", () => {
      refreshCoaSubHeads();
      refreshCoaDetails();
      toggleNdVendorExtraFields();
      setCoaMode("new");
    });

    document.getElementById("coaSubCodeInput")?.addEventListener("input", toggleNdVendorExtraFields);
    document.getElementById("coaDetailCodeInput")?.addEventListener("input", toggleNdVendorExtraFields);

    document.getElementById("coaSubHeadSelect")?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (val) {
        const [code, name] = val.split("||");
        document.getElementById("coaSubCodeInput").value = code || "";
        document.getElementById("coaSubNameInput").value = name || "";
        const foundSub = state.coa.find(
          (a) => (a.subHeadCode || "") === (code || "") && (a.subHeadName || "") === (name || "")
        );
        if (foundSub?.subHeadDescription) {
          document.getElementById("coaSubDescInput").value = foundSub.subHeadDescription;
        }
      }
      refreshCoaDetails();
      toggleNdVendorExtraFields();
    });

    document.getElementById("coaDetailSelect")?.addEventListener("change", (e) => {
      const found = state.coa.find((a) => a.id === e.target.value);
      if (found) setCoaMode("edit", found);
      else setCoaMode("new");
    });

    document.getElementById("coaNewBtn")?.addEventListener("click", () => {
      document.getElementById("coaDetailSelect").value = "";
      document.getElementById("coaDetailCodeInput").value = "";
      document.getElementById("coaDetailNameInput").value = "";
      document.getElementById("coaDetailDescInput").value = "";
      document.getElementById("coaParentageInput").value = "";
      document.getElementById("coaAddressInput").value = "";
      document.getElementById("coaPhoneInput").value = "";
      setCoaMode("new");
    });

    document.getElementById("coaEditBtn")?.addEventListener("click", () => {
      const id = document.getElementById("coaDetailSelect")?.value;
      const found = state.coa.find((a) => a.id === id) || state.coa[0];
      if (found) setCoaMode("edit", found);
    });

    document.getElementById("coaSaveBtn")?.addEventListener("click", handleSaveCoa);

    document.getElementById("coaClearBtn")?.addEventListener("click", () => {
      [
        "coaSubCodeInput",
        "coaSubNameInput",
        "coaSubDescInput",
        "coaDetailCodeInput",
        "coaDetailNameInput",
        "coaDetailDescInput",
        "coaParentageInput",
        "coaAddressInput",
        "coaPhoneInput"
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      setCoaMode("new");
    });
  }

  function init() {
    loadData();
    renderLayout();
    enforceStrictExternalDropdowns(null, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.ConstructionCOA = {
    getCOA: () => [...state.coa],
    getVouchers: () => [...state.vouchers],
    refresh: () => syncStepCascade(true)
  };
})();
