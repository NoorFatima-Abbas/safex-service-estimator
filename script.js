// ============================================================
// SERVICE DATA
// ============================================================
const SERVICES = [
  {
    id: "webdev",
    name: "Web Development",
    tagline: "Marketing sites, portals and web apps.",
    tiers: {
      basic:    { price: 3500,  weeks: 2, blurb: "5 pages, responsive design, contact form" },
      standard: { price: 8500,  weeks: 4, blurb: "10 pages, CMS integration, basic SEO" },
      premium:  { price: 18000, weeks: 8, blurb: "Custom app features, e-commerce, advanced SEO, 3mo support" }
    },
    slider: { id: "pages", label: "Additional pages beyond tier allowance", min: 0, max: 20, step: 1, unit: "pages", pricePerUnit: 150, weeksPer: 5 },
    addons: [
      { id: "ecommerce",    label: "E-commerce / online store module",         price: 3500, weeks: 2 },
      { id: "cms",          label: "Custom CMS build",                         price: 1200, weeks: 1 },
      { id: "integrations", label: "Third-party integrations (CRM, payments)", price: 2800, weeks: 1.5 },
      { id: "support",      label: "3-month post-launch support plan",         price: 1500, weeks: 0 }
    ]
  },
  {
    id: "security",
    name: "Security Assessment",
    tagline: "Vulnerability, penetration and compliance testing.",
    tiers: {
      basic:    { price: 4000,  weeks: 1, blurb: "Vulnerability scan, up to 10 endpoints, summary report" },
      standard: { price: 9500,  weeks: 2, blurb: "Penetration testing, up to 25 endpoints, remediation plan" },
      premium:  { price: 22000, weeks: 4, blurb: "Red-team engagement, up to 75 endpoints, compliance mapping" }
    },
    slider: { id: "endpoints", label: "Additional systems/endpoints beyond tier allowance", min: 0, max: 150, step: 5, unit: "endpoints", pricePerUnit: 45, weeksPer: 25 },
    addons: [
      { id: "compliance", label: "Compliance mapping (SOC 2 / HIPAA / FERPA)", price: 3200, weeks: 1 },
      { id: "retest",     label: "Post-remediation retest",                    price: 1800, weeks: 0.5 },
      { id: "socialeng",  label: "Social engineering / phishing simulation",   price: 6500, weeks: 1.5 },
      { id: "onsite",     label: "On-site assessment (vs. remote)",            price: 2000, weeks: 0 }
    ]
  },
  {
    id: "marketing",
    name: "Marketing Campaign",
    tagline: "Multi-channel campaigns with measurable funnels.",
    tiers: {
      basic:    { price: 2500,  weeks: 2, blurb: "Single channel, basic analytics" },
      standard: { price: 6000,  weeks: 4, blurb: "Multi-channel, A/B testing" },
      premium:  { price: 15000, weeks: 8, blurb: "Full-funnel, paid ads management, monthly reporting" }
    },
    slider: { id: "weeks", label: "Campaign duration", min: 2, max: 20, step: 1, unit: "weeks", pricePerUnit: 400, weeksPer: 1, isDurationSlider: true },
    addons: [
      { id: "social",     label: "Paid social channel",        price: 900,  weeks: 0.5 },
      { id: "email",      label: "Email / lifecycle marketing", price: 700,  weeks: 0.3 },
      { id: "paidsearch", label: "Paid search management",      price: 1400, weeks: 0.5 },
      { id: "influencer", label: "Influencer / partnerships",   price: 2200, weeks: 1 }
    ]
  },
  {
    id: "cloud",
    name: "Cloud Infrastructure",
    tagline: "Managed migrations, monitoring and DevOps.",
    tiers: {
      basic:    { price: 3000,  weeks: 1, blurb: "1 environment migration, basic monitoring" },
      standard: { price: 7500,  weeks: 3, blurb: "Multi-environment, automated backups, 24/5 monitoring" },
      premium:  { price: 16000, weeks: 6, blurb: "Full DevOps pipeline, 24/7 monitoring, disaster recovery" }
    },
    slider: { id: "envs", label: "Additional environments beyond tier allowance", min: 0, max: 15, step: 1, unit: "environments", pricePerUnit: 900, weeksPer: 3 },
    addons: [
      { id: "monitoring247", label: "24/7 monitoring & alerting",   price: 2200, weeks: 0.5 },
      { id: "dr",            label: "Disaster recovery plan",       price: 3800, weeks: 1 },
      { id: "devops",        label: "Full DevOps / CI-CD pipeline", price: 4500, weeks: 1.5 },
      { id: "training",      label: "Team ops training session",   price: 1000, weeks: 0 }
    ]
  },
  {
    id: "data",
    name: "Data Analytics / BI",
    tagline: "Dashboards and reporting your team will use.",
    tiers: {
      basic:    { price: 3200,  weeks: 2, blurb: "1 dashboard, static data source" },
      standard: { price: 7800,  weeks: 4, blurb: "Multi-source dashboard, scheduled refresh" },
      premium:  { price: 17500, weeks: 7, blurb: "Real-time dashboards, predictive analytics, training" }
    },
    slider: { id: "sources", label: "Additional data sources beyond tier allowance", min: 0, max: 20, step: 1, unit: "sources", pricePerUnit: 350, weeksPer: 4 },
    addons: [
      { id: "realtime",   label: "Real-time refresh",            price: 2800, weeks: 1 },
      { id: "predictive", label: "Predictive analytics module",  price: 5200, weeks: 1.5 },
      { id: "training",   label: "Staff training / onboarding",  price: 1200, weeks: 0 },
      { id: "branding",   label: "Custom branding & white-label", price: 900, weeks: 0 }
    ]
  }
];

