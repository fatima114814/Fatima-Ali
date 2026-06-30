import { AppState, getIcon, saveToLocal } from "../main";
import { ReportStatus, HrcStatus, Country } from "../types";

export function renderDashboard(state: AppState): string {
  const currentTab = state.activeDashboardTab;

  return `
    <div class="space-y-6">
      
      <!-- Dashboard Sub-Tabs Pill Navigation -->
      <div class="bg-white border border-gray-200 rounded-lg p-1.5 flex flex-wrap items-center justify-between gap-2 print:hidden">
        <div class="flex flex-wrap gap-1">
          ${[
            { id: "executive", label: "Executive Summary", icon: "trending-up" },
            { id: "operational", label: "Operational Log", icon: "activity" },
            { id: "sector", label: "Sector Focus", icon: "layers" },
            { id: "field", label: "Field Simulator", icon: "smartphone" },
            { id: "admin", label: "System Health", icon: "cpu" }
          ].map(tab => `
            <button
              data-dash-tab="${tab.id}"
              class="px-4 py-2 rounded text-xs font-bold flex items-center space-x-2 transition-colors cursor-pointer ${
                currentTab === tab.id 
                  ? "bg-slate-900 text-white shadow-sm" 
                  : "text-gray-600 hover:bg-slate-50 hover:text-slate-900"
              }"
            >
              <span>${getIcon(tab.icon, "w-3.5 h-3.5")}</span>
              <span>${tab.label}</span>
            </button>
          `).join("")}
        </div>

        <div class="flex items-center space-x-3 text-xs pr-2 font-semibold">
          <button id="btn-compare-mode" class="flex items-center space-x-1 px-2.5 py-1.5 rounded border border-gray-350 hover:bg-slate-50 cursor-pointer ${state.compareMode ? 'bg-red-50 text-[#da291c] border-red-200' : 'text-gray-650 bg-white'}">
            <span>Compare Mode: ${state.compareMode ? 'ACTIVE' : 'OFF'}</span>
          </button>
          <button id="btn-filter-saver" class="flex items-center space-x-1 text-[#da291c] hover:underline cursor-pointer">
            <span>★ Save Layout (${state.savedFiltersCount})</span>
          </button>
        </div>
      </div>

      <!-- Tab Content Area -->
      <div>
        ${currentTab === "executive" ? renderExecutiveTab(state) : ""}
        ${currentTab === "operational" ? renderOperationalTab(state) : ""}
        ${currentTab === "sector" ? renderSectorTab(state) : ""}
        ${currentTab === "field" ? renderFieldTab(state) : ""}
        ${currentTab === "admin" ? renderAdminHealthTab(state) : ""}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 1. EXECUTIVE SUMMARY TAB
// -------------------------------------------------------------
function renderExecutiveTab(state: AppState): string {
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
  const targets = activeHrc ? state.targetsData[activeHrc.id] : null;
  const reach = activeHrc ? state.reachData[activeHrc.id] : null;

  // Numbers default
  const totalAffected = targets?.totalAffected || 125000;
  const targetReach = targets?.targetReach || 45000;
  const boys = reach?.boys || 12500;
  const girls = reach?.girls || 11200;
  const men = reach?.men || 6800;
  const women = reach?.women || 7500;
  const totalReached = boys + girls + men + women;
  
  const reachPercentage = targetReach > 0 ? Math.round((totalReached / targetReach) * 100) : 0;
  
  const fundingTarget = targets?.fundingTarget || 8500000;
  const fundingSecured = targets?.fundingSecured || 5200000;
  const fundingPercentage = fundingTarget > 0 ? Math.round((fundingSecured / fundingTarget) * 100) : 0;

  // District list for Somalia
  const somaliaDistricts = [
    { name: "Buurhakaba", vulnerability: "Extreme (IPC Phase 4)", target: "12,000 children", progress: "85%", alert: "Severe food insecurity due to lack of local rain cycles." },
    { name: "Baidoa", vulnerability: "Critical (IPC Phase 4)", target: "24,000 children", progress: "64%", alert: "Mass IDP influx straining mobile supplementary health stations." },
    { name: "Kismayo", vulnerability: "High (IPC Phase 3)", target: "15,000 children", progress: "77%", alert: "High cholera risk due to contaminated river water pipelines." },
    { name: "Mogadishu", vulnerability: "Stressed (IPC Phase 2)", target: "30,000 children", progress: "92%", alert: "Urban displacement settlement services largely stabilized." },
    { name: "Garowe", vulnerability: "Moderate (IPC Phase 2)", target: "8,000 children", progress: "50%", alert: "Resource limitations slowing child friendly space expansions." }
  ];

  const activeDistrict = somaliaDistricts.find(d => d.name === state.selectedDistrict) || somaliaDistricts[0];

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      <!-- Top Bento-Cards (Grid size 4) -->
      <div class="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- CARD 1: Total Affected -->
        <div class="bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span class="text-[10px] font-black tracking-widest text-gray-400 uppercase">Total Population Affected</span>
            <h3 class="text-2xl font-black text-slate-900 font-sans mt-1">${totalAffected.toLocaleString()}</h3>
            <span class="text-[10px] text-gray-500 flex items-center space-x-1 mt-1 font-semibold">
              <span class="h-1.5 w-1.5 rounded-full bg-red-500"></span>
              <span>Across target command locations</span>
            </span>
          </div>
          <div class="p-3 bg-red-50 text-[#da291c] rounded-lg">${getIcon("users", "w-6 h-6")}</div>
        </div>

        <!-- CARD 2: Targets Reached -->
        <div class="bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span class="text-[10px] font-black tracking-widest text-gray-400 uppercase">Beneficiaries Reached</span>
            <h3 class="text-2xl font-black text-slate-900 font-sans mt-1">${totalReached.toLocaleString()}</h3>
            <span class="text-[10px] text-[#da291c] flex items-center space-x-1 mt-1 font-semibold">
              <span>★ ${reachPercentage}% of total target reached</span>
            </span>
          </div>
          <div class="p-3 bg-red-50 text-[#da291c] rounded-lg">${getIcon("activity", "w-6 h-6")}</div>
        </div>

        <!-- CARD 3: Funding Secured -->
        <div class="bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span class="text-[10px] font-black tracking-widest text-gray-400 uppercase">Secured Funding</span>
            <h3 class="text-2xl font-black text-slate-900 font-sans mt-1">$${(fundingSecured / 1000000).toFixed(1)}M</h3>
            <span class="text-[10px] text-emerald-700 flex items-center space-x-1 mt-1 font-semibold">
              <span>✓ ${fundingPercentage}% of $${(fundingTarget / 1000000).toFixed(1)}M target</span>
            </span>
          </div>
          <div class="p-3 bg-emerald-50 text-emerald-600 rounded-lg">${getIcon("file-check", "w-6 h-6")}</div>
        </div>

        <!-- CARD 4: Reporting Status -->
        <div class="bg-white rounded-xl p-5 border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span class="text-[10px] font-black tracking-widest text-gray-400 uppercase">HRC Lifecycle State</span>
            <h3 class="text-md font-black text-slate-900 font-sans mt-1.5 uppercase">${activeHrc ? activeHrc.status : "ACTIVE"}</h3>
            <span class="text-[10px] text-blue-600 flex items-center space-x-1 mt-1 font-semibold">
              <span class="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span>Workgroup synchronization active</span>
            </span>
          </div>
          <div class="p-3 bg-blue-50 text-blue-600 rounded-lg">${getIcon("building", "w-6 h-6")}</div>
        </div>

      </div>

      <!-- Main Visualizers: Chart & Map Area (lg:col-span-8 and lg:col-span-4) -->
      
      <!-- Chart Column (Cumulative Trend Reached vs Target) -->
      <div class="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">12-Month Accumulation Log</h3>
            <p class="text-[10px] text-gray-500">Visual tracking of active reached beneficiaries against cumulative goals.</p>
          </div>
          <span class="text-[10px] bg-red-50 text-[#da291c] font-black px-2 py-0.5 rounded font-mono">ACTIVE TREND</span>
        </div>

        <!-- High-craft custom inline SVG Line/Area graph -->
        <div class="h-72 w-full flex items-center justify-center bg-gray-50 border border-gray-150 rounded relative p-3">
          <svg class="w-full h-full" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Grid Lines -->
            <line x1="50" y1="30" x2="550" y2="30" stroke="#e5e7eb" stroke-dasharray="3 3" />
            <line x1="50" y1="80" x2="550" y2="80" stroke="#e5e7eb" stroke-dasharray="3 3" />
            <line x1="50" y1="130" x2="550" y2="130" stroke="#e5e7eb" stroke-dasharray="3 3" />
            <line x1="50" y1="180" x2="550" y2="180" stroke="#e5e7eb" stroke-dasharray="3 3" />
            
            <!-- Axis Labels -->
            <text x="15" y="35" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">600K</text>
            <text x="15" y="85" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">400K</text>
            <text x="15" y="135" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">200K</text>
            <text x="15" y="185" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">0K</text>

            <!-- Bottom ticks for months -->
            <text x="50" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Jun</text>
            <text x="95" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Aug</text>
            <text x="140" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Oct</text>
            <text x="185" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Dec</text>
            <text x="230" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Feb</text>
            <text x="275" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">Apr</text>
            <text x="320" y="215" class="text-[9px] font-mono font-bold text-gray-400" fill="#9ca3af">May</text>

            <!-- Target Goal Line (Horizontal Indicator) -->
            <line x1="50" y1="110" x2="550" y2="110" stroke="#10b981" stroke-width="2" stroke-dasharray="4 4" />
            <text x="460" y="103" class="text-[8px] font-extrabold text-emerald-700" fill="#047857">Goal: 450,000</text>

            <!-- Cumulative Reached Fill Area & Line -->
            <!-- Points mapped: Jun (50, 180), Jul (100, 160), Aug (150, 140), Sep (200, 120), Oct (250, 110), Nov (300, 100), Dec (350, 85), Jan (400, 75), Feb (450, 65), Mar (500, 52), Apr (550, 40) -->
            <path d="M50 180 L 100 160 L 150 140 L 200 125 L 250 115 L 300 102 L 350 88 L 400 75 L 450 63 L 500 52 L 550 40 L 550 180 Z" fill="url(#reach-gradient)" opacity="0.15" />
            <polyline points="50 180, 100 160, 150 140, 200 125, 250 115, 300 102, 350 88, 400 75, 450 63, 500 52, 550 40" fill="none" stroke="#da291c" stroke-width="3.5" stroke-linecap="round" />

            <!-- Interactive Marker points -->
            <circle cx="350" cy="88" r="5" fill="#da291c" />
            <circle cx="550" cy="40" r="6" fill="#da291c" stroke="white" stroke-width="2" />

            <!-- Gradients declarations -->
            <defs>
              <linearGradient id="reach-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#da291c" />
                <stop offset="100%" stop-color="#ffffff" />
              </linearGradient>
            </defs>
          </svg>

          <!-- Floating Tooltip -->
          <div class="absolute top-10 right-10 bg-slate-900 text-white rounded p-2 text-[10px] space-y-0.5 border border-slate-700 shadow-lg leading-tight pointer-events-none">
            <span class="font-bold text-red-400">MAY UPDATE REVEALED:</span>
            <div class="flex justify-between space-x-4">
              <span class="text-gray-450">Reached:</span>
              <span class="font-bold">${totalReached.toLocaleString()}</span>
            </div>
            <div class="flex justify-between space-x-4">
              <span class="text-gray-450">Target:</span>
              <span class="font-bold text-emerald-400">${targetReach.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div class="flex justify-center space-x-6 text-[10px] font-extrabold tracking-wider uppercase pt-1">
          <div class="flex items-center space-x-1.5">
            <span class="h-2.5 w-2.5 rounded bg-[#da291c] block"></span>
            <span>Monthly Cumulative Reached</span>
          </div>
          <div class="flex items-center space-x-1.5">
            <span class="h-2.5 w-2.5 rounded border border-emerald-500 border-dashed block bg-emerald-50"></span>
            <span>Command Reach Target</span>
          </div>
        </div>
      </div>

      <!-- Right Column: Funding Donut & Disease Warnings (lg:col-span-4) -->
      <div class="lg:col-span-4 space-y-6">
        
        <!-- Interactive Somalia Vulnerability Map Indicator -->
        <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between pb-2 border-b border-gray-100">
            <div>
              <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Somalia Hotspots</h3>
              <p class="text-[10px] text-gray-500">Interactive Famine warning list & indicators</p>
            </div>
            <span class="p-1.5 bg-amber-50 text-amber-600 rounded">${getIcon("map-pin", "w-4 h-4")}</span>
          </div>

          <div class="space-y-2">
            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Select District focus:</label>
            <div class="grid grid-cols-2 gap-1.5">
              ${somaliaDistricts.map(dist => `
                <button
                  data-district="${dist.name}"
                  class="p-1.5 rounded border text-[10px] font-black text-left transition-all truncate cursor-pointer ${
                    state.selectedDistrict === dist.name 
                      ? "bg-red-50 border-red-300 text-[#da291c]" 
                      : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                  }"
                >
                  ● ${dist.name}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- District detailed vulnerability box -->
          <div class="p-3.5 bg-red-50/50 border border-red-100 rounded space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold text-slate-900">${activeDistrict.name}</span>
              <span class="text-[9px] font-mono font-extrabold text-red-700 bg-red-100 px-1.5 py-0.5 rounded uppercase tracking-wide">
                ${activeDistrict.vulnerability}
              </span>
            </div>
            <div class="text-[10px] text-gray-650 leading-relaxed font-sans">
              <strong>Alert Focus:</strong> ${activeDistrict.alert}
            </div>
            <div class="text-[10px] text-slate-700 flex justify-between font-bold pt-1.5 border-t border-red-200/50">
              <span>Target: ${activeDistrict.target}</span>
              <span class="text-[#da291c]">Progress: ${activeDistrict.progress} Reached</span>
            </div>
          </div>
        </div>

        <!-- Circular Funding Radial Gauge -->
        <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-xs flex items-center space-x-4">
          <div class="relative h-20 w-20 shrink-0">
            <!-- SVG Donut -->
            <svg class="h-full w-full -rotate-90" viewBox="0 0 36 36">
              <path class="text-gray-100" stroke-width="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path class="text-[#da291c]" stroke-width="3.5" stroke-dasharray="${fundingPercentage}, 100" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-xs font-black text-slate-900">${fundingPercentage}%</span>
              <span class="text-[7px] text-gray-400 font-black uppercase">Secured</span>
            </div>
          </div>
          <div class="space-y-1">
            <h4 class="text-xs font-black text-slate-900 uppercase tracking-wider">Secured Funding</h4>
            <p class="text-[10px] text-gray-550 leading-tight">Secured <strong>$${(fundingSecured/1000000).toFixed(2)}M</strong> against overall requirement of <strong>$${(fundingTarget/1000000).toFixed(2)}M</strong></p>
            <div class="text-[9px] text-emerald-600 font-bold flex items-center space-x-1">
              <span>●</span>
              <span>Gap Remaining: $${((fundingTarget - fundingSecured)/1000000).toFixed(2)}M</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Disease Surveillance and Sector Reach Matrix (Grid sizes 8 and 4) -->
      <div class="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-gray-100">
          <div>
            <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Surveillance Warning Signal Matrix</h3>
            <p class="text-[10px] text-gray-500">Real-time disease outbreak & acute case monitoring across clinics.</p>
          </div>
          <span class="p-1 bg-red-50 text-[#da291c] rounded-full">${getIcon("activity", "w-4 h-4")}</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-[11px] font-sans">
            <thead>
              <tr class="text-[9px] text-gray-400 uppercase tracking-wider border-b border-gray-200">
                <th class="pb-2 font-black">Outbreak Disease Type</th>
                <th class="pb-2 font-black">Active Case Alerts (Reporting Period)</th>
                <th class="pb-2 font-black">Geographic Outbreak Trend</th>
                <th class="pb-2 font-black">Outbreak Severity status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 text-stone-900">
              <tr>
                <td class="py-2.5 font-bold">AWD / Cholera</td>
                <td class="py-2.5">1,480 documented cases</td>
                <td class="py-2.5"><span class="text-red-600 font-bold">▲ Rising (Baidoa corridor)</span></td>
                <td class="py-2.5"><span class="bg-red-100 text-red-800 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">CRITICAL CRITERIA</span></td>
              </tr>
              <tr>
                <td class="py-2.5 font-bold">Measles</td>
                <td class="py-2.5">420 screening referrals</td>
                <td class="py-2.5"><span class="text-amber-600 font-bold">▶ Stable (Herat region)</span></td>
                <td class="py-2.5"><span class="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">ELEVATED INCIDENCE</span></td>
              </tr>
              <tr>
                <td class="py-2.5 font-bold">Acute Malnutrition (SAM)</td>
                <td class="py-2.5">385 critical clinic admissions</td>
                <td class="py-2.5"><span class="text-red-600 font-bold">▲ Rising (Sool & Sanaag)</span></td>
                <td class="py-2.5"><span class="bg-red-100 text-red-800 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">CRITICAL CRITERIA</span></td>
              </tr>
              <tr>
                <td class="py-2.5 font-bold">Acute Respiratory Infections</td>
                <td class="py-2.5">2,910 clinical encounters</td>
                <td class="py-2.5"><span class="text-emerald-600 font-bold">▼ Decreasing (Winter easing)</span></td>
                <td class="py-2.5"><span class="bg-slate-100 text-slate-700 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">NORMAL ENVELOPE</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Sector Summary Reach (lg:col-span-4) -->
      <div class="lg:col-span-4 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-gray-100">
          <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Reach Split index</h3>
          <span class="text-[9px] font-mono text-gray-500 font-bold uppercase">GENDER MATRIX</span>
        </div>

        <div class="space-y-3.5">
          <div>
            <div class="flex justify-between text-[11px] font-bold text-stone-900 mb-1">
              <span>Boys</span>
              <span>${boys.toLocaleString()} (${Math.round((boys / totalReached) * 100) || 0}%)</span>
            </div>
            <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div class="bg-blue-500 h-full" style="width: ${Math.round((boys / totalReached) * 100) || 0}%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-[11px] font-bold text-stone-900 mb-1">
              <span>Girls</span>
              <span>${girls.toLocaleString()} (${Math.round((girls / totalReached) * 100) || 0}%)</span>
            </div>
            <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div class="bg-pink-400 h-full" style="width: ${Math.round((girls / totalReached) * 100) || 0}%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-[11px] font-bold text-stone-900 mb-1">
              <span>Men</span>
              <span>${men.toLocaleString()} (${Math.round((men / totalReached) * 100) || 0}%)</span>
            </div>
            <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div class="bg-amber-500 h-full" style="width: ${Math.round((men / totalReached) * 100) || 0}%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-[11px] font-bold text-stone-900 mb-1">
              <span>Women</span>
              <span>${women.toLocaleString()} (${Math.round((women / totalReached) * 100) || 0}%)</span>
            </div>
            <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full" style="width: ${Math.round((women / totalReached) * 100) || 0}%"></div>
            </div>
          </div>

          <div class="pt-2 border-t border-gray-150 text-[10px] text-gray-500 flex justify-between font-semibold font-mono leading-none">
            <span>CHILD ratio:</span>
            <span class="text-[#da291c] font-black">${Math.round(((boys+girls) / totalReached) * 100) || 0}% Children</span>
          </div>
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 2. OPERATIONAL LOG TAB
// -------------------------------------------------------------
function renderOperationalTab(state: AppState): string {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      <!-- Disaggregated Reach by Sector (Stacked SVG Bar Chart) -->
      <div class="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-gray-100">
          <div>
            <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Disaggregated Reach by Sector Office</h3>
            <p class="text-[10px] text-gray-500">Gender breakdown of beneficiaries supported during the reporting period.</p>
          </div>
          <span class="text-[9px] bg-slate-100 text-slate-800 font-black px-2 py-0.5 rounded font-mono">SECTOR SPLIT</span>
        </div>

        <!-- Stacked Bar Chart SVG -->
        <div class="h-64 w-full flex items-center justify-center bg-gray-50 border border-gray-150 rounded p-3">
          <svg class="w-full h-full" viewBox="0 0 550 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Grid lines -->
            <line x1="50" y1="20" x2="520" y2="20" stroke="#f3f4f6" />
            <line x1="50" y1="60" x2="520" y2="60" stroke="#f3f4f6" />
            <line x1="50" y1="100" x2="520" y2="100" stroke="#f3f4f6" />
            <line x1="50" y1="140" x2="520" y2="140" stroke="#f3f4f6" />
            
            <text x="15" y="25" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">40K</text>
            <text x="15" y="105" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">20K</text>
            <text x="15" y="145" class="text-[8px] font-mono text-gray-400 font-bold" fill="#9ca3af">0K</text>

            <!-- Bars for 8 Sectors. Stacked layout: Boys (blue), Girls (pink), Men (amber), Women (green) -->
            <!-- Health: 120px height -->
            <g>
              <rect x="65" y="50" width="22" height="30" fill="#3b82f6" /> <!-- Boys -->
              <rect x="65" y="80" width="22" height="30" fill="#f472b6" /> <!-- Girls -->
              <rect x="65" y="110" width="22" height="15" fill="#f59e0b" /> <!-- Men -->
              <rect x="65" y="125" width="22" height="20" fill="#10b981" /> <!-- Women -->
              <text x="58" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">Health</text>
            </g>
            <!-- Nutrition: 100px -->
            <g>
              <rect x="120" y="70" width="22" height="25" fill="#3b82f6" />
              <rect x="120" y="95" width="22" height="25" fill="#f472b6" />
              <rect x="120" y="120" width="22" height="10" fill="#f59e0b" />
              <rect x="120" y="130" width="22" height="15" fill="#10b981" />
              <text x="115" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">Nutri</text>
            </g>
            <!-- WASH: 110px -->
            <g>
              <rect x="175" y="60" width="22" height="25" fill="#3b82f6" />
              <rect x="175" y="85" width="22" height="25" fill="#f472b6" />
              <rect x="175" y="110" width="22" height="15" fill="#f59e0b" />
              <rect x="175" y="125" width="22" height="20" fill="#10b981" />
              <text x="170" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">WASH</text>
            </g>
            <!-- FSL: 80px -->
            <g>
              <rect x="230" y="90" width="22" height="15" fill="#3b82f6" />
              <rect x="230" y="105" width="22" height="15" fill="#f472b6" />
              <rect x="230" y="120" width="22" height="10" fill="#f59e0b" />
              <rect x="230" y="130" width="22" height="15" fill="#10b981" />
              <text x="230" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">FSL</text>
            </g>
            <!-- Shelter: 60px -->
            <g>
              <rect x="285" y="110" width="22" height="10" fill="#3b82f6" />
              <rect x="285" y="120" width="22" height="10" fill="#f472b6" />
              <rect x="285" y="130" width="22" height="5" fill="#f59e0b" />
              <rect x="285" y="135" width="22" height="10" fill="#10b981" />
              <text x="277" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">Shelter</text>
            </g>
            <!-- Cash: 75px -->
            <g>
              <rect x="340" y="95" width="22" height="15" fill="#3b82f6" />
              <rect x="340" y="110" width="22" height="15" fill="#f472b6" />
              <rect x="340" y="125" width="22" height="10" fill="#f59e0b" />
              <rect x="340" y="135" width="22" height="10" fill="#10b981" />
              <text x="338" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">Cash</text>
            </g>
            <!-- Protection: 50px -->
            <g>
              <rect x="395" y="120" width="22" height="5" fill="#3b82f6" />
              <rect x="395" y="125" width="22" height="10" fill="#f472b6" />
              <rect x="395" y="135" width="22" height="5" fill="#f59e0b" />
              <rect x="395" y="140" width="22" height="5" fill="#10b981" />
              <text x="393" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">CP</text>
            </g>
            <!-- Education: 90px -->
            <g>
              <rect x="450" y="80" width="22" height="20" fill="#3b82f6" />
              <rect x="450" y="100" width="22" height="20" fill="#f472b6" />
              <rect x="450" y="120" width="22" height="10" fill="#f59e0b" />
              <rect x="450" y="130" width="22" height="15" fill="#10b981" />
              <text x="446" y="165" class="text-[8px] font-extrabold text-gray-500" fill="#6b7280">Edu</text>
            </g>
          </svg>
        </div>

        <div class="flex justify-center flex-wrap gap-4 text-[9px] font-extrabold uppercase tracking-wider">
          <span class="flex items-center space-x-1"><span class="h-2 w-2 rounded-full bg-blue-500"></span> <span>Boys Reached</span></span>
          <span class="flex items-center space-x-1"><span class="h-2 w-2 rounded-full bg-pink-400"></span> <span>Girls Reached</span></span>
          <span class="flex items-center space-x-1"><span class="h-2 w-2 rounded-full bg-amber-500"></span> <span>Men Reached</span></span>
          <span class="flex items-center space-x-1"><span class="h-2 w-2 rounded-full bg-emerald-500"></span> <span>Women Reached</span></span>
        </div>
      </div>

      <!-- Left Column: Deadlines & HEATMAP Geographic Coverage lists (lg:col-span-4) -->
      <div class="lg:col-span-4 space-y-6">
        
        <!-- Geographic heatmap status checklist -->
        <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between pb-2 border-b border-gray-100">
            <div>
              <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Command Coverage Heatmap</h3>
              <p class="text-[10px] text-gray-500">Facility density & partner presence registry.</p>
            </div>
            <span class="p-1 bg-red-50 text-[#da291c] rounded-full">${getIcon("layers", "w-4 h-4")}</span>
          </div>

          <div class="space-y-2.5">
            <div class="flex items-center justify-between text-[11px] font-medium text-stone-900">
              <span>Afghanistan (Herat Settlements)</span>
              <span class="text-xs font-black text-red-650 font-mono">14 clinics (High)</span>
            </div>
            <div class="flex items-center justify-between text-[11px] font-medium text-stone-900">
              <span>Somalia (River Juba Corridor)</span>
              <span class="text-xs font-black text-[#da291c] font-mono">8 clinics (Critical)</span>
            </div>
            <div class="flex items-center justify-between text-[11px] font-medium text-stone-900">
              <span>Gaza (Rafah Transit Hubs)</span>
              <span class="text-xs font-black text-emerald-700 font-mono">22 points (Intense)</span>
            </div>
            <div class="flex items-center justify-between text-[11px] font-medium text-stone-900">
              <span>Ethiopia (Tigray drought sites)</span>
              <span class="text-xs font-black text-amber-600 font-mono">6 clinics (Moderate)</span>
            </div>
          </div>
        </div>

        <!-- Upcoming deadlines alert ticker -->
        <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Upcoming reporting deadlines</h3>
            <span class="text-[9px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded uppercase">DUE SOON</span>
          </div>

          <div class="space-y-2 text-[11px]">
            <div class="p-2 bg-red-50 border-l-2 border-red-600 rounded">
              <div class="flex justify-between font-bold">
                <span>Afghanistan SitRep</span>
                <span class="text-red-700 font-mono">In 2 days</span>
              </div>
              <p class="text-[10px] text-gray-500 mt-0.5">August narrative & photographic submission due.</p>
            </div>

            <div class="p-2 bg-amber-50 border-l-2 border-amber-500 rounded">
              <div class="flex justify-between font-bold">
                <span>Somalia Monthly Digest</span>
                <span class="text-amber-700 font-mono">In 5 days</span>
              </div>
              <p class="text-[10px] text-gray-500 mt-0.5">Focal point cluster coordination validations.</p>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom row: MEAL Indicator scorecards (lg:col-span-12) -->
      <div class="lg:col-span-12 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest pb-2 border-b border-gray-100">MEAL Quality & Compliance Monitoring Indicators</h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="p-4 bg-slate-50 border border-gray-200 rounded">
            <div class="flex justify-between items-center mb-1">
              <span class="text-[10px] font-black text-gray-400 uppercase">Verification Visits</span>
              <span class="bg-emerald-100 text-emerald-800 text-[9px] font-black px-1.5 rounded">94% Target</span>
            </div>
            <h4 class="text-lg font-black text-stone-900">38 documented site audits</h4>
            <p class="text-[10px] text-gray-550 mt-1">Conducted by country MEAL leads during active response cycles.</p>
          </div>

          <div class="p-4 bg-slate-50 border border-gray-200 rounded">
            <div class="flex justify-between items-center mb-1">
              <span class="text-[10px] font-black text-gray-400 uppercase">Action Points Resolved</span>
              <span class="bg-emerald-100 text-emerald-800 text-[9px] font-black px-1.5 rounded">100% Resolved</span>
            </div>
            <h4 class="text-lg font-black text-stone-900">12 of 12 closed items</h4>
            <p class="text-[10px] text-gray-550 mt-1">Operational course-corrections identified and securely implemented.</p>
          </div>

          <div class="p-4 bg-slate-50 border border-gray-200 rounded">
            <div class="flex justify-between items-center mb-1">
              <span class="text-[10px] font-black text-gray-400 uppercase">Feedback Loops Established</span>
              <span class="bg-blue-100 text-blue-800 text-[9px] font-black px-1.5 rounded">ACTIVE STREAM</span>
            </div>
            <h4 class="text-lg font-black text-stone-900">Suggestion boxes & Hotline</h4>
            <p class="text-[10px] text-gray-550 mt-1">Hotline phone logs processed securely within 48 hour SLA window.</p>
          </div>

          <div class="p-4 bg-slate-50 border border-gray-200 rounded">
            <div class="flex justify-between items-center mb-1">
              <span class="text-[10px] font-black text-gray-400 uppercase">Outbreak Safeguarding</span>
              <span class="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 rounded">SENSITIVE</span>
            </div>
            <h4 class="text-lg font-black text-stone-900">GDPR audit clear</h4>
            <p class="text-[10px] text-gray-550 mt-1">Strict parental/guardian check enforced across 100% of local images.</p>
          </div>
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 3. SECTOR FOCUS TAB
// -------------------------------------------------------------
function renderSectorTab(state: AppState): string {
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
  const sectorEntry = activeHrc ? state.sectorData[activeHrc.id] : null;

  const sectors = ["Health", "Nutrition", "WASH", "Food Security & Livelihood", "Shelter", "Child Protection", "Education", "MEAL"];
  const currentSector = state.selectedSector;
  const currentNarrative = sectorEntry?.updates[currentSector] || "No operational updates entered yet for this sector. Select another sector or log narrative in 'Sector Updates' SitRep section.";

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      <!-- Sector List Selection (Left, size 4) -->
      <div class="lg:col-span-4 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div>
          <h3 class="text-xs font-black text-slate-900 uppercase tracking-widest">Response Sector Selection</h3>
          <p class="text-[10px] text-gray-500">Pick sector office for localized SitRep narrative readout.</p>
        </div>

        <div class="space-y-1.5">
          ${sectors.map(sector => {
            const isSelected = currentSector === sector;
            return `
              <button
                data-sector-select="${sector}"
                class="w-full flex items-center justify-between p-3 rounded text-xs font-bold text-left transition-colors cursor-pointer ${
                  isSelected 
                    ? "bg-[#da291c] text-white" 
                    : "bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100"
                }"
              >
                <span>${sector}</span>
                <span>${isSelected ? "➔" : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Sector narrative details (Right, size 8) -->
      <div class="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
        <div class="space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-gray-150">
            <div>
              <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest">ACTIVE SECTOR SUMMARY</span>
              <h2 class="text-xl font-black text-slate-900">${currentSector} Operational Focus</h2>
            </div>
            <span class="bg-red-50 text-[#da291c] text-[10px] font-black px-2.5 py-1 rounded">
              ${activeHrc ? activeHrc.code : "NO ACTIVE HRC"}
            </span>
          </div>

          <!-- The narrative -->
          <div class="p-4 bg-slate-50 border border-gray-150 rounded leading-relaxed text-sm text-stone-900 min-h-[140px] italic">
            "${currentNarrative}"
          </div>
        </div>

        <div class="p-4 bg-slate-100/70 border border-slate-200 rounded space-y-2">
          <h4 class="text-xs font-black text-slate-900 uppercase">Sector specific critical recommendations</h4>
          <ul class="text-[11px] text-gray-600 list-disc pl-4 space-y-1">
            <li>Ensure immediate cold chain logistics safety parameters across remote clinics.</li>
            <li>Maintain regular local community feedback loops to gauge AWD surveillance efficiency.</li>
            <li>Co-coordinate double-dipping checks with WASH and Shelter focal partners before kits dispatch.</li>
          </ul>
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 4. FIELD SIMULATOR TAB
// -------------------------------------------------------------
function renderFieldTab(state: AppState): string {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      <!-- Instructions & Details Panel (Left, size 6) -->
      <div class="lg:col-span-6 bg-white border border-gray-200 rounded-xl p-6 shadow-xs space-y-5">
        <div class="space-y-2">
          <span class="text-[9px] font-black text-[#da291c] tracking-widest uppercase">Field operator sandbox</span>
          <h2 class="text-2xl font-black text-slate-900">Mobile Field Simulation</h2>
          <p class="text-xs text-gray-600 leading-relaxed">
            Humanitarian workers operating in remote regions handle unstable internet pipelines. Use this simulation console to preview mobile logging of emergency incidents and consent-secured field photography.
          </p>
        </div>

        <div class="space-y-3.5 pt-4 border-t border-gray-150 text-xs text-gray-700">
          <div class="flex items-start space-x-2">
            <span class="p-1 bg-red-50 text-[#da291c] rounded">${getIcon("smartphone", "w-4 h-4")}</span>
            <div>
              <strong>Instant Cache Backing:</strong>
              <p class="text-[11px] text-gray-500 mt-0.5">Logs save instantly to local storage database cache, syncing to cloud upon signal reconnect.</p>
            </div>
          </div>

          <div class="flex items-start space-x-2">
            <span class="p-1 bg-red-50 text-[#da291c] rounded">${getIcon("shield", "w-4 h-4")}</span>
            <div>
              <strong>GDPR Consent Safeguarding:</strong>
              <p class="text-[11px] text-gray-500 mt-0.5">Strict enforcement checks require positive parent/guardian verification for identifying beneficiary imagery.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Simulated Mobile Device Frame (Right, size 6) -->
      <div class="lg:col-span-6 flex justify-center">
        <div class="w-full max-w-sm bg-slate-900 text-stone-900 rounded-[36px] p-4 shadow-2xl border-4 border-slate-800 relative">
          
          <!-- Mobile Screen Shell -->
          <div class="bg-[#fafafa] rounded-[28px] overflow-hidden min-h-[480px] flex flex-col justify-between border border-slate-700">
            
            <!-- Mobile status bar -->
            <div class="bg-slate-950 text-white px-5 py-2 flex items-center justify-between text-[8px] font-mono leading-none">
              <span>HART Mobile Sim</span>
              <span class="text-emerald-500 font-extrabold">● SIGNAL SECURE</span>
            </div>

            <!-- Mobile Core Screen Area -->
            <div class="p-4 flex-1 space-y-4 overflow-y-auto">
              
              <!-- Form 1: Incident Logger -->
              <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-xs space-y-2.5">
                <h4 class="text-[10px] font-black text-[#da291c] uppercase tracking-wider">Log emergency critical Incident</h4>
                
                ${state.fieldIncidentReported ? `
                  <div class="p-2 bg-emerald-50 text-emerald-800 text-[10px] font-extrabold rounded text-center">
                    ✓ Emergency Incident Dispatched to HQ!
                  </div>
                ` : `
                  <div class="space-y-2 text-[10px]">
                    <div>
                      <label class="block font-bold text-gray-500 uppercase tracking-wide mb-0.5">Incident Location District</label>
                      <input id="sim-incident-loc" type="text" class="w-full border border-gray-300 rounded p-1 text-[10px] font-bold" value="Buurhakaba Outer Sett." />
                    </div>
                    <div>
                      <label class="block font-bold text-gray-500 uppercase tracking-wide mb-0.5">Emergency Description Brief</label>
                      <textarea id="sim-incident-desc" class="w-full border border-gray-300 rounded p-1 text-[10px] h-12 resize-none" placeholder="Enter AWD spikes alerts or security transit blocks..."></textarea>
                    </div>
                    <button id="btn-sim-incident" class="w-full bg-[#da291c] text-white font-extrabold py-1.5 rounded cursor-pointer hover:bg-red-700 transition-colors uppercase tracking-wider text-[9px]">
                      Dispatch Incident Alert ➔
                    </button>
                  </div>
                `}
              </div>

              <!-- Form 2: Consent Photography -->
              <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-xs space-y-2.5">
                <h4 class="text-[10px] font-black text-[#da291c] uppercase tracking-wider">Upload Human Interest Photo</h4>

                ${state.fieldStorySubmitted ? `
                  <div class="p-2.5 bg-emerald-50 text-emerald-800 text-[10px] font-extrabold rounded text-center space-y-1">
                    <div>✓ Photograph Securely Logged!</div>
                    <div class="text-[9px] font-bold text-gray-500 italic">Consent status: GDPR SECURED</div>
                  </div>
                ` : `
                  <div class="space-y-2 text-[10px]">
                    <div class="p-2 bg-gray-55 border border-dashed border-gray-350 rounded text-center text-gray-450 leading-tight">
                      [ Simulated photo file chosen: clinic_distribution.jpg ]
                    </div>
                    
                    <div class="flex items-start space-x-1.5 bg-red-50 p-2 rounded text-[8px] border border-red-100">
                      <input id="sim-consent-chk" type="checkbox" class="mt-0.5" ${state.fieldStoryConsent ? "checked" : ""} />
                      <label for="sim-consent-chk" class="text-red-700 font-extrabold leading-tight">
                        I hereby verify that signed Parental/Guardian GDPR Written Consent has been obtained for this image.
                      </label>
                    </div>

                    <button id="btn-sim-story" class="w-full bg-slate-900 hover:bg-black text-white font-extrabold py-1.5 rounded cursor-pointer transition-colors uppercase tracking-wider text-[9px]">
                      Upload Consent Verified Photo
                    </button>
                  </div>
                `}
              </div>

            </div>

            <!-- Home screen indicator indicator -->
            <div class="bg-slate-950 p-2 text-center text-[7px] font-mono text-gray-500 tracking-widest rounded-b-[27px]">
              - CLICK SIMULATOR ACTIONS -
            </div>

          </div>

        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 5. SYSTEM DIAGNOSTIC HEALTH TAB
// -------------------------------------------------------------
function renderAdminHealthTab(state: AppState): string {
  return `
    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-xs space-y-6 font-sans">
      
      <div class="flex items-center justify-between pb-3 border-b border-gray-150">
        <div>
          <h2 class="text-base font-black text-slate-900 uppercase tracking-widest">HART Operations System Diagnostics</h2>
          <p class="text-xs text-gray-500">Real-time memory diagnostics and background synchronization registers.</p>
        </div>
        <span class="bg-emerald-50 text-emerald-800 text-xs font-black px-2.5 py-1 rounded">SYSTEM HEALTH: SECURE</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div class="p-4 bg-slate-50 border border-gray-200 rounded space-y-3">
          <h4 class="text-xs font-black text-gray-400 uppercase tracking-wider">Memory Allocation</h4>
          <div class="space-y-2">
            <div class="flex justify-between text-[11px] font-bold">
              <span>Local Storage Register Cache</span>
              <span class="font-mono text-[#da291c]">38.4 KB used</span>
            </div>
            <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div class="bg-[#da291c] h-full" style="width: 8%"></div>
            </div>
            <p class="text-[10px] text-gray-500 leading-tight">Cached structures sync dynamically across active country offices.</p>
          </div>
        </div>

        <div class="p-4 bg-slate-50 border border-gray-200 rounded space-y-3">
          <h4 class="text-xs font-black text-gray-400 uppercase tracking-wider">Sign-Off Permissions Gate</h4>
          <div class="space-y-1 text-[11px] leading-tight">
            <div class="flex justify-between py-1 border-b border-gray-150 font-medium">
              <span>Editor Access Role:</span>
              <span class="text-emerald-700 font-extrabold">Active (August)</span>
            </div>
            <div class="flex justify-between py-1 border-b border-gray-150 font-medium">
              <span>Reviewer Access Role:</span>
              <span class="text-emerald-700 font-extrabold">Active (Somalia)</span>
            </div>
            <div class="flex justify-between py-1 font-medium">
              <span>Approver Access Role:</span>
              <span class="text-emerald-700 font-extrabold">Active (Mogadishu)</span>
            </div>
          </div>
        </div>

        <div class="p-4 bg-slate-50 border border-gray-200 rounded space-y-3">
          <h4 class="text-xs font-black text-gray-400 uppercase tracking-wider">Background Sync Logs</h4>
          <div class="text-[9px] font-mono text-gray-500 space-y-1">
            <div class="text-emerald-600">[08:14:02] Sync: Cache registry matched global SitRep index.</div>
            <div class="text-emerald-600">[08:14:15] Outbreak: Surveillance alerts synced successfully.</div>
            <div class="text-blue-500">[08:15:22] Identity: Enforced strict GDPR written checklists.</div>
          </div>
        </div>

      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// EVENT BINDINGS FOR DASHBOARD
// -------------------------------------------------------------
export function bindDashboardEvents(state: AppState) {
  // 1. Tab switches
  const buttons = document.querySelectorAll("[data-dash-tab]");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeDashboardTab = btn.getAttribute("data-dash-tab") || "executive";
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  });

  // 2. Compare Mode toggle
  const compareBtn = document.getElementById("btn-compare-mode");
  if (compareBtn) {
    compareBtn.addEventListener("click", () => {
      state.compareMode = !state.compareMode;
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  }

  // 3. Save Layout Filter Layout
  const filterBtn = document.getElementById("btn-filter-saver");
  if (filterBtn) {
    filterBtn.addEventListener("click", () => {
      state.savedFiltersCount++;
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  }

  // 4. District selection (Somalia Map)
  const distButtons = document.querySelectorAll("[data-district]");
  distButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedDistrict = btn.getAttribute("data-district") || "Buurhakaba";
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  });

  // 5. Sector select pill
  const sectorButtons = document.querySelectorAll("[data-sector-select]");
  sectorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedSector = btn.getAttribute("data-sector-select") || "Health";
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  });

  // 6. Mobile Sim - Dispatch Incident
  const incidentBtn = document.getElementById("btn-sim-incident");
  if (incidentBtn) {
    incidentBtn.addEventListener("click", () => {
      state.fieldIncidentReported = true;
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  }

  // 7. Mobile Sim - Consent Story Submit
  const simConsentChk = document.getElementById("sim-consent-chk") as HTMLInputElement;
  if (simConsentChk) {
    simConsentChk.addEventListener("change", (e) => {
      state.fieldStoryConsent = (e.target as HTMLInputElement).checked;
    });
  }

  const storyBtn = document.getElementById("btn-sim-story");
  if (storyBtn) {
    storyBtn.addEventListener("click", () => {
      const consentBox = document.getElementById("sim-consent-chk") as HTMLInputElement;
      const isConsentChecked = consentBox ? consentBox.checked : state.fieldStoryConsent;
      
      if (!isConsentChecked) {
        alert("CRITICAL PERMISSION ERROR: Signed GDPR Written Consent checkbox is required to upload photographs of minor child beneficiaries.");
        return;
      }
      state.fieldStorySubmitted = true;
      const mainRender = (window as any).render || (() => {});
      mainRender();
    });
  }
}
