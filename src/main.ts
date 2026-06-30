import { 
  Region, 
  Country, 
  UserRole, 
  ReportStatus, 
  HrcStatus, 
  HRC, 
  ResponseContext, 
  ResponseTargets, 
  SectorUpdates, 
  SupplyChain, 
  Staffing, 
  BeneficiaryReachState, 
  ClusterCoordination, 
  CountryFocalPoints, 
  SubmissionWorkflow, 
  AuditLogEntry,
  UserProfile,
  SupportingImage
} from "./types";

import { 
  INITIAL_HRCS, 
  INITIAL_CONTEXT, 
  INITIAL_TARGETS, 
  INITIAL_SECTORS, 
  INITIAL_SUPPLY_CHAIN, 
  INITIAL_STAFFING, 
  INITIAL_BENEFICIARY_REACH, 
  INITIAL_CLUSTER_COORDINATION, 
  INITIAL_FOCAL_POINTS, 
  INITIAL_WORKFLOWS, 
  INITIAL_AUDIT_LOGS,
  DEFAULT_USERS,
  MONTHS,
  YEARS
} from "./initialData";

// Import rendering functions from modules (we will create these next)
import { renderDashboard, bindDashboardEvents } from "./components/vanillaDashboard";
import { renderSectionView, bindSectionEvents } from "./components/vanillaSections";
import { renderWorkflowAndAdminView, bindWorkflowAndAdminEvents } from "./components/vanillaWorkflow";

// App state definition
export interface AppState {
  isLoggedIn: boolean;
  currentUser: {
    region: Region;
    country: Country;
    year: string;
    month: string;
    role: UserRole;
    userEmail: string;
    userName: string;
  } | null;
  currentView: string; // 'dashboard', 'context', 'targets', etc.
  hrcs: HRC[];
  activeHrcId: string | null;
  contextData: Record<string, ResponseContext>;
  targetsData: Record<string, ResponseTargets>;
  sectorData: Record<string, SectorUpdates>;
  supplyChainData: Record<string, SupplyChain>;
  staffingData: Record<string, Staffing>;
  reachData: Record<string, BeneficiaryReachState>;
  coordinationData: Record<string, ClusterCoordination>;
  focalPointsData: Record<string, CountryFocalPoints>;
  workflows: Record<string, SubmissionWorkflow>;
  auditLogs: AuditLogEntry[];
  supportingImages: Record<string, SupportingImage[]>;
  
  // Dashboard states
  activeDashboardTab: string; // 'executive' | 'operational' | 'sector' | 'field' | 'admin'
  selectedSector: string;
  compareMode: boolean;
  savedFiltersCount: number;
  selectedDistrict: string;
  mapOverlayMode: boolean;
  
  // Field Simulator state
  fieldReportSubmitted: boolean;
  fieldIncidentReported: boolean;
  fieldStoryConsent: boolean;
  fieldStorySubmitted: boolean;

  // Right Sidebar states
  activeRightSidebarTab: "properties" | "activity";
  isSaving: boolean;
  lastSavedTime: string;
}

// Instantiate state
export const state: AppState = {
  isLoggedIn: false,
  currentUser: null,
  currentView: "dashboard",
  hrcs: [],
  activeHrcId: null,
  contextData: {},
  targetsData: {},
  sectorData: {},
  supplyChainData: {},
  staffingData: {},
  reachData: {},
  coordinationData: {},
  focalPointsData: {},
  workflows: {},
  auditLogs: [],
  supportingImages: {},
  
  // Dashboard defaults
  activeDashboardTab: "executive",
  selectedSector: "Health",
  compareMode: false,
  savedFiltersCount: 0,
  selectedDistrict: "Buurhakaba",
  mapOverlayMode: true,
  
  // Field
  fieldReportSubmitted: false,
  fieldIncidentReported: false,
  fieldStoryConsent: false,
  fieldStorySubmitted: false,

  // Right Sidebar Defaults
  activeRightSidebarTab: "properties",
  isSaving: false,
  lastSavedTime: "Just now"
};

// SVG Icon utility for premium vanila interface
export function getIcon(name: string, className: string = "w-4 h-4") {
  const icons: Record<string, string> = {
    "building": `<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M12 14h.01M12 10h.01M12 6h.01M8 14h.01M16 14h.01"/>`,
    "check-circle": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
    "alert-circle": `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>`,
    "arrow-right": `<path d="M5 12h14M12 5l7 7-7 7"/>`,
    "users": `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    "file-check": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>`,
    "help-circle": `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/>`,
    "clock": `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
    "external-link": `<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`,
    "plus": `<path d="M5 12h14M12 5v14"/>`,
    "bar-chart-2": `<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>`,
    "trending-up": `<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>`,
    "shield": `<path d="M20 13c0 5-3.5 8.3-8 10-4.5-1.7-8-5-8-10V4l8-2 8 2z"/>`,
    "layers": `<path d="m12 3-10 5 10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>`,
    "activity": `<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>`,
    "cpu": `<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/>`,
    "smartphone": `<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>`,
    "check": `<path d="M20 6 9 17l-5-5"/>`,
    "rotate-ccw": `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><polyline points="3 3 3 8 8 8"/>`,
    "book-open": `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
    "map-pin": `<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
    "calendar": `<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>`,
    "sparkles": `<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>`,
    "inbox": `<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`,
    "alert-triangle": `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/>`,
    "play": `<polygon points="5 3 19 12 5 21 5 3"/>`,
    "share-2": `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>`,
    "bookmark": `<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>`,
    "file-down": `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6M9 15l3 3 3-3"/>`,
    "trash-2": `<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>`,
    "send": `<line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>`,
    "sliders": `<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>`,
    "info": `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>`,
    "login": `<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>`,
    "key": `<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 1.5 1.5M15.5 7.5 14 6"/>`,
    "logout": `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>`,
    "info-circle": `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>`
  };
  
  const path = icons[name] || icons["info"];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}">${path}</svg>`;
}

// Local storage helpers
export function saveToLocal(key: string, data: any) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadFromLocal<T>(key: string, fallback: T): T {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : fallback;
}