const TIERS = ["basic", "standard", "premium"];

// ============================================================
// PRICING ENGINE CONSTANTS
// ============================================================
const RUSH_PRICE_MULT = 1.25;
const RUSH_WEEKS_MULT = 0.7;
const RANGE_SPREAD = 0.10;

// ============================================================
// HELPERS
// ============================================================
function getService(id) { return SERVICES.find(s => s.id === id); }
function currency(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
function round50(n) { return Math.round(n / 50) * 50; }
function titleCase(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ============================================================
// PRICING ENGINE
// ============================================================
function computeEstimate({ serviceId, tier, sliderValue, addonsChecked, rush }) {
  const svc = getService(serviceId);
  const tierData = svc.tiers[tier];
  const sliderCfg = svc.slider;

  let basePrice = tierData.price;
  let baseWeeks = tierData.weeks;

  let sliderExtraPrice = 0;
  let sliderExtraWeeks = 0;
  const lineItems = [{ label: `${titleCase(tier)} tier base`, price: basePrice }];

  if (sliderCfg.isDurationSlider) {
    const extraWeeks = Math.max(0, sliderValue - baseWeeks);
    sliderExtraPrice = extraWeeks * sliderCfg.pricePerUnit;
    sliderExtraWeeks = extraWeeks;
    if (extraWeeks > 0) lineItems.push({ label: `Extended duration (+${extraWeeks}wk)`, price: sliderExtraPrice });
  } else {
    sliderExtraPrice = sliderValue * sliderCfg.pricePerUnit;
    sliderExtraWeeks = sliderValue / sliderCfg.weeksPer;
    if (sliderValue > 0) lineItems.push({ label: `+${sliderValue} ${sliderCfg.unit}`, price: sliderExtraPrice });
  }

  let addonsTotalPrice = 0;
  let addonsTotalWeeks = 0;
  svc.addons.forEach(addon => {
    if (addonsChecked && addonsChecked[addon.id]) {
      addonsTotalPrice += addon.price;
      addonsTotalWeeks += addon.weeks;
      lineItems.push({ label: addon.label, price: addon.price });
    }
  });

  let totalPrice = basePrice + sliderExtraPrice + addonsTotalPrice;
  let totalWeeks = baseWeeks + sliderExtraWeeks + addonsTotalWeeks;

  if (rush) {
    const surcharge = totalPrice * (RUSH_PRICE_MULT - 1);
    lineItems.push({ label: "Rush delivery surcharge (+25%)", price: surcharge });
    totalPrice *= RUSH_PRICE_MULT;
    totalWeeks = Math.max(1, totalWeeks * RUSH_WEEKS_MULT);
  }

  const priceLow = Math.max(0, round50(totalPrice * (1 - RANGE_SPREAD)));
  const priceHigh = round50(totalPrice * (1 + RANGE_SPREAD));
  const weeksLow = Math.max(0.5, Math.round(totalWeeks * (1 - RANGE_SPREAD) * 2) / 2);
  const weeksHigh = Math.round(totalWeeks * (1 + RANGE_SPREAD) * 2) / 2;

  return { priceLow, priceHigh, weeksLow, weeksHigh, lineItems };
}

// ============================================================
// STATE
// ============================================================
const state = {
  compareServiceId: SERVICES[0].id,
  calcServiceId: SERVICES[0].id,
  calcTier: "standard",
  sliderValue: 0,
  addons: {},   // { serviceId: { addonId: true/false } }
  rush: false
};

// ============================================================
// URL PERSISTENCE
// ============================================================
function readStateFromURL() {
  const p = new URLSearchParams(window.location.search);
  if (p.get("svc") && getService(p.get("svc"))) {
    state.calcServiceId = p.get("svc");
    state.compareServiceId = p.get("svc");
  }
  if (p.get("tier") && TIERS.includes(p.get("tier"))) state.calcTier = p.get("tier");
  if (p.get("scope") !== null && !Number.isNaN(Number(p.get("scope")))) state.sliderValue = Number(p.get("scope"));
  if (p.get("rush") === "1") state.rush = true;
  const addonsParam = p.get("addons");
  if (addonsParam) {
    state.addons[state.calcServiceId] = {};
    addonsParam.split(",").filter(Boolean).forEach(id => { state.addons[state.calcServiceId][id] = true; });
  }
}

function writeStateToURL() {
  const p = new URLSearchParams();
  p.set("svc", state.calcServiceId);
  p.set("tier", state.calcTier);
  p.set("scope", state.sliderValue);
  if (state.rush) p.set("rush", "1");
  const checked = Object.entries(state.addons[state.calcServiceId] || {}).filter(([, v]) => v).map(([k]) => k);
  if (checked.length) p.set("addons", checked.join(","));
  window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
}

// ============================================================
// RENDER: SERVICE TABS + COMPARISON TABLE
// ============================================================
function renderServiceTabs() {
  const tabsContainer = document.getElementById("serviceTabs");
  tabsContainer.innerHTML = "";
  SERVICES.forEach(service => {
    const tabButton = document.createElement("button");
    tabButton.textContent = service.name;
    tabButton.className = "service-tab";
    if (service.id === state.compareServiceId) tabButton.classList.add("active");
    tabButton.addEventListener("click", () => {
      state.compareServiceId = service.id;
      renderServiceTabs();
      renderCompareTable();
    });
    tabsContainer.appendChild(tabButton);
  });
}

function renderCompareTable() {
  const service = getService(state.compareServiceId);

  const headRow = document.getElementById("compareTableHead");
  headRow.innerHTML = "";
  const nameCell = document.createElement("th");
  nameCell.innerHTML = `<strong>${service.name}</strong><br><small>${service.tagline}</small>`;
  headRow.appendChild(nameCell);
  TIERS.forEach(tierName => {
    const th = document.createElement("th");
    th.textContent = titleCase(tierName);
    headRow.appendChild(th);
  });

  const body = document.getElementById("compareTableBody");
  body.innerHTML = "";

  const priceRow = document.createElement("tr");
  priceRow.innerHTML = "<td><strong>Starting price</strong></td>" +
    TIERS.map(t => `<td>${currency(service.tiers[t].price)}</td>`).join("");
  body.appendChild(priceRow);

  const weeksRow = document.createElement("tr");
  weeksRow.innerHTML = "<td><strong>Typical timeline</strong></td>" +
    TIERS.map(t => `<td>${service.tiers[t].weeks} weeks</td>`).join("");
  body.appendChild(weeksRow);

  const blurbRow = document.createElement("tr");
  blurbRow.innerHTML = "<td><strong>What's included</strong></td>" +
    TIERS.map(t => `<td>${service.tiers[t].blurb}</td>`).join("");
  body.appendChild(blurbRow);

  body.classList.add("fade-swap");
}

// ============================================================
// RENDER: CALCULATOR
// ============================================================
function renderServiceSelect() {
  const select = document.getElementById("calcService");
  select.innerHTML = "";
  SERVICES.forEach(svc => {
    const opt = document.createElement("option");
    opt.value = svc.id;
    opt.textContent = svc.name;
    select.appendChild(opt);
  });
  select.value = state.calcServiceId;
  select.addEventListener("change", () => {
    state.calcServiceId = select.value;
    state.sliderValue = 0;
    syncCalcUI();
  });
}

function renderTierToggle() {
  const wrap = document.getElementById("calcTierToggle");
  wrap.innerHTML = "";
  TIERS.forEach(tier => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tier-btn";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", tier === state.calcTier ? "true" : "false");
    if (tier === state.calcTier) btn.classList.add("active");
    btn.textContent = titleCase(tier);
    btn.addEventListener("click", () => {
      state.calcTier = tier;
      syncCalcUI();
    });
    wrap.appendChild(btn);
  });
}

