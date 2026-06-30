import { AppState, getIcon, saveToLocal } from "../main";
import { HRC, Region, Country } from "../types";

export function renderSectionView(state: AppState, activeHrc: HRC): string {
  const currentView = state.currentView;

  return `
    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-xs font-sans space-y-6">
      
      <!-- Section Title banner -->
      <div class="flex items-center justify-between pb-3.5 border-b border-gray-150">
        <div>
          <span class="text-[9px] font-black text-[#da291c] tracking-widest uppercase">Active SitRep Module</span>
          <h2 class="text-xl font-black text-slate-900 uppercase">
            ${currentView.replace(/_/g, " ")} Details
          </h2>
          <p class="text-[11px] text-gray-500 mt-0.5">
            Command Structure: <strong>[${activeHrc.code}] ${activeHrc.name}</strong> (${activeHrc.status})
          </p>
        </div>
        <div class="bg-red-50 text-[#da291c] text-[10px] font-bold px-3 py-1 rounded uppercase flex items-center space-x-1.5">
          <span class="h-2 w-2 bg-[#da291c] rounded-full animate-pulse"></span>
          <span>Database Linked</span>
        </div>
      </div>

      <!-- Actual Section Form -->
      <div>
        ${currentView === "context" ? renderContextForm(state, activeHrc) : ""}
        ${currentView === "targets" ? renderTargetsForm(state, activeHrc) : ""}
        ${currentView === "sectors" ? renderSectorsForm(state, activeHrc) : ""}
        ${currentView === "supply" ? renderSupplyForm(state, activeHrc) : ""}
        ${currentView === "staffing" ? renderStaffingForm(state, activeHrc) : ""}
        ${currentView === "reach" ? renderReachForm(state, activeHrc) : ""}
        ${currentView === "coordination" ? renderCoordinationForm(state, activeHrc) : ""}
        ${currentView === "focal" ? renderFocalForm(state, activeHrc) : ""}
        ${currentView === "images" ? renderImagesForm(state, activeHrc) : ""}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// NATIVE SECTION FORM BUILDERS
// -------------------------------------------------------------

// 1. RESPONSE CONTEXT
function renderContextForm(state: AppState, hrc: HRC): string {
  const entry = state.contextData[hrc.id] || { responseUpdate: "", internalUpdates: "", isComplete: false };
  return `
    <form id="form-section-context" class="space-y-5">
      <div>
        <label class="block text-xs font-black text-slate-900 uppercase tracking-wider mb-1.5">
          Public-Facing Situation Report Narrative (External Update)
        </label>
        <span class="text-[10px] text-gray-400 block mb-2 leading-normal">
          Provide a comprehensive operational summary of ongoing emergency response tasks, population needs, healthcare provision, and beneficiary satisfaction levels.
        </span>
        <textarea id="context-public" class="w-full bg-white border border-gray-300 rounded p-3 text-xs text-stone-950 font-medium h-28 focus:outline-none focus:ring-1 focus:ring-[#da291c]">${entry.responseUpdate || ""}</textarea>
      </div>

      <div>
        <label class="block text-xs font-black text-slate-900 uppercase tracking-wider mb-1.5">
          Internal Operations Update (Confidential briefing)
        </label>
        <span class="text-[10px] text-gray-400 block mb-2 leading-normal">
          Highlight key logistics restrictions, supply deficits, critical security threats, fleet clearances, and funding bottlenecks for internal staff viewing.
        </span>
        <textarea id="context-internal" class="w-full bg-white border border-gray-300 rounded p-3 text-xs text-stone-950 font-medium h-24 focus:outline-none focus:ring-1 focus:ring-[#da291c]">${entry.internalUpdates || ""}</textarea>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 2. RESPONSE TARGETS
function renderTargetsForm(state: AppState, hrc: HRC): string {
  const entry = state.targetsData[hrc.id] || { 
    totalAffected: 125000, affectedChildren: 68000, targetReach: 45000, targetChildrenReach: 24000,
    fundingTarget: 8500000, fundingSecured: 5200000, spendToDate: 3100000, crisisModifier: 0, isComplete: false 
  };

  const fundingGap = Math.max(0, entry.fundingTarget - entry.fundingSecured);
  const gapPercent = entry.fundingTarget > 0 ? Math.round((fundingGap / entry.fundingTarget) * 100) : 0;
  const burnPercent = entry.fundingSecured > 0 ? Math.round((entry.spendToDate / entry.fundingSecured) * 100) : 0;

  return `
    <form id="form-section-targets" class="space-y-5">
      
      <!-- Main targets Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Total Population Affected</label>
          <input id="target-affected" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.totalAffected}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Affected Children (Estimated)</label>
          <input id="target-affected-children" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.affectedChildren}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Overall Target Reach Goal</label>
          <input id="target-reach" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.targetReach}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Target Children Reach Goal</label>
          <input id="target-children-reach" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.targetChildrenReach}" />
        </div>
      </div>

      <!-- Financial Targets Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-150">
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Overall Funding Target ($)</label>
          <input id="target-funding" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.fundingTarget}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Secured Funding ($)</label>
          <input id="target-secured" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.fundingSecured}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Spend To Date ($)</label>
          <input id="target-spend" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.spendToDate}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Crisis Modifier Allocation ($)</label>
          <input id="target-crisis" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.crisisModifier}" />
        </div>
      </div>

      <!-- Live Calculations Display -->
      <div class="p-4 bg-slate-50 border border-gray-200 rounded grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
        <div>
          <span class="text-[9px] font-black text-gray-400 uppercase">Calculated Funding Gap</span>
          <h4 id="calc-gap" class="text-base font-black text-red-650 font-mono mt-0.5">$${fundingGap.toLocaleString()}</h4>
        </div>
        <div>
          <span class="text-[9px] font-black text-gray-400 uppercase">Percentage Funding Gap</span>
          <h4 id="calc-gap-pct" class="text-base font-black text-red-650 font-mono mt-0.5">${gapPercent}% Gap</h4>
        </div>
        <div class="col-span-2 md:col-span-1">
          <span class="text-[9px] font-black text-gray-400 uppercase">Spend vs Secured Burn Ratio</span>
          <h4 id="calc-burn" class="text-base font-black text-emerald-700 font-mono mt-0.5">${burnPercent}% Utilized</h4>
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 3. SECTOR UPDATES
function renderSectorsForm(state: AppState, hrc: HRC): string {
  const entry = state.sectorData[hrc.id] || { updates: {}, isComplete: false };
  const sectors = [
    { name: "Health", hint: "Outbreak stats, clinical consultations volume, mobile team status." },
    { name: "Nutrition", hint: "SAM screening count, therapeutic food kits distribution." },
    { name: "WASH", hint: "Water trucking volume, communal latrines, hygiene kit delivery." },
    { name: "Food Security & Livelihood", hint: "Emergency cash distribution, market recovery support." },
    { name: "Shelter", hint: "Winterized tents repair, construction kits dissemination." },
    { name: "Child Protection", hint: "Child-friendly safe spaces, unaccompanied minors registrations." },
    { name: "Education", hint: "Temporary classrooms rehabilitation, school-in-a-box distributions." },
    { name: "MEAL", hint: "Verification visits audits, community telephone logs feedback." }
  ];

  return `
    <form id="form-section-sectors" class="space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${sectors.map(sec => `
          <div class="bg-slate-50 p-4 border border-gray-200 rounded space-y-1.5">
            <label class="block text-[11px] font-black text-slate-900 uppercase tracking-wide">
              ${sec.name} Updates
            </label>
            <span class="text-[9px] text-gray-400 block">${sec.hint}</span>
            <textarea data-sector-input="${sec.name}" class="w-full bg-white border border-gray-300 rounded p-2 text-xs h-20 focus:outline-none focus:ring-1 focus:ring-[#da291c]">${entry.updates[sec.name] || ""}</textarea>
          </div>
        `).join("")}
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 4. SUPPLY CHAIN
function renderSupplyForm(state: AppState, hrc: HRC): string {
  const entry = state.supplyChainData[hrc.id] || { prePositionedUsed: false, isComplete: false };
  return `
    <form id="form-section-supply" class="space-y-5">
      <div class="p-4 bg-slate-50 border border-gray-200 rounded space-y-3">
        <h4 class="text-xs font-black text-slate-900 uppercase tracking-wide mb-1">Pre-Positioned stocks utilization</h4>
        
        <div class="flex items-start space-x-2 bg-white p-3 border border-gray-200 rounded">
          <input id="supply-pre" type="checkbox" class="mt-0.5" ${entry.prePositionedUsed ? "checked" : ""} />
          <div>
            <label for="supply-pre" class="text-xs font-bold text-stone-950 block">Yes, pre-positioned emergency stocks were dispatched</label>
            <span class="text-[10px] text-gray-400">Marking this checkbox registers that stockpiled primary relief items in regional warehouses were prioritized to expedite response.</span>
          </div>
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 5. STAFFING REGISTRY
function renderStaffingForm(state: AppState, hrc: HRC): string {
  const entry = state.staffingData[hrc.id] || { nationalStaff: 0, internationalStaff: 0, trackerUrl: "", isComplete: false };
  return `
    <form id="form-section-staffing" class="space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">National Staff Count</label>
          <input id="staff-national" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.nationalStaff}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">International Staff Count</label>
          <input id="staff-international" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.internationalStaff}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Staffing Tracker Tracker URL</label>
          <input id="staff-tracker" type="url" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" placeholder="e.g., https://tracker.savethechildren.net" value="${entry.trackerUrl || ""}" />
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 6. BENEFICIARY REACH
function renderReachForm(state: AppState, hrc: HRC): string {
  const entry = state.reachData[hrc.id] || { boys: 0, girls: 0, men: 0, women: 0, isOverlap: false, isComplete: false };
  const total = entry.boys + entry.girls + entry.men + entry.women;
  const childRatio = total > 0 ? Math.round(((entry.boys + entry.girls) / total) * 100) : 0;

  return `
    <form id="form-section-reach" class="space-y-5">
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Supported Boys</label>
          <input id="reach-boys" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.boys}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Supported Girls</label>
          <input id="reach-girls" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.girls}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Supported Adult Men</label>
          <input id="reach-men" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.men}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Supported Adult Women</label>
          <input id="reach-women" type="number" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.women}" />
        </div>
      </div>

      <div class="p-4 bg-slate-50 border border-gray-200 rounded flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-[9px] font-black text-gray-400 uppercase">Total Sum Reach Reached</span>
          <h4 id="calc-reach-total" class="text-base font-black text-slate-900 font-mono mt-0.5">${total.toLocaleString()}</h4>
        </div>
        <div>
          <span class="text-[9px] font-black text-gray-400 uppercase">Child beneficiary ratio</span>
          <h4 id="calc-reach-ratio" class="text-base font-black text-[#da291c] font-mono mt-0.5">${childRatio}% Children supported</h4>
        </div>
        <div class="flex items-start space-x-2 bg-white p-2 border border-gray-200 rounded max-w-sm">
          <input id="reach-overlap" type="checkbox" class="mt-0.5" ${entry.isOverlap ? "checked" : ""} />
          <div>
            <label for="reach-overlap" class="text-[10px] font-bold text-stone-950 block">Double-counting checklist complete</label>
            <span class="text-[8px] text-gray-400">Verifying that calculations avoid double-counting overlapping beneficiaries across Health and Nutrition clinics.</span>
          </div>
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 7. CLUSTER COORDINATION
function renderCoordinationForm(state: AppState, hrc: HRC): string {
  const entry = state.coordinationData[hrc.id] || {
    workingWithLnas: false, representedOnHct: false, educationClusterActivated: false,
    staffInPlace: false, coLeadsCluster: false, staffTimePercentage: 0, isComplete: false
  };

  return `
    <form id="form-section-coordination" class="space-y-5">
      
      <div class="p-4 bg-slate-50 border border-gray-200 rounded space-y-3.5">
        <h4 class="text-xs font-black text-slate-900 uppercase tracking-wide">Joint Engagement Matrix</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          <div class="flex items-start space-x-2 bg-white p-3 border border-gray-150 rounded">
            <input id="coord-lnas" type="checkbox" class="mt-0.5" ${entry.workingWithLnas ? "checked" : ""} />
            <div>
              <label for="coord-lnas" class="text-xs font-bold text-stone-950">Partnership with Local National Actors (LNAs)</label>
              <span class="text-[9px] text-gray-400 block mt-0.5">Actively working with and funding local civil society groups.</span>
            </div>
          </div>

          <div class="flex items-start space-x-2 bg-white p-3 border border-gray-150 rounded">
            <input id="coord-hct" type="checkbox" class="mt-0.5" ${entry.representedOnHct ? "checked" : ""} />
            <div>
              <label for="coord-hct" class="text-xs font-bold text-stone-950">Represented on Humanitarian Country Team (HCT)</label>
              <span class="text-[9px] text-gray-400 block mt-0.5">Save the Children represented on high level coordination boards.</span>
            </div>
          </div>

          <div class="flex items-start space-x-2 bg-white p-3 border border-gray-150 rounded">
            <input id="coord-edu" type="checkbox" class="mt-0.5" ${entry.educationClusterActivated ? "checked" : ""} />
            <div>
              <label for="coord-edu" class="text-xs font-bold text-stone-950">Education Cluster Activated</label>
              <span class="text-[9px] text-gray-400 block mt-0.5">Education emergency coordination is active inside the country.</span>
            </div>
          </div>

          <div class="flex items-start space-x-2 bg-white p-3 border border-gray-150 rounded">
            <input id="coord-staff" type="checkbox" class="mt-0.5" ${entry.staffInPlace ? "checked" : ""} />
            <div>
              <label for="coord-staff" class="text-xs font-bold text-stone-950">Dedicated Coordination Staff In Place</label>
              <span class="text-[9px] text-gray-400 block mt-0.5">Coordination experts on site managing cluster activities.</span>
            </div>
          </div>

        </div>

        <div class="pt-4 border-t border-gray-250">
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Percentage Coordination Staff Time Allocated (%)</label>
          <input id="coord-time" type="number" class="w-32 bg-white border border-gray-300 rounded p-2 text-xs font-bold" value="${entry.staffTimePercentage}" min="0" max="100" />
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 8. COUNTRY FOCAL POINTS
function renderFocalForm(state: AppState, hrc: HRC): string {
  const entry = state.focalPointsData[hrc.country] || {
    deputyLead: "", deputyLeadPdq: "", operationsLead: "", healthLead: "",
    nutritionLead: "", washLead: "", shelterLead: "", educationLead: "", isComplete: false
  };

  return `
    <form id="form-section-focal" class="space-y-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Deputy Country Director (Operations Lead)</label>
          <input id="focal-deputy" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.deputyLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Deputy Director (Program Design & Quality PDQ)</label>
          <input id="focal-deputy-pdq" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.deputyLeadPdq || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Operations Humanitarian Director</label>
          <input id="focal-operations" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.operationsLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Health Sector Focal Point</label>
          <input id="focal-health" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.healthLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Nutrition Technical Advisor</label>
          <input id="focal-nutrition" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.nutritionLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">WASH Sector Specialist</label>
          <input id="focal-wash" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.washLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Shelter / NFI Technical Advisor</label>
          <input id="focal-shelter" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.shelterLead || ""}" />
        </div>
        <div>
          <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Education In Emergency Advisor</label>
          <input id="focal-education" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" value="${entry.educationLead || ""}" />
        </div>
      </div>

      ${renderCommonCheckboxes(entry.isComplete)}
    </form>
  `;
}

// 9. SUPPORTING PHOTOGRAPHS
function renderImagesForm(state: AppState, hrc: HRC): string {
  const images = state.supportingImages[hrc.id] || [];
  
  // Simulated Photograph presets
  const photoPresets = [
    { name: "Water bladder distribution clinic.jpg", gradient: "from-blue-600 via-sky-500 to-indigo-700" },
    { name: "Emergency thermal blankets distribution herat.jpg", gradient: "from-amber-500 via-orange-450 to-red-600" },
    { name: "Nutrition screening supplementary tent.jpg", gradient: "from-emerald-600 via-green-500 to-teal-700" },
    { name: "Child safe friendly temporary school.jpg", gradient: "from-pink-500 via-rose-450 to-purple-600" }
  ];

  return `
    <div class="space-y-6">
      
      <!-- Photo Logger Form -->
      <form id="form-section-images" class="p-4 bg-slate-50 border border-gray-200 rounded space-y-4">
        <h4 class="text-xs font-black text-slate-900 uppercase tracking-wide">Register New Photograph Attachment</h4>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">1. Select Simulated Photograph</label>
            <select id="image-preset" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-semibold">
              ${photoPresets.map((p, i) => `
                <option value="${i}">${p.name}</option>
              `).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">2. Document Caption Brief</label>
            <input id="image-caption" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-medium" placeholder="Describe supported community, location, and date..." />
          </div>
        </div>

        <div class="flex items-start space-x-2 bg-red-50 p-3.5 border border-red-150 rounded">
          <input id="image-consent" type="checkbox" class="mt-0.5" />
          <div>
            <label for="image-consent" class="text-xs font-black text-red-700 block">
              GDPR written consent secured from parents/guardians
            </label>
            <span class="text-[10px] text-red-600 block mt-0.5 font-medium">
              CRITICAL REQUIREMENT: I verify that standard signed Save the Children Parental Release Forms are securely archived locally for all child beneficiaries visible in this photograph.
            </span>
          </div>
        </div>

        <button type="submit" class="bg-slate-900 hover:bg-black text-white text-xs font-extrabold px-5 py-2.5 rounded cursor-pointer transition-colors flex items-center space-x-2">
          <span>${getIcon("plus", "w-4 h-4")}</span>
          <span>Attach Verified Photo</span>
        </button>
      </form>

      <!-- Attached Gallery -->
      <div class="space-y-3">
        <h4 class="text-xs font-black text-slate-900 uppercase tracking-wide">Secure Photographic gallery (${images.length} photos)</h4>

        ${images.length === 0 ? `
          <div class="p-8 border border-dashed border-gray-300 rounded text-center text-xs text-gray-400">
            No attached photographs recorded. Attach a simulated photo above.
          </div>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${images.map(img => `
              <div class="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col justify-between shadow-xs">
                <!-- Image simulation block -->
                <div class="h-32 bg-gradient-to-br ${img.dataUrl} relative flex items-center justify-center p-3 text-center">
                  <span class="text-xs font-black text-white/90 drop-shadow-md truncate max-w-full">${img.name}</span>
                  
                  <div class="absolute top-2.5 right-2.5 flex flex-col items-end space-y-1">
                    <span class="text-[8px] text-white bg-red-600 font-bold px-1.5 py-0.5 rounded uppercase">
                      VERIFIED
                    </span>
                    ${img.hasConsent ? `
                      <span class="text-[8px] text-emerald-800 bg-emerald-50 font-extrabold px-1.5 py-0.5 rounded border border-emerald-250 shadow-sm flex items-center space-x-1">
                        <span class="h-1 w-1 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>GDPR Consent Verified ✓</span>
                      </span>
                    ` : ""}
                  </div>
                </div>

                <div class="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                  <p class="text-xs text-gray-700 italic font-medium leading-relaxed">
                    "${img.caption || "No caption added."}"
                  </p>
                  
                  <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
                    <div class="text-[9px] text-gray-400 font-bold">
                      Attached by: ${img.uploadedBy} on ${img.uploadedAt}
                    </div>
                    <button data-delete-img="${img.id}" class="text-red-650 hover:text-red-800 text-[10px] font-black uppercase cursor-pointer flex items-center space-x-0.5">
                      <span>${getIcon("trash-2", "w-3 h-3")}</span>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        `}
      </div>

    </div>
  `;
}

// Common checkbox and save layout
function renderCommonCheckboxes(isComplete: boolean): string {
  return `
    <div class="pt-5 border-t border-gray-150 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center space-x-2 bg-slate-50 border border-gray-250 rounded p-2.5 max-w-md">
        <input id="section-complete-chk" type="checkbox" class="mt-0.5" ${isComplete ? "checked" : ""} />
        <div>
          <label for="section-complete-chk" class="text-xs font-black text-slate-900">Mark this section complete</label>
          <span class="text-[10px] text-gray-500 block leading-snug">Completing this section updates the SitRep Progress Checklist, signaling readiness for technical reviewer verification.</span>
        </div>
      </div>

      <button type="submit" class="bg-[#da291c] hover:bg-red-700 text-white text-xs font-black px-6 py-3 rounded cursor-pointer transition-colors shadow-md uppercase tracking-wider">
        Save Section Progress
      </button>
    </div>
  `;
}

// -------------------------------------------------------------
// EVENT BINDINGS FOR SECTIONS
// -------------------------------------------------------------
export function bindSectionEvents(state: AppState, hrc: HRC) {
  const view = state.currentView;
  const mainRender = (window as any).render || (() => {});

  // General Save Action Form listener
  const form = document.querySelector(`form[id^="form-section-"]`);
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const completeBox = document.getElementById("section-complete-chk") as HTMLInputElement;
      const isComplete = completeBox ? completeBox.checked : false;

      const userName = state.currentUser?.userName || "Admin User";
      const dateStr = new Date().toISOString().split("T")[0];

      // Handle specific saves
      if (view === "context") {
        const publicVal = (document.getElementById("context-public") as HTMLTextAreaElement).value;
        const internalVal = (document.getElementById("context-internal") as HTMLTextAreaElement).value;
        state.contextData[hrc.id] = {
          hrcId: hrc.id,
          responseUpdate: publicVal,
          internalUpdates: internalVal,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_context", state.contextData);
      } 
      
      else if (view === "targets") {
        const affected = parseInt((document.getElementById("target-affected") as HTMLInputElement).value) || 0;
        const affectedCh = parseInt((document.getElementById("target-affected-children") as HTMLInputElement).value) || 0;
        const reach = parseInt((document.getElementById("target-reach") as HTMLInputElement).value) || 0;
        const reachCh = parseInt((document.getElementById("target-children-reach") as HTMLInputElement).value) || 0;
        
        const funding = parseInt((document.getElementById("target-funding") as HTMLInputElement).value) || 0;
        const secured = parseInt((document.getElementById("target-secured") as HTMLInputElement).value) || 0;
        const spend = parseInt((document.getElementById("target-spend") as HTMLInputElement).value) || 0;
        const crisis = parseInt((document.getElementById("target-crisis") as HTMLInputElement).value) || 0;

        state.targetsData[hrc.id] = {
          hrcId: hrc.id,
          totalAffected: affected,
          affectedChildren: affectedCh,
          targetReach: reach,
          targetChildrenReach: reachCh,
          fundingTarget: funding,
          fundingSecured: secured,
          spendToDate: spend,
          crisisModifier: crisis,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_targets", state.targetsData);
      } 
      
      else if (view === "sectors") {
        const textareas = document.querySelectorAll("[data-sector-input]");
        const updates: Record<string, string> = {};
        textareas.forEach(ta => {
          const secName = ta.getAttribute("data-sector-input")!;
          updates[secName] = (ta as HTMLTextAreaElement).value;
        });

        state.sectorData[hrc.id] = {
          hrcId: hrc.id,
          updates,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_sectors", state.sectorData);
      } 
      
      else if (view === "supply") {
        const preUsed = (document.getElementById("supply-pre") as HTMLInputElement).checked;
        state.supplyChainData[hrc.id] = {
          hrcId: hrc.id,
          prePositionedUsed: preUsed,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_supply", state.supplyChainData);
      } 
      
      else if (view === "staffing") {
        const national = parseInt((document.getElementById("staff-national") as HTMLInputElement).value) || 0;
        const international = parseInt((document.getElementById("staff-international") as HTMLInputElement).value) || 0;
        const tracker = (document.getElementById("staff-tracker") as HTMLInputElement).value;

        state.staffingData[hrc.id] = {
          hrcId: hrc.id,
          nationalStaff: national,
          internationalStaff: international,
          trackerUrl: tracker,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_staff", state.staffingData);
      } 
      
      else if (view === "reach") {
        const boys = parseInt((document.getElementById("reach-boys") as HTMLInputElement).value) || 0;
        const girls = parseInt((document.getElementById("reach-girls") as HTMLInputElement).value) || 0;
        const men = parseInt((document.getElementById("reach-men") as HTMLInputElement).value) || 0;
        const women = parseInt((document.getElementById("reach-women") as HTMLInputElement).value) || 0;
        const isOverlap = (document.getElementById("reach-overlap") as HTMLInputElement).checked;

        state.reachData[hrc.id] = {
          hrcId: hrc.id,
          boys, girls, men, women,
          isOverlap,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_reach", state.reachData);
      } 
      
      else if (view === "coordination") {
        const workingWithLnas = (document.getElementById("coord-lnas") as HTMLInputElement).checked;
        const representedOnHct = (document.getElementById("coord-hct") as HTMLInputElement).checked;
        const educationClusterActivated = (document.getElementById("coord-edu") as HTMLInputElement).checked;
        const staffInPlace = (document.getElementById("coord-staff") as HTMLInputElement).checked;
        const percentage = parseInt((document.getElementById("coord-time") as HTMLInputElement).value) || 0;

        state.coordinationData[hrc.id] = {
          hrcId: hrc.id,
          workingWithLnas,
          representedOnHct,
          educationClusterActivated,
          staffInPlace,
          coLeadsCluster: entryCoordCoLeads(state, hrc.id),
          staffTimePercentage: percentage,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_coordination", state.coordinationData);
      } 
      
      else if (view === "focal") {
        const deputy = (document.getElementById("focal-deputy") as HTMLInputElement).value;
        const deputyPdq = (document.getElementById("focal-deputy-pdq") as HTMLInputElement).value;
        const operations = (document.getElementById("focal-operations") as HTMLInputElement).value;
        const health = (document.getElementById("focal-health") as HTMLInputElement).value;
        const nutrition = (document.getElementById("focal-nutrition") as HTMLInputElement).value;
        const wash = (document.getElementById("focal-wash") as HTMLInputElement).value;
        const shelter = (document.getElementById("focal-shelter") as HTMLInputElement).value;
        const education = (document.getElementById("focal-education") as HTMLInputElement).value;

        state.focalPointsData[hrc.country] = {
          country: hrc.country,
          deputyLead: deputy,
          deputyLeadPdq: deputyPdq,
          operationsLead: operations,
          healthLead: health,
          nutritionLead: nutrition,
          washLead: wash,
          shelterLead: shelter,
          educationLead: education,
          isComplete,
          updatedBy: userName,
          updatedAt: dateStr
        };
        saveToLocal("hart_focal_points", state.focalPointsData);
      } 
      
      else if (view === "images") {
        // Form attachment logic is separated below
        return;
      }

      alert("✓ Section changes saved securely to HART local database cache!");
      mainRender();
    });
  }

  // Live calculations for targets form
  if (view === "targets") {
    const affected = document.getElementById("target-affected") as HTMLInputElement;
    const securedInput = document.getElementById("target-secured") as HTMLInputElement;
    const fundingInput = document.getElementById("target-funding") as HTMLInputElement;
    const spendInput = document.getElementById("target-spend") as HTMLInputElement;

    const runCalc = () => {
      const secured = parseInt(securedInput.value) || 0;
      const funding = parseInt(fundingInput.value) || 0;
      const spend = parseInt(spendInput.value) || 0;

      const gap = Math.max(0, funding - secured);
      const gapPct = funding > 0 ? Math.round((gap / funding) * 100) : 0;
      const burn = secured > 0 ? Math.round((spend / secured) * 100) : 0;

      const calcGapEl = document.getElementById("calc-gap");
      const calcGapPctEl = document.getElementById("calc-gap-pct");
      const calcBurnEl = document.getElementById("calc-burn");

      if (calcGapEl) calcGapEl.textContent = `$${gap.toLocaleString()}`;
      if (calcGapPctEl) calcGapPctEl.textContent = `${gapPct}% Gap`;
      if (calcBurnEl) calcBurnEl.textContent = `${burn}% Utilized`;
    };

    if (securedInput) securedInput.addEventListener("input", runCalc);
    if (fundingInput) fundingInput.addEventListener("input", runCalc);
    if (spendInput) spendInput.addEventListener("input", runCalc);
  }

  // Live total reach calculation
  if (view === "reach") {
    const boysInput = document.getElementById("reach-boys") as HTMLInputElement;
    const girlsInput = document.getElementById("reach-girls") as HTMLInputElement;
    const menInput = document.getElementById("reach-men") as HTMLInputElement;
    const womenInput = document.getElementById("reach-women") as HTMLInputElement;

    const runReachCalc = () => {
      const boys = parseInt(boysInput.value) || 0;
      const girls = parseInt(girlsInput.value) || 0;
      const men = parseInt(menInput.value) || 0;
      const women = parseInt(womenInput.value) || 0;

      const total = boys + girls + men + women;
      const ratio = total > 0 ? Math.round(((boys + girls) / total) * 100) : 0;

      const calcTotal = document.getElementById("calc-reach-total");
      const calcRatio = document.getElementById("calc-reach-ratio");

      if (calcTotal) calcTotal.textContent = total.toLocaleString();
      if (calcRatio) calcRatio.textContent = `${ratio}% Children supported`;
    };

    if (boysInput) boysInput.addEventListener("input", runReachCalc);
    if (girlsInput) girlsInput.addEventListener("input", runReachCalc);
    if (menInput) menInput.addEventListener("input", runReachCalc);
    if (womenInput) womenInput.addEventListener("input", runReachCalc);
  }

  // Attach verified photo
  if (view === "images") {
    const photoForm = document.getElementById("form-section-images");
    if (photoForm) {
      photoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const consentBox = document.getElementById("image-consent") as HTMLInputElement;
        const captionInput = document.getElementById("image-caption") as HTMLInputElement;
        const presetSelect = document.getElementById("image-preset") as HTMLSelectElement;

        if (!consentBox.checked) {
          alert("CRITICAL LEGAL ERROR: Signed GDPR Written Release Consent form verification checklist must be ticked to register minor child photographs.");
          return;
        }

        const presets = [
          { name: "Water bladder distribution clinic.jpg", gradient: "from-blue-600 via-sky-500 to-indigo-700" },
          { name: "Emergency thermal blankets distribution herat.jpg", gradient: "from-amber-500 via-orange-450 to-red-600" },
          { name: "Nutrition screening supplementary tent.jpg", gradient: "from-emerald-600 via-green-500 to-teal-700" },
          { name: "Child safe friendly temporary school.jpg", gradient: "from-pink-500 via-rose-450 to-purple-600" }
        ];

        const preset = presets[parseInt(presetSelect.value)] || presets[0];

        const newImage = {
          id: "img-" + Math.random().toString(36).substr(2, 9),
          hrcId: hrc.id,
          name: preset.name,
          dataUrl: preset.gradient,
          caption: captionInput.value || "Emergency humanitarian relief activities.",
          uploadedBy: state.currentUser?.userName || "Admin User",
          uploadedAt: new Date().toISOString().split("T")[0],
          hasConsent: true
        };

        const existing = state.supportingImages[hrc.id] || [];
        state.supportingImages[hrc.id] = [...existing, newImage];
        saveToLocal("hart_images", state.supportingImages);

        // Add to audit trail
        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: hrc.id,
          action: "Photograph Attached",
          user: state.currentUser?.userName || "Admin User",
          timestamp: new Date().toISOString(),
          details: `Attached photograph: ${preset.name}. Capt: "${captionInput.value}". GDPR consent secured.`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);

        alert("✓ Photo attached successfully! Consent verification registered.");
        mainRender();
      });
    }

    // Delete photo listener
    const deleteImgButtons = document.querySelectorAll("[data-delete-img]");
    deleteImgButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-img")!;
        const existing = state.supportingImages[hrc.id] || [];
        state.supportingImages[hrc.id] = existing.filter(img => img.id !== id);
        saveToLocal("hart_images", state.supportingImages);
        mainRender();
      });
    });
  }
}

// Small helper for coLeads fallback
function entryCoordCoLeads(state: AppState, hrcId: string): boolean {
  return state.coordinationData[hrcId]?.coLeadsCluster || false;
}
