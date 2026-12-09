/**
 * construction_and_coa.js
 * Complete Chart of Accounts (COA) Sub Head & Detail Head Manager
 * - Always-visible Sub Head & Detail Head Description fields
 * - Full Admin New & Edit support without overwriting existing records
 * - Automatic refresh for voucher dropdowns & localStorage persistence
 */
(function () {
  "use strict";

  const STORAGE_KEY = "khata_coa_accounts_v1";
  const CONTAINER_ID = "coa-sub-detail-editor";

  const DEFAULT_COA_ACCOUNTS = [
    {
      id: "coa-02-07-01",
      mainHead: "02 - Expenses",
      subHeadCode: "02-07",
      subHeadName: "General Sub Head",
      subHeadDescription: "Sub head description",
      detailCode: "02-07-01",
      detailName: "General Detail Account",
      description: "Detail head description for 02-07-01"
    }
  ];

  const appState = {
    accounts: [],
    mode: "new", // "new" | "edit"
    editingId: null
  };

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadAccounts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          appState.accounts = parsed;
          return;
        }
      }
    } catch (error) {
      console.error("Error loading COA accounts:", error);
    }
    appState.accounts = DEFAULT_COA_ACCOUNTS.map((item) => ({ ...item }));
    persistAccounts();
  }

  function persistAccounts() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.accounts));
    } catch (error) {
      console.error("Error saving COA accounts:", error);
    }

    if (typeof window.syncCOAToCloud === "function") {
      try {
        window.syncCOAToCloud(appState.accounts);
      } catch (error) {
        console.warn("Cloud sync hook warning:", error);
      }
    }
  }

  function keepDescriptionsVisible() {
    const subDesc = document.getElementById("coaSubHeadDesc");
    const detailDesc = document.getElementById("coaDetailDesc");
    if (subDesc) {
      subDesc.style.display = "block";
      subDesc.hidden = false;
      subDesc.disabled = false;
    }
    if (detailDesc) {
      detailDesc.style.display = "block";
      detailDesc.hidden = false;
      detailDesc.disabled = false;
    }
  }

  function buildEditorUI() {
    let mountNode = document.getElementById(CONTAINER_ID);
    if (!mountNode) {
      mountNode = document.createElement("div");
      mountNode.id = CONTAINER_ID;
      document.body.appendChild(mountNode);
    }

    mountNode.innerHTML = `
      <div id="coaManagerCard" style="border:1px solid #cbd5e1;border-radius:10px;padding:16px;margin:14px 0;background:#ffffff;color:#0f172a;font-family:system-ui,-apple-system,sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h3 style="margin:0;font-size:17px;">Chart of Accounts — Sub Head &amp; Detail Head</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="coaBtnNew" style="padding:7px 14px;border-radius:6px;border:1px solid #0f172a;background:#0f172a;color:#ffffff;cursor:pointer;">+ نیا شامل کریں (New)</button>
            <button type="button" id="coaBtnEdit" style="padding:7px 14px;border-radius:6px;border:1px solid #475569;background:#ffffff;color:#0f172a;cursor:pointer;">✎ منتخب کو ایڈٹ کریں (Edit)</button>
          </div>
        </div>

        <div id="coaModeBanner" style="padding:9px 12px;border-radius:6px;background:#f1f5f9;border:1px solid #e2e8f0;margin-bottom:14px;font-size:13px;">
          موجودہ موڈ: <strong>نیا شامل کریں (New)</strong> — پرانا ریکارڈ محفوظ رہے گا، نیا کوڈ الگ سے شامل ہوگا۔
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          <div>
            <label for="coaMainHead" style="display:block;font-weight:600;margin-bottom:4px;">Main Head</label>
            <select id="coaMainHead" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#ffffff;">
              <option value="01 - Income">01 - Income</option>
              <option value="02 - Expenses" selected>02 - Expenses</option>
              <option value="03 - Neundrajaat">03 - Neundrajaat</option>
              <option value="04 - Construction">04 - Construction</option>
            </select>
          </div>

          <div>
            <label for="coaSubHeadSelect" style="display:block;font-weight:600;margin-bottom:4px;">موجودہ Sub Head</label>
            <select id="coaSubHeadSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#ffffff;">
              <option value="">-- نیا Sub Head لکھیں یا منتخب کریں --</option>
            </select>
          </div>

          <div>
            <label for="coaSubHeadCode" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Code</label>
            <input type="text" id="coaSubHeadCode" placeholder="مثال: 02-07" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
          </div>

          <div>
            <label for="coaSubHeadName" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Name</label>
            <input type="text" id="coaSubHeadName" placeholder="Sub Head کا نام" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
          </div>

          <div style="grid-column:1 / -1;">
            <label for="coaSubHeadDesc" style="display:block;font-weight:600;margin-bottom:4px;">Sub Head Description</label>
            <input type="text" id="coaSubHeadDesc" placeholder="Sub Head کی تفصیل / Description لکھیں" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
          </div>

          <div>
            <label for="coaDetailSelect" style="display:block;font-weight:600;margin-bottom:4px;">موجودہ Detail Head</label>
            <select id="coaDetailSelect" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;background:#ffffff;">
              <option value="">-- نیا Detail Head لکھیں یا منتخب کریں --</option>
            </select>
          </div>

          <div>
            <label for="coaDetailCode" style="display:block;font-weight:600;margin-bottom:4px;">Detail Head Code</label>
            <input type="text" id="coaDetailCode" placeholder="مثال: 02-07-01" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
          </div>

          <div>
            <label for="coaDetailName" style="display:block;font-weight:600;margin-bottom:4px;">Detail Head Name</label>
            <input type="text" id="coaDetailName" placeholder="Detail Head کا نام" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
          </div>

          <div style="grid-column:1 / -1;">
            <label for="coaDetailDesc" style="display:block;font-weight:600;margin-bottom:4px;">Detail Head Description</label>
            <textarea id="coaDetailDesc" rows="2" placeholder="Detail Head کی مکمل Description لکھیں" style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;"></textarea>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <button type="button" id="coaSaveBtn" style="padding:8px 18px;border-radius:6px;border:none;background:#16a34a;color:#ffffff;font-weight:600;cursor:pointer;">محفوظ کریں (Save)</button>
          <button type="button" id="coaClearBtn" style="padding:8px 14px;border-radius:6px;border:1px solid #94a3b8;background:#f8fafc;color:#0f172a;cursor:pointer;">فارم صاف کریں (Clear)</button>
        </div>

        <div style="margin-top:18px;">
          <div style="font-weight:600;margin-bottom:6px;">محفوظ شدہ COA ریکارڈز (<span id="coaTotalCount">0</span>)</div>
          <div id="coaRecordsList" style="max-height:280px;overflow:auto;border:1px solid #e2e8f0;border-radius:6px;padding:8px;background:#f8fafc;"></div>
        </div>
      </div>
    `;

    bindEditorEvents();
    refreshSubHeadOptions();
    refreshDetailHeadOptions();
    renderRecordsList();
    syncVoucherDropdowns();
    keepDescriptionsVisible();
  }

  function setEditorMode(mode, record = null) {
    const banner = document.getElementById("coaModeBanner");
    if (mode === "edit" && record) {
      appState.mode = "edit";
      appState.editingId = record.id;
      document.getElementById("coaMainHead").value = record.mainHead || "02 - Expenses";
      document.getElementById("coaSubHeadCode").value = record.subHeadCode || "";
      document.getElementById("coaSubHeadName").value = record.subHeadName || "";
      document.getElementById("coaSubHeadDesc").value = record.subHeadDescription || "";
      document.getElementById("coaDetailCode").value = record.detailCode || "";
      document.getElementById("coaDetailName").value = record.detailName || "";
      document.getElementById("coaDetailDesc").value = record.description || "";
      if (banner) {
        banner.innerHTML = `موجودہ موڈ: <strong>ایڈٹ (Edit)</strong> — کوڈ <strong>${escapeHtml(record.detailCode || record.subHeadCode || record.id)}</strong> میں ترمیم ہو رہی ہے۔`;
      }
    } else {
      appState.mode = "new";
      appState.editingId = null;
      if (banner) {
        banner.innerHTML = `موجودہ موڈ: <strong>نیا شامل کریں (New)</strong> — نیا ریکارڈ الگ سے شامل ہوگا، پرانا ریکارڈ نہیں بدلے گا۔`;
      }
    }
    keepDescriptionsVisible();
  }

  function refreshSubHeadOptions() {
    const mainHead = document.getElementById("coaMainHead")?.value || "";
    const subSelect = document.getElementById("coaSubHeadSelect");
    if (!subSelect) return;

    const prevValue = subSelect.value;
    const grouped = new Map();

    appState.accounts.forEach((acc) => {
      if (acc.mainHead !== mainHead) return;
      const key = `${acc.subHeadCode || ""}||${acc.subHeadName || ""}`;
      if ((acc.subHeadCode || acc.subHeadName) && !grouped.has(key)) {
        grouped.set(key, acc);
      }
    });

    subSelect.innerHTML = `<option value="">-- نیا Sub Head لکھیں یا منتخب کریں --</option>`;
    grouped.forEach((acc, key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = `${acc.subHeadCode ? acc.subHeadCode + " — " : ""}${acc.subHeadName || ""}`;
      subSelect.appendChild(option);
    });

    if (prevValue && grouped.has(prevValue)) {
      subSelect.value = prevValue;
    }
  }

  function refreshDetailHeadOptions() {
    const mainHead = document.getElementById("coaMainHead")?.value || "";
    const subKey = document.getElementById("coaSubHeadSelect")?.value || "";
    const detailSelect = document.getElementById("coaDetailSelect");
    if (!detailSelect) return;

    const [subCodeFilter, subNameFilter] = subKey.split("||");
    const matches = appState.accounts.filter((acc) => {
      if (acc.mainHead !== mainHead) return false;
      if (!subKey) return true;
      return (acc.subHeadCode || "") === (subCodeFilter || "") && (acc.subHeadName || "") === (subNameFilter || "");
    });

    detailSelect.innerHTML = `<option value="">-- نیا Detail Head لکھیں یا منتخب کریں --</option>`;
    matches.forEach((acc) => {
      const option = document.createElement("option");
      option.value = acc.id;
      option.textContent = `${acc.detailCode ? acc.detailCode + " — " : ""}${acc.detailName || ""}`;
      detailSelect.appendChild(option);
    });
  }

  function saveAccountEntry() {
    const mainHead = (document.getElementById("coaMainHead")?.value || "").trim();
    const subHeadCode = (document.getElementById("coaSubHeadCode")?.value || "").trim();
    const subHeadName = (document.getElementById("coaSubHeadName")?.value || "").trim();
    const subHeadDescription = (document.getElementById("coaSubHeadDesc")?.value || "").trim();
    const detailCode = (document.getElementById("coaDetailCode")?.value || "").trim();
    const detailName = (document.getElementById("coaDetailName")?.value || "").trim();
    const description = (document.getElementById("coaDetailDesc")?.value || "").trim();

    if (!mainHead || (!subHeadName && !detailName && !detailCode)) {
      alert("براہ کرم Main Head کے ساتھ Sub Head یا Detail Head کا نام/کوڈ درج کریں۔");
      return;
    }

    if (appState.mode === "edit" && appState.editingId) {
      const targetIndex = appState.accounts.findIndex((item) => item.id === appState.editingId);
      if (targetIndex !== -1) {
        appState.accounts[targetIndex] = {
          ...appState.accounts[targetIndex],
          mainHead,
          subHeadCode,
          subHeadName,
          subHeadDescription,
          detailCode,
          detailName,
          description
        };
      }
    } else {
      const baseCode = detailCode || subHeadCode || String(Date.now());
      const candidateId = `coa-${baseCode}`;
      const uniqueId = appState.accounts.some((item) => item.id === candidateId)
        ? `coa-${baseCode}-${Math.random().toString(36).slice(2, 6)}`
        : candidateId;

      appState.accounts.push({
        id: uniqueId,
        mainHead,
        subHeadCode,
        subHeadName,
        subHeadDescription,
        detailCode,
        detailName,
        description
      });
    }

    persistAccounts();
    refreshSubHeadOptions();
    refreshDetailHeadOptions();
    renderRecordsList();
    syncVoucherDropdowns();
    setEditorMode("new");
  }

  function syncVoucherDropdowns() {
    const selects = document.querySelectorAll(
      "select[data-coa-dropdown='true'], #voucherAccountSelect, #partyAccountSelect, #coaAccountSelect"
    );

    selects.forEach((selectEl) => {
      const previousVal = selectEl.value;
      const existingVals = new Set(Array.from(selectEl.options).map((opt) => opt.value));

      appState.accounts.forEach((acc) => {
        const val = acc.detailCode || acc.subHeadCode || acc.id;
        const label = `${val} - ${acc.detailName || acc.subHeadName || acc.mainHead}`;
        if (!existingVals.has(val)) {
          const opt = document.createElement("option");
          opt.value = val;
          opt.textContent = label;
          selectEl.appendChild(opt);
        }
      });

      if (previousVal) {
        selectEl.value = previousVal;
      }
    });

    ["renderCOA", "renderVoucherAccounts", "refreshDropdowns", "updatePartyDropdown"].forEach((hookName) => {
      if (typeof window[hookName] === "function") {
        try {
          window[hookName](appState.accounts);
        } catch (error) {
          console.warn(`Hook ${hookName} warning:`, error);
        }
      }
    });
  }

  function renderRecordsList() {
    const listEl = document.getElementById("coaRecordsList");
    const countEl = document.getElementById("coaTotalCount");
    if (!listEl) return;

    if (countEl) {
      countEl.textContent = String(appState.accounts.length);
    }

    if (appState.accounts.length === 0) {
      listEl.innerHTML = `<div style="padding:8px;color:#64748b;">کوئی ریکارڈ موجود نہیں ہے۔</div>`;
      return;
    }

    listEl.innerHTML = appState.accounts
      .map(
        (acc) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px;border-bottom:1px solid #e2e8f0;background:#ffffff;margin-bottom:4px;border-radius:4px;">
          <div>
            <strong>${escapeHtml(acc.detailCode || acc.subHeadCode || "")}</strong> —
            <span>${escapeHtml(acc.detailName || acc.subHeadName || "")}</span>
            <div style="font-size:12px;color:#475569;margin-top:2px;">
              ${escapeHtml(acc.mainHead)} | Sub: ${escapeHtml(acc.subHeadCode)} (${escapeHtml(acc.subHeadName)})
              ${acc.subHeadDescription ? ` | Sub Desc: ${escapeHtml(acc.subHeadDescription)}` : ""}
              ${acc.description ? ` | Detail Desc: ${escapeHtml(acc.description)}` : ""}
            </div>
          </div>
          <button type="button" data-coa-edit="${escapeHtml(acc.id)}" style="padding:5px 10px;border-radius:5px;border:1px solid #64748b;background:#ffffff;cursor:pointer;">Edit</button>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll("button[data-coa-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-coa-edit");
        const found = appState.accounts.find((item) => item.id === id);
        if (found) {
          setEditorMode("edit", found);
        }
      });
    });
  }

  function clearInputs() {
    ["coaSubHeadCode", "coaSubHeadName", "coaSubHeadDesc", "coaDetailCode", "coaDetailName", "coaDetailDesc"].forEach(
      (id) => {
        const input = document.getElementById(id);
        if (input) input.value = "";
      }
    );
    const detailSelect = document.getElementById("coaDetailSelect");
    if (detailSelect) detailSelect.value = "";
    setEditorMode("new");
  }

  function bindEditorEvents() {
    document.getElementById("coaMainHead")?.addEventListener("change", () => {
      refreshSubHeadOptions();
      refreshDetailHeadOptions();
      setEditorMode("new");
    });

    document.getElementById("coaSubHeadSelect")?.addEventListener("change", (event) => {
      const selectedKey = event.target.value;
      if (selectedKey) {
        const [subCode, subName] = selectedKey.split("||");
        document.getElementById("coaSubHeadCode").value = subCode || "";
        document.getElementById("coaSubHeadName").value = subName || "";
        const matchingSub = appState.accounts.find(
          (acc) => (acc.subHeadCode || "") === (subCode || "") && (acc.subHeadName || "") === (subName || "")
        );
        if (matchingSub && matchingSub.subHeadDescription) {
          document.getElementById("coaSubHeadDesc").value = matchingSub.subHeadDescription;
        }
      }
      refreshDetailHeadOptions();
      keepDescriptionsVisible();
    });

    document.getElementById("coaDetailSelect")?.addEventListener("change", (event) => {
      const selectedId = event.target.value;
      const found = appState.accounts.find((acc) => acc.id === selectedId);
      if (found) {
        setEditorMode("edit", found);
      } else {
        setEditorMode("new");
      }
    });

    document.getElementById("coaBtnNew")?.addEventListener("click", () => {
      document.getElementById("coaDetailSelect").value = "";
      document.getElementById("coaDetailCode").value = "";
      document.getElementById("coaDetailName").value = "";
      document.getElementById("coaDetailDesc").value = "";
      setEditorMode("new");
    });

    document.getElementById("coaBtnEdit")?.addEventListener("click", () => {
      const selectedId = document.getElementById("coaDetailSelect")?.value;
      const found = appState.accounts.find((acc) => acc.id === selectedId) || appState.accounts[0];
      if (found) {
        setEditorMode("edit", found);
      }
    });

    document.getElementById("coaSaveBtn")?.addEventListener("click", saveAccountEntry);
    document.getElementById("coaClearBtn")?.addEventListener("click", clearInputs);
  }

  function initCOAEditor() {
    loadAccounts();
    buildEditorUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCOAEditor);
  } else {
    initCOAEditor();
  }

  window.ConstructionCOA = {
    getAccounts: () => appState.accounts.map((item) => ({ ...item })),
    refreshDropdowns: syncVoucherDropdowns
  };
})();