function renderSlider() {
  const svc = getService(state.calcServiceId);
  const cfg = svc.slider;
  const slider = document.getElementById("calcSlider");
  slider.min = cfg.min;
  slider.max = cfg.max;
  slider.step = cfg.step;

  if (cfg.isDurationSlider) {
    const tierWeeks = svc.tiers[state.calcTier].weeks;
    if (state.sliderValue < tierWeeks || state.sliderValue === 0) state.sliderValue = tierWeeks;
  }
  slider.value = Math.min(Math.max(state.sliderValue, cfg.min), cfg.max);
  state.sliderValue = Number(slider.value);

  document.getElementById("calcSliderLabel").textContent = cfg.label;
  document.getElementById("calcSliderMinLabel").textContent = cfg.min + (cfg.isDurationSlider ? "wk" : "");
  document.getElementById("calcSliderMaxLabel").textContent = cfg.max + (cfg.isDurationSlider ? "wk" : "");
  updateSliderValueLabel();

  slider.oninput = () => {
    state.sliderValue = Number(slider.value);
    updateSliderValueLabel();
    recalculate();
  };
}

function updateSliderValueLabel() {
  const svc = getService(state.calcServiceId);
  const cfg = svc.slider;
  document.getElementById("calcSliderValue").textContent =
    cfg.isDurationSlider ? `${state.sliderValue} weeks` : `+${state.sliderValue} ${cfg.unit}`;
}