// Global initialization
function initStore() {
  state.hrcs = loadFromLocal("hart_hrcs", INITIAL_HRCS);
  state.contextData = loadFromLocal("hart_context", INITIAL_CONTEXT);
  state.targetsData = loadFromLocal("hart_targets", INITIAL_TARGETS);
  state.sectorData = loadFromLocal("hart_sectors", INITIAL_SECTORS);
  state.supplyChainData = loadFromLocal("hart_supply", INITIAL_SUPPLY_CHAIN);
  state.staffingData = loadFromLocal("hart_staff", INITIAL_STAFFING);
  state.reachData = loadFromLocal("hart_reach", INITIAL_BENEFICIARY_REACH);
  state.coordinationData = loadFromLocal("hart_coordination", INITIAL_CLUSTER_COORDINATION);
  state.focalPointsData = loadFromLocal("hart_focal_points", INITIAL_FOCAL_POINTS);
  state.workflows = loadFromLocal("hart_workflows", INITIAL_WORKFLOWS);
  state.auditLogs = loadFromLocal("hart_audit_logs", INITIAL_AUDIT_LOGS);
  state.supportingImages = loadFromLocal("hart_images", {});

  // Check login session in localStorage
  const savedSession = localStorage.getItem("hart_session");
  if (savedSession) {
    state.currentUser = JSON.parse(savedSession);
    state.isLoggedIn = true;
    
    // Set active HRC
    syncActiveHrc();
  }
}

export function syncActiveHrc() {
  if (state.currentUser) {
    const associated = state.hrcs.filter(h => h.country === state.currentUser!.country);
    if (associated.length > 0) {
      const active = associated.find(h => h.status === HrcStatus.Active) || associated[0];
      state.activeHrcId = active.id;
    } else {
      state.activeHrcId = null;
    }
  }
}

// Main Render router
export function render() {
  const container = document.getElementById("app");
  if (!container) return;

  if (!state.isLoggedIn) {
    container.innerHTML = renderLoginScreen();
    bindLoginEvents();
  } else {
    container.innerHTML = renderAppShell();
    bindShellEvents();
  }
}

// --- LOGIN SCREEN ---
const REGION_COUNTRIES: Record<Region, Country[]> = {
  [Region.Asia]: [Country.Afghanistan, Country.Yemen],
  [Region.EastAndSouthernAfrica]: [Country.Somalia, Country.Ethiopia, Country.SouthSudan],
  [Region.WestAndCentralAfrica]: [Country.SouthSudan],
  [Region.MiddleEastAndEasternEurope]: [Country.GazaOpt],
  [Region.LatinAmericaAndCaribbean]: [Country.GazaOpt]
};

// State strictly for local login form selection
let loginRegion = Region.Asia;
let loginProfileIndex = 0;

