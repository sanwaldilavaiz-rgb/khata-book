function refreshConstructionDropdowns() {
    const all = getAllCOAAccounts();
    const vendorSel = document.getElementById("cHdrVendor");
    const matSel = document.getElementById("cRowMaterial");
    const cbSel = document.getElementById("cHdrCashBank");

    // Include 04-50-01 (Bait ul Mussa) and all 04-50-xx-xxx vendors/heads
    const vendors = all.filter(a => {
      const c = String(a.code || "");
      return c.startsWith("04-50-01") || c.startsWith("04-50-02");
    });

    const materials = all.filter(a => {
      const c = String(a.code || "");
      return c.startsWith("04-");
    });

    const cashBanks = all.filter(a => String(a.code || "").startsWith("05-01-"));

    if (vendorSel) {
      const prev = vendorSel.value;
      vendorSel.innerHTML = `<option value="">-- Vendor / Head (04-50) Select Karein --</option>` +
        vendors.map(v => `<option value="${v.code}">${v.code} — ${v.name}</option>`).join("");
      if (prev) vendorSel.value = prev;
    }

    if (matSel) {
      const prev = matSel.value;
      matSel.innerHTML = `<option value="">-- Material / Head (04) Select Karein --</option>` +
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

    // Also ensure any existing voucher <select> dropdowns on the page get 04-50 items
    const mustHave = all.filter(a => {
      const c = String(a.code || "");
      return c === "04-50-01-000" || c === "04-50-02-013" || c.startsWith("04-50-01-") || c.startsWith("04-50-02-");
    });

    document.querySelectorAll("select").forEach(sel => {
      if (["cHdrVendor", "cRowMaterial", "cHdrCashBank", "cHdrProject", "cRowPayStatus"].includes(sel.id)) return;
      const existingVals = new Set(Array.from(sel.options).map(o => o.value));
      mustHave.forEach(acc => {
        if (!existingVals.has(acc.code)) {
          const opt = document.createElement("option");
          opt.value = acc.code;
          opt.textContent = `${acc.code} — ${acc.name}`;
          sel.appendChild(opt);
          existingVals.add(acc.code);
        }
      });
    });
  }