function renderAddons() {
  const svc = getService(state.calcServiceId);
  if (!state.addons[svc.id]) state.addons[svc.id] = {};
  const wrap = document.getElementById("calcAddons");
  wrap.innerHTML = "";
  svc.addons.forEach(addon => {
    const checked = !!state.addons[svc.id][addon.id];
    const item = document.createElement("label");
    item.className = "addon-item" + (checked ? " checked" : "");
    item.innerHTML = `
      <input type="checkbox" ${checked ? "checked" : ""}>
      <span class="addon-copy">
        <span class="addon-label">${addon.label}</span>
        <span class="addon-meta">+${currency(addon.price)}${addon.weeks > 0 ? ` · +${addon.weeks}wk` : ""}</span>
      </span>`;
    const input = item.querySelector("input");
    input.addEventListener("change", () => {
      state.addons[svc.id][addon.id] = input.checked;
      item.classList.toggle("checked", input.checked);
      recalculate();
    });
    wrap.appendChild(item);
  });
}

function syncCalcUI() {
  renderTierToggle();
  renderSlider();
  renderAddons();
  document.getElementById("calcService").value = state.calcServiceId;
  recalculate();
}

// ============================================================
// RECALCULATE + ANIMATE RESULT
// ============================================================
function recalculate() {
  const svc = getService(state.calcServiceId);
  const addonsChecked = state.addons[svc.id] || {};
  const result = computeEstimate({
    serviceId: svc.id,
    tier: state.calcTier,
    sliderValue: state.sliderValue,
    addonsChecked,
    rush: state.rush
  });

  document.getElementById("priceLow").textContent = currency(result.priceLow);
  document.getElementById("priceHigh").textContent = currency(result.priceHigh);
  document.getElementById("timelineValue").textContent = `${result.weeksLow}–${result.weeksHigh} weeks`;
  document.getElementById("resultTier").textContent = titleCase(state.calcTier);

  const list = document.getElementById("breakdownList");
  list.innerHTML = "";
  result.lineItems.forEach(li => {
    const row = document.createElement("li");
    row.innerHTML = `<span>${li.label}</span><span>+${currency(li.price)}</span>`;
    list.appendChild(row);
  });

  document.getElementById("quoteSummary").textContent =
    `${svc.name} · ${titleCase(state.calcTier)} tier · ${currency(result.priceLow)}–${currency(result.priceHigh)}`;

  const sweep = document.getElementById("scanSweep");
  sweep.classList.remove("active");
  void sweep.offsetWidth; // restart the animation
  sweep.classList.add("active");

  writeStateToURL();
}