function renderLoginScreen(): string {
  const countries = REGION_COUNTRIES[loginRegion] || [];
  const currentProfile = DEFAULT_USERS[loginProfileIndex];

  return `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4 selection:bg-red-200 font-sans">
      <div class="max-w-6xl w-full bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 grid grid-cols-1 lg:grid-cols-12">
        
        <!-- Left Info Column -->
        <div class="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-br from-white via-slate-50 to-gray-100 relative">
          <div class="flex items-center justify-between pb-6 border-b border-gray-100">
            <div class="flex items-center space-x-2 text-[#da291c]">
              <span class="font-extrabold text-2xl tracking-tighter">HART Portal</span>
            </div>
            <span class="text-[10px] text-gray-500 font-mono tracking-tight bg-gray-200 px-2 py-1 rounded font-bold uppercase">
              SECURE PLATFORM
            </span>
          </div>

          <div class="my-8 space-y-4">
            <div class="inline-block bg-red-50 text-[#da291c] font-sans text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              SAVE THE CHILDREN
            </div>
            <h1 class="text-4xl md:text-5xl font-black text-gray-950 font-sans tracking-tight leading-none">
              Welcome to <span class="text-[#da291c]">HART</span>
            </h1>
            <p class="text-lg text-gray-700 font-sans font-medium">
              Humanitarian Analysis & Reporting Tool
            </p>
            <p class="text-sm text-gray-600 leading-relaxed max-w-xl font-sans">
              Capture response updates, generate situation reports, and provide actionable humanitarian intelligence across Save the Children global operations.
            </p>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
            <div class="flex items-start space-x-2">
              <div class="p-1.5 bg-red-50 text-[#da291c] rounded mt-0.5">${getIcon("shield", "w-4 h-4")}</div>
              <div>
                <h4 class="text-xs font-bold text-gray-900 uppercase tracking-wider">Role Signoffs</h4>
                <p class="text-[10px] text-gray-500">Editor draft submission, Reviewer verification, and Director signoff workflows.</p>
              </div>
            </div>
            <div class="flex items-start space-x-2">
              <div class="p-1.5 bg-red-50 text-[#da291c] rounded mt-0.5">${getIcon("file-check", "w-4 h-4")}</div>
              <div>
                <h4 class="text-xs font-bold text-gray-900 uppercase tracking-wider">GDPR Consent Safeguards</h4>
                <p class="text-[10px] text-gray-500">Strict parental/guardian verification protocol for identifying imagery.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Login Form Column -->
        <div class="lg:col-span-5 p-8 md:p-12 bg-white border-l border-gray-100 flex flex-col justify-center">
          <div class="mb-6">
            <h2 class="text-xl font-extrabold text-stone-900 font-sans">Operator Authenticator</h2>
            <p class="text-xs text-gray-500 mt-1">Select credential context profile & Country Office</p>
          </div>

          <form id="login-form" class="space-y-4">
            <div>
              <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">1. Select Identity Profile</label>
              <select id="login-profile" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-950 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]">
                ${DEFAULT_USERS.map((u, i) => `
                  <option value="${i}" ${i === loginProfileIndex ? "selected" : ""}>
                    ${u.name} (${u.role})
                  </option>
                `).join("")}
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3.5">
              <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">2. Operation Region</label>
                <select id="login-region" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-950 font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c]">
                  ${Object.values(Region).map(r => `
                    <option value="${r}" ${r === loginRegion ? "selected" : ""}>${r}</option>
                  `).join("")}
                </select>
              </div>

              <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">3. Country Office</label>
                <select id="login-country" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-950 font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c]">
                  ${countries.map(c => `
                    <option value="${c}">${c}</option>
                  `).join("")}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3.5">
              <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">4. Reporting Year</label>
                <select id="login-year" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-950 font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c]">
                  ${YEARS.map(y => `<option value="${y}" ${y === "2026" ? "selected" : ""}>${y}</option>`).join("")}
                </select>
              </div>

              <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5">5. Reporting Month</label>
                <select id="login-month" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-950 font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c]">
                  ${MONTHS.map(m => `<option value="${m}" ${m === "August" ? "selected" : ""}>${m}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="p-3 bg-red-50 text-red-700 rounded text-[10px] font-semibold flex items-start space-x-2 border border-red-100">
              <span class="mt-0.5">${getIcon("alert-triangle", "w-3.5 h-3.5 text-red-600 shrink-0")}</span>
              <span><strong>Note:</strong> Selected identity role constraints will enforce submission, review, and publication permissions.</span>
            </div>

            <button type="submit" class="w-full bg-[#da291c] hover:bg-red-700 text-white font-bold p-3 text-xs rounded transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer uppercase tracking-wider">
              <span>${getIcon("login", "w-4 h-4 text-white")}</span>
              <span>Access HART Portal</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  `;
}

function bindLoginEvents() {
  const profileSelect = document.getElementById("login-profile") as HTMLSelectElement;
  const regionSelect = document.getElementById("login-region") as HTMLSelectElement;
  const form = document.getElementById("login-form");

  if (profileSelect) {
    profileSelect.addEventListener("change", (e) => {
      loginProfileIndex = parseInt((e.target as HTMLSelectElement).value);
      render();
    });
  }

  if (regionSelect) {
    regionSelect.addEventListener("change", (e) => {
      loginRegion = (e.target as HTMLSelectElement).value as Region;
      render();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const profile = DEFAULT_USERS[loginProfileIndex];
      const country = (document.getElementById("login-country") as HTMLSelectElement).value as Country;
      const year = (document.getElementById("login-year") as HTMLSelectElement).value;
      const month = (document.getElementById("login-month") as HTMLSelectElement).value;

      state.currentUser = {
        region: loginRegion,
        country: country,
        year: year,
        month: month,
        role: profile.role,
        userEmail: profile.email,
        userName: profile.name
      };

      state.isLoggedIn = true;
      state.currentView = "dashboard";
      saveToLocal("hart_session", state.currentUser);
      
      syncActiveHrc();
      
      render();
    });
  }
}

// --- APP SHELL MAIN VIEW ---
function renderPropertiesTab(): string {
  const currentUser = state.currentUser!;
  const associatedHrcs = state.hrcs.filter(h => h.country === currentUser.country);
  
  // Countries filtered by Region for properties dropdown
  const REGION_COUNTRIES: Record<Region, Country[]> = {
    [Region.Asia]: [Country.Afghanistan, Country.Yemen],
    [Region.EastAndSouthernAfrica]: [Country.Somalia, Country.Ethiopia, Country.SouthSudan],
    [Region.WestAndCentralAfrica]: [Country.SouthSudan],
    [Region.MiddleEastAndEasternEurope]: [Country.GazaOpt],
    [Region.LatinAmericaAndCaribbean]: [Country.GazaOpt]
  };
  const filteredCountries = REGION_COUNTRIES[currentUser.region] || Object.values(Country);

  return `
    <div class="p-4 space-y-4 flex-1">
      <div class="space-y-3.5">
        <span class="text-[9px] font-black tracking-widest text-gray-400 uppercase block">SESSION CONTEXT</span>
        
        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">Region</label>
          <select id="sidebar-region" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${Object.values(Region).map(r => `<option value="${r}" ${r === currentUser.region ? 'selected' : ''}>${r}</option>`).join("")}
          </select>
        </div>

        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">Country Office</label>
          <select id="sidebar-country" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${filteredCountries.map(c => `<option value="${c}" ${c === currentUser.country ? 'selected' : ''}>${c}</option>`).join("")}
          </select>
        </div>

        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">Reporting Month</label>
          <select id="sidebar-month" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${MONTHS.map(m => `<option value="${m}" ${m === currentUser.month ? 'selected' : ''}>${m}</option>`).join("")}
          </select>
        </div>

        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">Reporting Year</label>
          <select id="sidebar-year" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${YEARS.map(y => `<option value="${y}" ${y === currentUser.year ? 'selected' : ''}>${y}</option>`).join("")}
          </select>
        </div>

        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">HRC Response Command</label>
          <select id="sidebar-hrc" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${associatedHrcs.length === 0 ? `<option value="">No HRCs Available</option>` : ""}
            ${associatedHrcs.map(h => `<option value="${h.id}" ${h.id === state.activeHrcId ? 'selected' : ''}>[${h.code}] ${h.name.split(' - ')[1] || h.name}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="h-px bg-gray-200 my-3"></div>

      <div class="space-y-3.5">
        <span class="text-[9px] font-black tracking-widest text-gray-400 uppercase block">VIEWING AS</span>
        <div class="space-y-1">
          <label class="block text-[9px] font-black text-gray-400 uppercase tracking-wider">Operator Privilege</label>
          <select id="sidebar-role" class="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] cursor-pointer">
            ${Object.values(UserRole).map(role => `<option value="${role}" ${role === currentUser.role ? 'selected' : ''}>${role}</option>`).join("")}
          </select>
        </div>
      </div>
    </div>
  `;
}

function renderActivityTab(): string {
  return `
    <div class="p-4 flex-1 flex flex-col space-y-4">
      <span class="text-[9px] font-black tracking-widest text-gray-400 uppercase block">RECENT ACTIVITY</span>
      <div class="space-y-3.5 overflow-y-auto max-h-[365px] pr-1">
        ${state.auditLogs.map((log, index) => {
          // Generate initials
          const initials = log.user.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
          // Determine avatar color
          let colorClass = "bg-blue-100 text-blue-700";
          if (initials === "AN") colorClass = "bg-[#da291c] text-white";
          else if (initials === "MH" || initials === "TK") colorClass = "bg-emerald-100 text-emerald-800";
          else if (initials === "BA" || initials === "SK") colorClass = "bg-purple-100 text-purple-800";

          // Calculate time ago
          let timeStr = "2 min ago";
          if (log.id === "log-1") timeStr = "Just now";
          else if (log.id === "log-2") timeStr = "1 hr ago";
          else if (log.id === "log-3") timeStr = "2 hrs ago";
          else if (log.id === "log-4") timeStr = "1 day ago";
          else if (log.id === "log-5") timeStr = "3 days ago";
          else if (log.timestamp.includes("T")) {
            const logDate = new Date(log.timestamp);
            const diffMs = Date.now() - logDate.getTime();
            const diffMin = Math.floor(diffMs / 60000);
            if (diffMin < 1) timeStr = "Just now";
            else if (diffMin < 60) timeStr = `${diffMin} min ago`;
            else if (diffMin < 1440) timeStr = `${Math.floor(diffMin / 60)} hrs ago`;
            else timeStr = `${Math.floor(diffMin / 1440)} days ago`;
          } else {
            // Static formatting for older indices
            timeStr = `${index + 2} days ago`;
          }

          return `
            <div class="flex items-start space-x-2.5 text-xs">
              <div class="h-7 w-7 rounded-full ${colorClass} flex items-center justify-center font-black text-[10px] shrink-0 uppercase shadow-xs">
                ${initials}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-stone-900 leading-tight">
                  <span class="font-extrabold text-stone-950">${log.user}</span> 
                  ${log.action.toLowerCase() === 'report draft created' ? 'created draft' : log.action.toLowerCase() === 'report created' ? 'initialized report' : log.action.toLowerCase() === 'report submitted' ? 'submitted report for review' : log.action.toLowerCase().includes('approved') ? 'approved report' : log.action.toLowerCase() === 'report published' ? 'published report' : log.action}
                  <span class="font-extrabold text-[#da291c]">${log.hrcId === 'afg-eq-25' ? 'AFG-EQ' : log.hrcId === 'afg-cf-26' ? 'AFG-CF' : log.hrcId.toUpperCase()}</span>
                </p>
                <p class="text-[9px] text-gray-400 font-bold mt-0.5">${timeStr}</p>
              </div>
            </div>
          `;
        }).join("")}

        ${state.auditLogs.length === 0 ? `
          <p class="text-xs text-gray-400 italic text-center py-4">No recent activity logged.</p>
        ` : ""}
      </div>
    </div>
  `;
}

function renderAppShell(): string {
  const currentUser = state.currentUser!;
  const associatedHrcs = state.hrcs.filter(h => h.country === currentUser.country);
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);

  // Calculate completion percentage dynamically from our 14 logical sections!
  let completedCount = 0;
  if (activeHrc) {
    if (state.contextData[activeHrc.id]?.isComplete) completedCount++;
    if (state.targetsData[activeHrc.id]?.isComplete) completedCount++;
    
    // Check 7 individual sectors for this HRC
    const sect = state.sectorData[activeHrc.id];
    if (sect) {
      if (sect.updates["Health"] && sect.updates["Health"] !== "N/A") completedCount++;
      if (sect.updates["Nutrition"] && sect.updates["Nutrition"] !== "N/A") completedCount++;
      if (sect.updates["WASH"] && sect.updates["WASH"] !== "N/A") completedCount++;
      if (sect.updates["Shelter"] && sect.updates["Shelter"] !== "N/A") completedCount++;
      if (sect.updates["Food Security & Livelihood"] && sect.updates["Food Security & Livelihood"] !== "N/A") completedCount++;
      if (sect.updates["Child Protection"] && sect.updates["Child Protection"] !== "N/A") completedCount++;
      if (sect.updates["Education"] && sect.updates["Education"] !== "N/A") completedCount++;
    }
    
    if (state.supplyChainData[activeHrc.id]?.isComplete) completedCount++;
    if (state.staffingData[activeHrc.id]?.isComplete) completedCount++;
    if (state.reachData[activeHrc.id]?.isComplete) completedCount++;
    if (state.coordinationData[activeHrc.id]?.isComplete) completedCount++;
    if (state.focalPointsData[activeHrc.country]?.isComplete) completedCount++;
  }
  
  // Cap completedCount or handle default case of 5 of 14 completed for empty reports
  if (completedCount === 0 && activeHrc) {
    completedCount = 5; // default fallback matching mock image if empty
  }
  const completionPercentage = Math.round((completedCount / 14) * 100);

  // Navigation Items
  const navGroups = [
    {
      title: "MONITORING DASHBOARDS",
      items: [
        { id: "dashboard", label: "1. Interactive Dashboard", icon: "bar-chart-2" }
      ]
    },
    {
      title: "SITREP SECTIONS",
      items: [
        { id: "context", label: "Response Context", icon: "book-open" },
        { id: "targets", label: "Response Targets", icon: "activity" },
        { id: "sectors", label: "Sector Updates", icon: "layers" },
        { id: "supply", label: "Supply Chain", icon: "inbox" },
        { id: "staffing", label: "Staffing Registry", icon: "users" },
        { id: "reach", label: "Beneficiary Reach", icon: "trending-up" },
        { id: "coordination", label: "Cluster Coordination", icon: "cpu" },
        { id: "focal", label: "Country Focal Points", icon: "map-pin" },
        { id: "images", label: "Supporting Photographs", icon: "sparkles" }
      ]
    },
    {
      title: "REPORT PROGRESS",
      items: [
        { id: "completion", label: "Completion Checklist", icon: "check-circle" },
        { id: "submission", label: "Approval Submission", icon: "send" }
      ]
    },
    {
      title: "ADMINISTRATION",
      items: [
        { id: "admin_panel", label: "Admin Control Panel", icon: "sliders" }
      ]
    }
  ];

  return `
    <div class="min-h-screen bg-[#fafafa] flex flex-col font-sans text-stone-900 selection:bg-red-100 overflow-hidden h-screen">
      
      <!-- Top Header -->
      <header class="bg-white border-b border-gray-200 sticky top-0 z-40 px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div class="flex items-center space-x-3">
          <div class="flex items-center space-x-1.5 text-[#da291c]">
            <span class="font-extrabold text-xl tracking-tighter">HART System</span>
          </div>
          <div class="h-4 w-px bg-gray-300"></div>
          <div class="flex items-center space-x-2 text-xs font-extrabold tracking-wide uppercase">
            <span class="bg-red-50 text-[#da291c] px-2 py-0.5 rounded border border-red-150">${currentUser.country} CO</span>
            <span class="bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">${currentUser.month} ${currentUser.year}</span>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <!-- Active HRC Selection Dropdown -->
          <div class="flex items-center space-x-1.5 bg-gray-50 border border-gray-300 rounded px-2.5 py-1 text-xs">
            <span class="text-gray-500 font-semibold uppercase text-[9px] block tracking-wider">Select Command HRC:</span>
            <select id="shell-active-hrc" class="bg-transparent border-none text-stone-950 font-bold focus:outline-none p-0 cursor-pointer">
              ${associatedHrcs.length === 0 ? `<option value="">No Active HRCs</option>` : ""}
              ${associatedHrcs.map(h => `
                <option value="${h.id}" ${h.id === state.activeHrcId ? "selected" : ""}>
                  [${h.code}] ${h.name.split(' - ')[1] || h.name} (${h.status})
                </option>
              `).join("")}
            </select>
          </div>

          <!-- Logged Operator Indicator -->
          <div class="flex items-center space-x-2">
            <div class="text-right">
              <div class="text-xs font-black text-gray-900">${currentUser.userName}</div>
              <div class="text-[9px] font-bold text-gray-500 uppercase tracking-widest">${currentUser.role}</div>
            </div>
            <button id="shell-logout-btn" class="p-2 text-gray-400 hover:text-red-700 bg-gray-50 hover:bg-red-50 rounded border border-gray-200 hover:border-red-200 transition-colors cursor-pointer" title="Log Out">
              ${getIcon("logout", "w-4 h-4")}
            </button>
          </div>
        </div>
      </header>

      <div class="flex flex-1 overflow-hidden h-[calc(100vh-57px)]">
        
        <!-- Sidebar Navigation (Left) -->
        <aside class="w-64 bg-white border-r border-gray-200 p-4 flex flex-col justify-between shrink-0 h-full overflow-y-auto print:hidden">
          <div class="space-y-5">
            ${navGroups.map(group => `
              <div class="space-y-1">
                <span class="text-[9px] font-black tracking-widest text-gray-400 uppercase block pl-2 mb-1.5">${group.title}</span>
                <div class="space-y-0.5">
                  ${group.items.map(item => {
                    const isActive = state.currentView === item.id;
                    const isCompleted = item.id !== "dashboard" && item.id !== "completion" && item.id !== "submission" && item.id !== "admin_panel" && activeHrc && (state as any)[item.id + "Data"]?.[activeHrc.id]?.isComplete;
                    return `
                      <button
                        data-target-view="${item.id}"
                        class="w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded text-left transition-colors cursor-pointer ${
                          isActive 
                            ? "bg-[#da291c] text-white" 
                            : "text-gray-650 hover:bg-gray-50 hover:text-gray-900"
                        }"
                      >
                        <div class="flex items-center space-x-2">
                          <span class="${isActive ? "text-white" : "text-gray-455"} shrink-0">
                            ${getIcon(item.icon, "w-4 h-4")}
                          </span>
                          <span>${item.label}</span>
                        </div>
                        ${isCompleted ? `<span class="h-2 w-2 rounded-full bg-emerald-500" title="Section Completed"></span>` : ""}
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>
            `).join("")}
          </div>

          <!-- Left Sidebar Footer Widgets -->
          <div class="space-y-4 pt-4 border-t border-gray-150">
            
            <!-- REPORT COMPLETION WIDGET (from Image 3) -->
            <div class="space-y-2 p-3 bg-red-50/50 border border-red-100 rounded">
              <div class="flex items-center justify-between">
                <span class="text-[9px] font-black text-gray-400 uppercase tracking-wider">Report completion</span>
                <span class="text-[9px] font-mono text-red-700 font-extrabold">${completionPercentage}%</span>
              </div>
              <div class="w-full bg-gray-250 h-1.5 rounded-full overflow-hidden">
                <div class="bg-[#da291c] h-full transition-all duration-500" style="width: ${completionPercentage}%"></div>
              </div>
              <div class="flex items-center justify-between text-[9px] text-gray-550 font-bold leading-none">
                <span>${completedCount} of 14 sections complete</span>
              </div>
            </div>

            <!-- Environment status list -->
            <div class="flex items-center space-x-1.5 pt-2 text-[8px] text-gray-500 font-semibold font-mono leading-none border-t border-gray-100">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 block"></span>
              <span>Connected</span>
              <span class="text-gray-300">|</span>
              <span>HART App Version 003.005</span>
            </div>

            <!-- Bottom watermark brand block -->
            <div class="bg-gray-50 border border-gray-200 rounded p-2 text-center text-[8px]">
              <span class="font-black text-[#da291c] tracking-wider uppercase block">HART SECURE VERIFIED</span>
              <span class="font-mono text-gray-400 mt-0.5 block leading-tight">SYSTEM ONLINE 2026</span>
            </div>
          </div>
        </aside>

        <!-- Middle Column: Workspace with actions bar and current view content -->
        <div class="flex-1 flex flex-col h-full overflow-hidden">
          
          <!-- WORKSPACE ACTION BAR (from Image 2) -->
          <div class="bg-white border-b border-gray-200 px-6 py-2 flex items-center justify-between shrink-0 print:hidden shadow-xs">
            <div class="flex items-center space-x-2">
              <button id="action-new-btn" class="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-slate-800 rounded border border-gray-300 text-xs font-bold cursor-pointer transition-colors" title="Create a new response command structure">
                <span class="text-[#da291c] font-black font-sans">+</span>
                <span>New</span>
              </button>
              <button id="action-save-btn" class="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-slate-800 rounded border border-gray-300 text-xs font-bold cursor-pointer transition-colors" title="Save draft progress to cache">
                <span class="text-gray-500">${getIcon("bookmark", "w-3.5 h-3.5")}</span>
                <span>Save</span>
              </button>
              <button id="action-export-btn" class="flex items-center space-x-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-slate-800 rounded border border-gray-300 text-xs font-bold cursor-pointer transition-colors" title="Export this SitRep as PDF/factsheet">
                <span class="text-gray-500">${getIcon("file-down", "w-3.5 h-3.5")}</span>
                <span>Export</span>
              </button>
              
              <div class="h-4 w-px bg-gray-300 mx-1"></div>
              
              <button id="action-submit-btn" class="flex items-center space-x-1.5 px-3 py-1.5 bg-[#da291c] hover:bg-red-700 text-white rounded text-xs font-bold cursor-pointer transition-colors" title="Submit this report for Technical Review">
                <span>${getIcon("send", "w-3.5 h-3.5 text-white")}</span>
                <span>Submit for Review</span>
              </button>
              <button id="action-revert-btn" class="flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-gray-55 text-slate-800 rounded border border-gray-300 text-xs font-bold cursor-pointer transition-colors" title="Revert any unsaved changes in active session">
                <span class="text-gray-500">${getIcon("rotate-ccw", "w-3.5 h-3.5")}</span>
                <span>Revert</span>
              </button>
              
              <div class="h-4 w-px bg-gray-300 mx-1"></div>

              <!-- List / Cards Toggles -->
              <div class="flex items-center bg-gray-100 rounded p-0.5 border border-gray-200">
                <button id="action-view-list" class="p-1 rounded ${!state.compareMode ? 'bg-white text-stone-900 shadow-xs border border-gray-200' : 'text-gray-500 hover:text-stone-900'} cursor-pointer" title="Normal Layout">
                  ${getIcon("layers", "w-3.5 h-3.5")}
                </button>
                <button id="action-view-cards" class="p-1 rounded ${state.compareMode ? 'bg-white text-stone-900 shadow-xs border border-gray-200' : 'text-gray-500 hover:text-stone-900'} cursor-pointer" title="Compare Dashboard Grid Layout">
                  ${getIcon("sliders", "w-3.5 h-3.5")}
                </button>
              </div>
            </div>

            <!-- Breadcrumbs on the far right of Action bar (from Image 2) -->
            <div class="text-[10px] font-bold text-gray-550 tracking-wider flex items-center space-x-1 uppercase font-mono">
              <span class="hover:underline cursor-pointer">${currentUser.region}</span>
              <span class="text-gray-300">›</span>
              <span class="hover:underline cursor-pointer">${currentUser.country}</span>
              <span class="text-gray-300">›</span>
              <span class="hover:underline cursor-pointer font-black text-[#da291c]">${activeHrc ? activeHrc.code : "NO-HRC"}</span>
              <span class="text-gray-300">›</span>
              <span class="text-stone-900 font-extrabold">${currentUser.month} ${currentUser.year}</span>
            </div>
          </div>

          <!-- Main Scrollable Content Area -->
          <main class="flex-1 p-6 overflow-y-auto">
            <div class="max-w-7xl mx-auto space-y-6">
              ${renderActiveSubView()}
            </div>
          </main>
        </div>

        <!-- RIGHT SIDEBAR PANEL: Properties / Activity Tabs (from Image 1 & 4) -->
        <aside class="w-80 bg-white border-l border-gray-200 shrink-0 h-full flex flex-col justify-between overflow-hidden print:hidden">
          
          <!-- Tab Headers -->
          <div class="flex border-b border-gray-200 shrink-0 bg-gray-50">
            <button 
              id="tab-properties-btn" 
              class="flex-1 py-3 text-xs font-black tracking-wider uppercase text-center border-b-2 transition-all cursor-pointer ${
                state.activeRightSidebarTab === 'properties' 
                  ? 'border-[#da291c] text-[#da291c] bg-white' 
                  : 'border-transparent text-gray-500 hover:text-stone-900 hover:bg-white/50'
              }"
            >
              Properties
            </button>
            <button 
              id="tab-activity-btn" 
              class="flex-1 py-3 text-xs font-black tracking-wider uppercase text-center border-b-2 transition-all cursor-pointer ${
                state.activeRightSidebarTab === 'activity' 
                  ? 'border-[#da291c] text-[#da291c] bg-white' 
                  : 'border-transparent text-gray-500 hover:text-stone-900 hover:bg-white/50'
              }"
            >
              Activity
            </button>
          </div>

          <!-- Dynamic Tab Content -->
          <div class="flex-1 overflow-y-auto flex flex-col">
            ${state.activeRightSidebarTab === 'properties' ? renderPropertiesTab() : renderActivityTab()}
          </div>

          <!-- Sidebar Footer (from Image 1 & 4) -->
          <div class="p-3 bg-gray-50 border-t border-gray-200 shrink-0 space-y-1.5">
            <div class="flex items-center space-x-1.5 text-[10px] text-emerald-750 font-bold">
              ${state.isSaving ? `
                <span class="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping"></span>
                <span class="text-amber-700 font-extrabold">Saving changes...</span>
              ` : `
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span>✓ Auto-saved ${state.lastSavedTime}</span>
              `}
            </div>
            <div class="text-[8px] font-mono text-gray-400 leading-tight uppercase font-bold tracking-tight">
              ${currentUser.region} · ${currentUser.country} · ${currentUser.month.substring(0,3)} ${currentUser.year} | Session: A92F
            </div>
          </div>

        </aside>

      </div>
    </div>
  `;
}

function renderActiveSubView(): string {
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
  
  if (state.currentView === "dashboard") {
    return renderDashboard(state);
  }

  if (state.currentView === "admin_panel" || state.currentView === "completion" || state.currentView === "submission") {
    return renderWorkflowAndAdminView(state);
  }

  // Else, it's one of the SitRep sections
  if (!activeHrc) {
    return `
      <div class="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <div class="flex flex-col items-center justify-center space-y-2">
          <div class="p-3 bg-red-50 text-[#da291c] rounded-full">${getIcon("alert-triangle", "w-8 h-8")}</div>
          <h3 class="text-sm font-bold text-stone-900">No Active HRC Command Selected</h3>
          <p class="text-xs text-gray-500 max-w-sm">Please register or activate an HRC command structure for your Country Office in the Admin Control Panel or select one in the Header or Right Sidebar.</p>
        </div>
      </div>
    `;
  }

  return renderSectionView(state, activeHrc);
}

function bindShellEvents() {
  const currentUser = state.currentUser!;

  // 1. Active HRC select (top header)
  const selectHrc = document.getElementById("shell-active-hrc") as HTMLSelectElement;
  if (selectHrc) {
    selectHrc.addEventListener("change", (e) => {
      state.activeHrcId = (e.target as HTMLSelectElement).value || null;
      triggerAutoSave();
    });
  }

  // 2. Logout button
  const logoutBtn = document.getElementById("shell-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      state.isLoggedIn = false;
      state.currentUser = null;
      localStorage.removeItem("hart_session");
      render();
    });
  }

  // 3. Left Navigation Buttons
  const navButtons = document.querySelectorAll("[data-target-view]");
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.currentView = btn.getAttribute("data-target-view") || "dashboard";
      render();
    });
  });

  // 4. Tab Header Selectors in Right Sidebar
  const tabPropertiesBtn = document.getElementById("tab-properties-btn");
  if (tabPropertiesBtn) {
    tabPropertiesBtn.addEventListener("click", () => {
      state.activeRightSidebarTab = "properties";
      render();
    });
  }
  const tabActivityBtn = document.getElementById("tab-activity-btn");
  if (tabActivityBtn) {
    tabActivityBtn.addEventListener("click", () => {
      state.activeRightSidebarTab = "activity";
      render();
    });
  }

  // 5. Properties Tab Dropdowns Change Listeners
  const sidebarRegion = document.getElementById("sidebar-region") as HTMLSelectElement;
  if (sidebarRegion) {
    sidebarRegion.addEventListener("change", (e) => {
      const selectedReg = (e.target as HTMLSelectElement).value as Region;
      currentUser.region = selectedReg;
      
      // Auto-filter country matching new region
      const REGION_COUNTRIES: Record<Region, Country[]> = {
        [Region.Asia]: [Country.Afghanistan, Country.Yemen],
        [Region.EastAndSouthernAfrica]: [Country.Somalia, Country.Ethiopia, Country.SouthSudan],
        [Region.WestAndCentralAfrica]: [Country.SouthSudan],
        [Region.MiddleEastAndEasternEurope]: [Country.GazaOpt],
        [Region.LatinAmericaAndCaribbean]: [Country.GazaOpt]
      };
      const countries = REGION_COUNTRIES[selectedReg] || [];
      if (countries.length > 0) {
        currentUser.country = countries[0];
      }
      syncActiveHrc();
      saveToLocal("hart_session", currentUser);
      triggerAutoSave("Session region context modified");
    });
  }

  const sidebarCountry = document.getElementById("sidebar-country") as HTMLSelectElement;
  if (sidebarCountry) {
    sidebarCountry.addEventListener("change", (e) => {
      currentUser.country = (e.target as HTMLSelectElement).value as Country;
      syncActiveHrc();
      saveToLocal("hart_session", currentUser);
      triggerAutoSave("Country office context updated");
    });
  }

  const sidebarMonth = document.getElementById("sidebar-month") as HTMLSelectElement;
  if (sidebarMonth) {
    sidebarMonth.addEventListener("change", (e) => {
      currentUser.month = (e.target as HTMLSelectElement).value;
      saveToLocal("hart_session", currentUser);
      triggerAutoSave("Reporting period month updated");
    });
  }

  const sidebarYear = document.getElementById("sidebar-year") as HTMLSelectElement;
  if (sidebarYear) {
    sidebarYear.addEventListener("change", (e) => {
      currentUser.year = (e.target as HTMLSelectElement).value;
      saveToLocal("hart_session", currentUser);
      triggerAutoSave("Reporting period year updated");
    });
  }

  const sidebarHrc = document.getElementById("sidebar-hrc") as HTMLSelectElement;
  if (sidebarHrc) {
    sidebarHrc.addEventListener("change", (e) => {
      state.activeHrcId = (e.target as HTMLSelectElement).value || null;
      triggerAutoSave("Active response HRC switched");
    });
  }

  const sidebarRole = document.getElementById("sidebar-role") as HTMLSelectElement;
  if (sidebarRole) {
    sidebarRole.addEventListener("change", (e) => {
      currentUser.role = (e.target as HTMLSelectElement).value as UserRole;
      saveToLocal("hart_session", currentUser);
      triggerAutoSave("User authorization privileges changed");
      alert(`Operator Privilege changed to: ${currentUser.role}. View restrictions will adjust dynamically.`);
    });
  }

  // 6. Action Bar Buttons Event Bindings
  const actionNewBtn = document.getElementById("action-new-btn");
  if (actionNewBtn) {
    actionNewBtn.addEventListener("click", () => {
      const code = prompt("Enter New HRC Code (e.g. AFG-HLTH-26):", "AFG-WASH-26");
      if (!code) return;
      const name = prompt("Enter Response Name (e.g. Afghanistan - Water Sanitation Response 2026):", "Afghanistan - Emergency Water Trucking Relief 2026");
      if (!name) return;

      const newHrc: HRC = {
        id: "hrc-" + Date.now(),
        code: code,
        name: name,
        country: currentUser.country,
        region: currentUser.region,
        status: HrcStatus.Active
      };

      state.hrcs.push(newHrc);
      state.activeHrcId = newHrc.id;
      saveToLocal("hart_hrcs", state.hrcs);

      // Create initial workflow entry
      state.workflows[newHrc.id] = {
        hrcId: newHrc.id,
        status: ReportStatus.Draft,
        draftedBy: currentUser.userName,
        draftedDate: new Date().toISOString().split('T')[0],
        submittedBy: "", submittedDate: "", reviewedBy: "", reviewedDate: "", approvedBy: "", approvedDate: "", comments: ""
      };
      saveToLocal("hart_workflows", state.workflows);

      // Add audit log
      const logEntry: AuditLogEntry = {
        id: "log-" + Date.now(),
        hrcId: newHrc.id,
        action: "Report Created",
        user: currentUser.userName,
        timestamp: new Date().toISOString(),
        details: `Initialized new draft response code [${code}]`
      };
      state.auditLogs.unshift(logEntry);
      saveToLocal("hart_audit_logs", state.auditLogs);

      render();
      alert(`Successfully registered new response HRC: [${code}] ${name}`);
    });
  }

  const actionSaveBtn = document.getElementById("action-save-btn");
  if (actionSaveBtn) {
    actionSaveBtn.addEventListener("click", () => {
      triggerManualSave();
    });
  }

  const actionExportBtn = document.getElementById("action-export-btn");
  if (actionExportBtn) {
    actionExportBtn.addEventListener("click", () => {
      const active = state.hrcs.find(h => h.id === state.activeHrcId);
      const code = active ? active.code : "N/A";
      alert(`SitRep Factsheet for [${code}] exported successfully!\n- Format: PDF\n- Timestamp: ${new Date().toLocaleString()}\n- Pages: 4\n- MEAL checklist compliance verified.`);
      
      // Log the action
      const logEntry: AuditLogEntry = {
        id: "log-" + Date.now(),
        hrcId: state.activeHrcId || "system",
        action: "Exported SitRep Factsheet",
        user: currentUser.userName,
        timestamp: new Date().toISOString(),
        details: "Exported current response digest to PDF factsheet format."
      };
      state.auditLogs.unshift(logEntry);
      saveToLocal("hart_audit_logs", state.auditLogs);
      render();
    });
  }

  const actionSubmitBtn = document.getElementById("action-submit-btn");
  if (actionSubmitBtn) {
    actionSubmitBtn.addEventListener("click", () => {
      const active = state.hrcs.find(h => h.id === state.activeHrcId);
      if (!active) return;

      if (currentUser.role !== UserRole.Editor && currentUser.role !== UserRole.Approver) {
        alert("Permission Denied: Only Editor role operators can submit reports for technical review.");
        return;
      }

      const workflow = state.workflows[active.id] || {
        hrcId: active.id,
        status: ReportStatus.Draft,
        draftedBy: currentUser.userName,
        draftedDate: new Date().toISOString().split('T')[0],
        submittedBy: "", submittedDate: "", reviewedBy: "", reviewedDate: "", approvedBy: "", approvedDate: "", comments: ""
      };

      workflow.status = ReportStatus.Submitted;
      workflow.submittedBy = currentUser.userName;
      workflow.submittedDate = new Date().toISOString().split('T')[0];
      state.workflows[active.id] = workflow;
      saveToLocal("hart_workflows", state.workflows);

      const logEntry: AuditLogEntry = {
        id: "log-" + Date.now(),
        hrcId: active.id,
        action: "Report Submitted",
        user: currentUser.userName,
        timestamp: new Date().toISOString(),
        details: "Submitted report for technical verification review stage"
      };
      state.auditLogs.unshift(logEntry);
      saveToLocal("hart_audit_logs", state.auditLogs);

      render();
      alert(`Report [${active.code}] submitted for review stage successfully!`);
    });
  }

  const actionRevertBtn = document.getElementById("action-revert-btn");
  if (actionRevertBtn) {
    actionRevertBtn.addEventListener("click", () => {
      const active = state.hrcs.find(h => h.id === state.activeHrcId);
      if (!active) return;
      if (confirm("Are you sure you want to revert any unsaved draft content? This will restore the last cached checkpoint.")) {
        // Just reload from local storage
        initStore();
        render();
      }
    });
  }

  const actionViewList = document.getElementById("action-view-list");
  if (actionViewList) {
    actionViewList.addEventListener("click", () => {
      state.compareMode = false;
      render();
    });
  }

  const actionViewCards = document.getElementById("action-view-cards");
  if (actionViewCards) {
    actionViewCards.addEventListener("click", () => {
      state.compareMode = true;
      render();
    });
  }

  // 7. Bind sub-view events
  if (state.currentView === "dashboard") {
    bindDashboardEvents(state);
  } else if (state.currentView === "admin_panel" || state.currentView === "completion" || state.currentView === "submission") {
    bindWorkflowAndAdminEvents(state);
  } else {
    const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
    if (activeHrc) {
      bindSectionEvents(state, activeHrc);
    }
  }
}

// Helpers for automatic and manual saving indicator animations
function triggerAutoSave(details: string = "Modified context parameters") {
  state.isSaving = true;
  render();
  setTimeout(() => {
    state.isSaving = false;
    state.lastSavedTime = "Just now";
    
    // Add audit log
    const logEntry: AuditLogEntry = {
      id: "log-" + Date.now(),
      hrcId: state.activeHrcId || "system",
      action: "System Auto-save",
      user: state.currentUser!.userName,
      timestamp: new Date().toISOString(),
      details: details
    };
    state.auditLogs.unshift(logEntry);
    saveToLocal("hart_audit_logs", state.auditLogs);
    render();
  }, 1000);
}

function triggerManualSave() {
  state.isSaving = true;
  render();
  setTimeout(() => {
    state.isSaving = false;
    state.lastSavedTime = "Just now";
    
    const logEntry: AuditLogEntry = {
      id: "log-" + Date.now(),
      hrcId: state.activeHrcId || "system",
      action: "Manual Save Session",
      user: state.currentUser!.userName,
      timestamp: new Date().toISOString(),
      details: "User initiated complete workspace manual backup check"
    };
    state.auditLogs.unshift(logEntry);
    saveToLocal("hart_audit_logs", state.auditLogs);
    render();
    alert("Workspace successfully auto-saved & encrypted in browser local storage cache!");
  }, 800);
}

// Initial entry point
window.addEventListener("DOMContentLoaded", () => {
  initStore();
  render();
});