// ============================================================
// RUSH TOGGLE, RESET, COPY LINK
// ============================================================
function setupMisc() {
  const rushBox = document.getElementById("calcRush");
  rushBox.checked = state.rush;
  rushBox.addEventListener("change", (e) => {
    state.rush = e.target.checked;
    recalculate();
  });

  document.getElementById("resetCalc").addEventListener("click", () => {
    state.calcTier = "standard";
    state.sliderValue = 0;
    state.rush = false;
    state.addons[state.calcServiceId] = {};
    rushBox.checked = false;
    syncCalcUI();
  });

  document.getElementById("copyLinkBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(window.location.href); } catch (err) { /* ignore */ }
    const toast = document.getElementById("copyToast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  });
}

// ============================================================
// QUOTE FORM -> MAILTO
// ============================================================
function setupQuoteForm() {
  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const svc = getService(state.calcServiceId);
    const addonsChecked = state.addons[svc.id] || {};
    const result = computeEstimate({
      serviceId: svc.id, tier: state.calcTier, sliderValue: state.sliderValue, addonsChecked, rush: state.rush
    });

    const name = document.getElementById("qName").value || "(not provided)";
    const email = document.getElementById("qEmail").value || "(not provided)";
    const org = document.getElementById("qOrg").value || "(not provided)";
    const message = document.getElementById("qMessage").value || "(none)";

    const addonLines = svc.addons.filter(a => addonsChecked[a.id]).map(a => `  - ${a.label}`).join("\n") || "  - none";

    const subject = `Quote request: ${svc.name} (${state.calcTier})`;
    const body =
`Hi SafeX team,

I'd like a quote based on this self-serve estimate:

Service: ${svc.name}
Tier: ${state.calcTier}
Scope adjustment: +${state.sliderValue} ${svc.slider.unit}
Add-ons:
${addonLines}
Rush delivery: ${state.rush ? "yes" : "no"}

Estimated range: ${currency(result.priceLow)}–${currency(result.priceHigh)}
Estimated timeline: ${result.weeksLow}–${result.weeksHigh} weeks

Requested by: ${name} (${email})
Organization: ${org}
Notes: ${message}

Link to this exact configuration:
${window.location.href}
`;
    window.location.href = `mailto:sales@safex.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  readStateFromURL();
  renderServiceTabs();
  renderCompareTable();
  renderServiceSelect();
  syncCalcUI();
  setupMisc();
  setupQuoteForm();
});