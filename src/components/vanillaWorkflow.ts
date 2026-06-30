import { AppState, getIcon, saveToLocal, syncActiveHrc } from "../main";
import { ReportStatus, HrcStatus, HRC, Region, Country, UserRole } from "../types";

export function renderWorkflowAndAdminView(state: AppState): string {
  const currentView = state.currentView;

  return `
    <div class="space-y-6">
      ${currentView === "completion" ? renderCompletionChecklist(state) : ""}
      ${currentView === "submission" ? renderApprovalSubmission(state) : ""}
      ${currentView === "admin_panel" ? renderAdminPanel(state) : ""}
    </div>
  `;
}

// -------------------------------------------------------------
// 1. COMPLETION CHECKLIST VIEW
// -------------------------------------------------------------
function renderCompletionChecklist(state: AppState): string {
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
  if (!activeHrc) return `<div class="bg-white p-6 rounded-xl border border-gray-200">No active HRC selected.</div>`;

  const sections = [
    { id: "context", label: "Response Context", storeKey: "contextData" },
    { id: "targets", label: "Response Targets", storeKey: "targetsData" },
    { id: "sectors", label: "Sector Updates", storeKey: "sectorData" },
    { id: "supply", label: "Supply Chain", storeKey: "supplyChainData" },
    { id: "staffing", label: "Staffing Registry", storeKey: "staffingData" },
    { id: "reach", label: "Beneficiary Reach", storeKey: "reachData" },
    { id: "coordination", label: "Cluster Coordination", storeKey: "coordinationData" },
    { id: "focal", label: "Country Focal Points", storeKey: "focalPointsData" },
    { id: "images", label: "Supporting Photographs", storeKey: "supportingImages" }
  ];

  let completedCount = 0;
  const listItems = sections.map(sec => {
    let isDone = false;
    if (sec.id === "focal") {
      isDone = state.focalPointsData[activeHrc.country]?.isComplete || false;
    } else if (sec.id === "images") {
      isDone = (state.supportingImages[activeHrc.id]?.length || 0) > 0;
    } else {
      isDone = (state as any)[sec.storeKey]?.[activeHrc.id]?.isComplete || false;
    }

    if (isDone) completedCount++;

    return `
      <div class="bg-slate-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between shadow-xs">
        <div>
          <h4 class="text-xs font-black text-slate-900">${sec.label}</h4>
          <span class="text-[10px] text-gray-500 mt-0.5 block">SitRep reporting element</span>
        </div>
        
        <div class="flex items-center space-x-3">
          ${isDone 
            ? `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded uppercase flex items-center space-x-1">
                 <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                 <span>Completed</span>
               </span>`
            : `<span class="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded uppercase flex items-center space-x-1">
                 <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                 <span>Incomplete / Draft</span>
               </span>`
          }
          <button data-goto-section="${sec.id}" class="bg-white border border-gray-300 text-stone-950 font-black text-[10px] px-2.5 py-1 rounded hover:bg-slate-50 cursor-pointer">
            Edit ➔
          </button>
        </div>
      </div>
    `;
  });

  const percent = Math.round((completedCount / sections.length) * 100);

  return `
    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-xs font-sans space-y-6">
      
      <div>
        <span class="text-[9px] font-black text-[#da291c] tracking-widest uppercase">Report Status Check</span>
        <h2 class="text-xl font-black text-slate-900">Situation Report Completion Checklist</h2>
        <p class="text-xs text-gray-500 mt-1">Review the compilation progress across all required report sections prior to signing off.</p>
      </div>

      <!-- Global progress bar -->
      <div class="p-5 bg-slate-50 border border-gray-200 rounded-lg space-y-2">
        <div class="flex justify-between items-center text-xs font-black text-stone-900 uppercase">
          <span>Overall SitRep Progress</span>
          <span>${completedCount} of ${sections.length} Sections Finalized (${percent}%)</span>
        </div>
        <div class="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
          <div class="bg-[#da291c] h-full transition-all duration-300" style="width: ${percent}%"></div>
        </div>
      </div>

      <!-- Sections Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${listItems.join("")}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 2. APPROVAL SUBMISSION VIEW
// -------------------------------------------------------------
function renderApprovalSubmission(state: AppState): string {
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);
  if (!activeHrc) return `<div class="bg-white p-6 rounded-xl border border-gray-200">No active HRC selected.</div>`;

  const flow = state.workflows[activeHrc.id] || {
    hrcId: activeHrc.id, status: ReportStatus.Draft, draftedBy: "System", draftedDate: "",
    submittedBy: "", submittedDate: "", reviewedBy: "", reviewedDate: "", approvedBy: "", approvedDate: "", comments: ""
  };

  const currentRole = state.currentUser?.role || UserRole.GeneralObserver;

  // Render multi step timeline
  const steps = [
    { key: ReportStatus.Draft, label: "1. Compilation", actor: flow.draftedBy, date: flow.draftedDate },
    { key: ReportStatus.Submitted, label: "2. Submitted", actor: flow.submittedBy, date: flow.submittedDate },
    { key: ReportStatus.Reviewed, label: "3. Endorsed", actor: flow.reviewedBy, date: flow.reviewedDate },
    { key: ReportStatus.Approved, label: "4. Approved", actor: flow.approvedBy, date: flow.approvedDate },
    { key: ReportStatus.Published, label: "5. Published", actor: flow.approvedBy, date: flow.approvedDate }
  ];

  return `
    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-xs font-sans space-y-6">
      
      <div>
        <span class="text-[9px] font-black text-[#da291c] tracking-widest uppercase">Signoff Workgroups</span>
        <h2 class="text-xl font-black text-slate-900">Report Verification & Submission Workflow</h2>
        <p class="text-xs text-gray-500 mt-1">Submit, technical-review, or finalize approvals on SitReps based on your security role permissions.</p>
      </div>

      <!-- Timeline diagram -->
      <div class="bg-slate-50 border border-gray-250 rounded-xl p-5 overflow-x-auto">
        <div class="min-w-[600px] flex justify-between items-start relative">
          <!-- Line connecting steps -->
          <div class="absolute top-5 left-10 right-10 h-1 bg-gray-200 z-0"></div>

          ${steps.map((st, i) => {
            const isCompleted = getStepWeight(flow.status) >= getStepWeight(st.key);
            return `
              <div class="flex flex-col items-center text-center space-y-2 z-10 relative px-4">
                <div class="h-10 w-10 rounded-full flex items-center justify-center font-black border text-xs shadow-sm transition-all ${
                  isCompleted 
                    ? "bg-[#da291c] border-[#da291c] text-white" 
                    : "bg-white border-gray-300 text-gray-400"
                }">
                  ${i + 1}
                </div>
                <div>
                  <h4 class="text-xs font-extrabold text-stone-900">${st.label}</h4>
                  ${st.actor 
                    ? `<span class="text-[8px] text-gray-500 block leading-tight font-bold mt-1">${st.actor}</span>
                       <span class="text-[8px] text-gray-450 block font-mono">${st.date}</span>`
                    : `<span class="text-[8px] text-gray-400 block italic mt-1">Pending</span>`
                  }
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Dynamic Action console depending on status & role -->
      <div class="p-6 border border-gray-200 rounded-xl space-y-4">
        <div class="flex items-center justify-between pb-2.5 border-b border-gray-150">
          <h4 class="text-xs font-black text-slate-900 uppercase">Operator Verification Actions</h4>
          <span class="text-[9px] font-black text-gray-400 uppercase">CURRENT STAGE: ${flow.status}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          <!-- Column 1: Info & Controls -->
          <div class="md:col-span-8 space-y-4">
            
            ${renderVerificationPrompts(flow.status, currentRole)}

            <!-- Comments Input -->
            <div class="space-y-1">
              <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider">Verification Comments / Handover Notes</label>
              <textarea id="submission-comments" class="w-full bg-white border border-gray-300 rounded p-2.5 text-xs h-20 resize-none focus:outline-none focus:ring-1 focus:ring-[#da291c]" placeholder="Add feedback, signoff comments, or technical observations...">${flow.comments || ""}</textarea>
            </div>
          </div>

          <!-- Column 2: Status Indicator and checklist -->
          <div class="md:col-span-4 bg-slate-50 p-4 border border-gray-200 rounded-lg space-y-3 flex flex-col justify-between">
            <div class="space-y-2">
              <span class="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Role Permissions Matrix</span>
              
              <div class="space-y-1.5 text-[10px]">
                <div class="flex justify-between font-bold">
                  <span>Your Logged Role:</span>
                  <span class="text-[#da291c]">${currentRole}</span>
                </div>
                <div class="h-px bg-gray-200 my-1.5"></div>
                <div class="flex items-center space-x-1.5 ${currentRole === UserRole.Editor ? "text-emerald-700 font-bold" : "text-gray-450 font-medium"}">
                  <span>●</span> <span>Editor: Can edit & Submit Drafts</span>
                </div>
                <div class="flex items-center space-x-1.5 ${currentRole === UserRole.Reviewer ? "text-emerald-700 font-bold" : "text-gray-450 font-medium"}">
                  <span>●</span> <span>Reviewer: Can review & Technical Endorse</span>
                </div>
                <div class="flex items-center space-x-1.5 ${currentRole === UserRole.Approver ? "text-emerald-700 font-bold" : "text-gray-450 font-medium"}">
                  <span>●</span> <span>Approver: Can Approve & Publish</span>
                </div>
              </div>
            </div>

            <!-- PDF exporter (Simulated) -->
            <button id="btn-export-pdf" class="w-full bg-slate-900 hover:bg-black text-white text-[10px] font-black py-2 rounded flex items-center justify-center space-x-1 cursor-pointer transition-colors uppercase tracking-wider">
              <span>${getIcon("file-down", "w-3.5 h-3.5")}</span>
              <span>Export Factsheet PDF</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  `;
}

function getStepWeight(status: ReportStatus): number {
  const weights: Record<ReportStatus, number> = {
    [ReportStatus.Draft]: 1,
    [ReportStatus.Submitted]: 2,
    [ReportStatus.Reviewed]: 3,
    [ReportStatus.Approved]: 4,
    [ReportStatus.Published]: 5
  };
  return weights[status] || 1;
}

function renderVerificationPrompts(status: ReportStatus, role: UserRole): string {
  if (status === ReportStatus.Draft) {
    if (role === UserRole.Editor || role === UserRole.Approver) {
      return `
        <div class="p-4 bg-red-50 border border-red-150 rounded space-y-2.5">
          <h4 class="text-xs font-black text-red-800 uppercase">Submit Report for Review</h4>
          <p class="text-[10px] text-red-750 font-medium leading-relaxed">As an <strong>Editor</strong>, you have finished compiling SitRep sections. Click the dispatch button below to freeze local drafts and submit the compilation for Technical Review stage.</p>
          <button id="btn-workflow-submit" class="bg-[#da291c] hover:bg-red-700 text-white font-extrabold px-4 py-2 rounded text-xs uppercase cursor-pointer transition-colors">
            Dispatch SitRep for Technical Review ➔
          </button>
        </div>
      `;
    } else {
      return `
        <div class="p-3.5 bg-gray-50 border border-gray-250 rounded text-center text-xs text-gray-500 font-medium leading-normal">
          This report is currently in <strong>Draft Compilation</strong> status. Only Editors can submit it for technical review.
        </div>
      `;
    }
  }

  if (status === ReportStatus.Submitted) {
    if (role === UserRole.Reviewer || role === UserRole.Approver) {
      return `
        <div class="p-4 bg-amber-50 border border-amber-200 rounded space-y-2.5">
          <h4 class="text-xs font-black text-amber-800 uppercase">Confirm Technical Endorsement</h4>
          <p class="text-[10px] text-amber-750 font-medium leading-relaxed">As a Technical <strong>Reviewer</strong>, verify that and gender split counters, clinic outcomes narrative, and GDPR checkboxes align. Click endorse to recommend final signoff.</p>
          <button id="btn-workflow-review" class="bg-amber-600 hover:bg-amber-700 text-white font-extrabold px-4 py-2 rounded text-xs uppercase cursor-pointer transition-colors">
            Confirm Technical Endorsement ✓
          </button>
        </div>
      `;
    } else {
      return `
        <div class="p-3.5 bg-gray-50 border border-gray-250 rounded text-center text-xs text-gray-500 font-medium leading-normal">
          This report is currently <strong>Submitted</strong>. Technical reviewers or Approvers must verify and endorse.
        </div>
      `;
    }
  }

  if (status === ReportStatus.Reviewed) {
    if (role === UserRole.Approver) {
      return `
        <div class="p-4 bg-emerald-50 border border-emerald-150 rounded space-y-2.5">
          <h4 class="text-xs font-black text-emerald-800 uppercase">Signoff & Finalize Approval</h4>
          <p class="text-[10px] text-emerald-750 font-medium leading-relaxed">As the Country Director <strong>Approver</strong>, review final technical recommendations and endorse to lock operations metrics to the global database.</p>
          <div class="flex space-x-2">
            <button id="btn-workflow-approve" class="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded text-xs uppercase cursor-pointer transition-colors">
              Signoff & Approve Report
            </button>
            <button id="btn-workflow-publish" class="bg-slate-900 hover:bg-black text-white font-extrabold px-4 py-2 rounded text-xs uppercase cursor-pointer transition-colors">
              Publish SitRep to Global database
            </button>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="p-3.5 bg-gray-50 border border-gray-250 rounded text-center text-xs text-gray-500 font-medium leading-normal">
          This report has been technically <strong>Reviewed & Endorsed</strong>. Pending Director final approval signoff.
        </div>
      `;
    }
  }

  if (status === ReportStatus.Approved) {
    if (role === UserRole.Approver) {
      return `
        <div class="p-4 bg-emerald-50 border border-emerald-150 rounded space-y-2.5">
          <h4 class="text-xs font-black text-emerald-800 uppercase">Publish SitRep</h4>
          <p class="text-[10px] text-emerald-750 font-medium leading-relaxed">Signoff complete! Click publish to distribute the report to the global Humanitarian Registry.</p>
          <button id="btn-workflow-publish-only" class="bg-slate-900 hover:bg-black text-white font-extrabold px-4 py-2 rounded text-xs uppercase cursor-pointer transition-colors">
            Publish SitRep to Global database
          </button>
        </div>
      `;
    } else {
      return `
        <div class="p-3.5 bg-gray-50 border border-gray-250 rounded text-center text-xs text-gray-500 font-medium leading-normal">
          This report has been **Approved**. Pending final publication.
        </div>
      `;
    }
  }

  // Published status
  return `
    <div class="p-4 bg-emerald-50 border border-emerald-250 rounded flex items-center space-x-3.5">
      <span class="p-2 bg-emerald-100 text-emerald-800 rounded-full shrink-0">${getIcon("check-circle", "w-7 h-7")}</span>
      <div>
        <h4 class="text-xs font-black text-emerald-850 uppercase leading-none">SitRep Published to global database!</h4>
        <p class="text-[10px] text-emerald-700 leading-relaxed font-semibold mt-1">This SitRep was successfully approved and compiled. All datasets, gender ratios, and GDPR records are securely backed to the persistent humanitarian intelligence databases.</p>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 3. ADMIN PANEL VIEW
// -------------------------------------------------------------
function renderAdminPanel(state: AppState): string {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      <!-- HRC Management list (Left, size 7) -->
      <div class="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-5">
        <div>
          <h3 class="text-base font-black text-slate-900 uppercase">HRC Command structures Management</h3>
          <p class="text-xs text-gray-500 mt-0.5">Manage active emergency structures and trigger lifecycle state transitions.</p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-[11px] font-sans">
            <thead>
              <tr class="text-[9px] text-gray-400 uppercase tracking-wider border-b border-gray-200">
                <th class="pb-2 font-black">Code</th>
                <th class="pb-2 font-black">Response Name</th>
                <th class="pb-2 font-black">Country Office</th>
                <th class="pb-2 font-black">Lifecycle</th>
                <th class="pb-2 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 text-stone-900">
              ${state.hrcs.map(h => `
                <tr>
                  <td class="py-3 font-bold">${h.code}</td>
                  <td class="py-3 font-medium">${h.name}</td>
                  <td class="py-3">${h.country}</td>
                  <td class="py-3">
                    <select data-hrc-status-change="${h.id}" class="bg-gray-50 border border-gray-250 rounded text-[10px] font-bold p-1 focus:outline-none">
                      ${Object.values(HrcStatus).map(st => `
                        <option value="${st}" ${st === h.status ? "selected" : ""}>${st}</option>
                      `).join("")}
                    </select>
                  </td>
                  <td class="py-3 text-right">
                    <button data-hrc-delete="${h.id}" class="text-red-650 hover:text-red-800 font-bold hover:underline cursor-pointer">
                      Delete
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add New HRC form (Right, size 5) -->
      <div class="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div>
          <h3 class="text-base font-black text-slate-900 uppercase">Register New HRC Command Structure</h3>
          <p class="text-xs text-gray-500 mt-0.5">Initialize a new active emergency structure registry.</p>
        </div>

        <form id="form-admin-add-hrc" class="space-y-3.5 text-xs">
          <div>
            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">HRC Identifier Code</label>
            <input id="add-hrc-code" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-bold" placeholder="e.g., AFG-FL1-26" required />
          </div>

          <div>
            <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Humanitarian Response Name</label>
            <input id="add-hrc-name" type="text" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-semibold" placeholder="e.g., Afghanistan Summer Flood Response" required />
          </div>

          <div class="grid grid-cols-2 gap-3.5">
            <div>
              <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Region</label>
              <select id="add-hrc-region" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-semibold">
                ${Object.values(Region).map(r => `<option value="${r}">${r}</option>`).join("")}
              </select>
            </div>

            <div>
              <label class="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Country Office</label>
              <select id="add-hrc-country" class="w-full bg-white border border-gray-300 rounded p-2 text-xs font-semibold">
                ${Object.values(Country).map(c => `<option value="${c}">${c}</option>`).join("")}
              </select>
            </div>
          </div>

          <button type="submit" class="w-full bg-slate-900 hover:bg-black text-white text-xs font-black py-2.5 rounded cursor-pointer transition-colors uppercase tracking-wider">
            Register command HRC
          </button>
        </form>
      </div>

      <!-- Secure Audit Trail Ledger (Col-span-12) -->
      <div class="lg:col-span-12 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="flex items-center justify-between pb-2 border-b border-gray-150">
          <div>
            <h3 class="text-base font-black text-slate-900 uppercase">HART Operations Secure audit log registry</h3>
            <p class="text-xs text-gray-500 mt-0.5">Cryptographic log index of signoffs, status transitions, and GDPR validations.</p>
          </div>
          <span class="p-1.5 bg-slate-100 text-slate-800 rounded">${getIcon("shield", "w-4 h-4")}</span>
        </div>

        <div class="max-h-64 overflow-y-auto space-y-2 border border-gray-150 rounded p-3 bg-slate-50">
          ${state.auditLogs.map(log => `
            <div class="p-2.5 bg-white border border-gray-200 rounded text-xs flex justify-between items-start gap-4">
              <div class="space-y-1">
                <div class="flex items-center space-x-2">
                  <span class="bg-red-50 text-[#da291c] text-[8px] font-black px-1.5 py-0.5 rounded uppercase font-mono">${log.action}</span>
                  <span class="text-[10px] text-slate-950 font-bold">${log.user}</span>
                </div>
                <p class="text-[10px] text-gray-650 leading-relaxed font-sans">${log.details}</p>
              </div>
              <div class="text-[9px] font-mono text-gray-400 text-right leading-none shrink-0 font-bold">
                ${log.timestamp.split("T")[0]}<br/>
                <span class="text-[8px] mt-1 block">${log.timestamp.includes("T") ? log.timestamp.split("T")[1].substring(0,5) : ""}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// EVENT BINDINGS FOR WORKFLOWS AND ADMIN
// -------------------------------------------------------------
export function bindWorkflowAndAdminEvents(state: AppState) {
  const mainRender = (window as any).render || (() => {});
  const activeHrc = state.hrcs.find(h => h.id === state.activeHrcId);

  // 1. Completion list navigation buttons
  const gotoButtons = document.querySelectorAll("[data-goto-section]");
  gotoButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.currentView = btn.getAttribute("data-goto-section") || "context";
      mainRender();
    });
  });

  // 2. Export simulated factsheet PDF
  const exportBtn = document.getElementById("btn-export-pdf");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      alert(`✓ Dynamic Factsheet Compilation complete!\n\nExporting [${activeHrc ? activeHrc.code : "SitRep"}] fact sheet metrics. Simulated PDF download has initiated successfully.`);
    });
  }

  // 3. Workflow - Submit
  const submitBtn = document.getElementById("btn-workflow-submit");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      if (!activeHrc) return;
      const comments = (document.getElementById("submission-comments") as HTMLTextAreaElement).value;
      const wf = state.workflows[activeHrc.id];
      if (wf) {
        wf.status = ReportStatus.Submitted;
        wf.submittedBy = state.currentUser?.userName || "Editor User";
        wf.submittedDate = new Date().toISOString().split("T")[0];
        wf.comments = comments;
        saveToLocal("hart_workflows", state.workflows);

        // Add to audit trail
        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: activeHrc.id,
          action: "Report Submitted",
          user: state.currentUser?.userName || "Editor User",
          timestamp: new Date().toISOString(),
          details: `Submitted August SitRep for Technical Verification review stage.`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);

        alert("✓ Report successfully submitted to technical reviewer inbox!");
        mainRender();
      }
    });
  }

  // 4. Workflow - Technical Endorsement
  const reviewBtn = document.getElementById("btn-workflow-review");
  if (reviewBtn) {
    reviewBtn.addEventListener("click", () => {
      if (!activeHrc) return;
      const comments = (document.getElementById("submission-comments") as HTMLTextAreaElement).value;
      const wf = state.workflows[activeHrc.id];
      if (wf) {
        wf.status = ReportStatus.Reviewed;
        wf.reviewedBy = state.currentUser?.userName || "Reviewer User";
        wf.reviewedDate = new Date().toISOString().split("T")[0];
        wf.comments = comments;
        saveToLocal("hart_workflows", state.workflows);

        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: activeHrc.id,
          action: "Technical Endorsement",
          user: state.currentUser?.userName || "Reviewer User",
          timestamp: new Date().toISOString(),
          details: `Confirmed technical review verification. Recommended for director approval.`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);

        alert("✓ Technical endorsement confirmed! recommended to Director approval.");
        mainRender();
      }
    });
  }

  // 5. Workflow - Signoff & Approve
  const approveBtn = document.getElementById("btn-workflow-approve");
  if (approveBtn) {
    approveBtn.addEventListener("click", () => {
      if (!activeHrc) return;
      const comments = (document.getElementById("submission-comments") as HTMLTextAreaElement).value;
      const wf = state.workflows[activeHrc.id];
      if (wf) {
        wf.status = ReportStatus.Approved;
        wf.approvedBy = state.currentUser?.userName || "Director User";
        wf.approvedDate = new Date().toISOString().split("T")[0];
        wf.comments = comments;
        saveToLocal("hart_workflows", state.workflows);

        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: activeHrc.id,
          action: "Report Approved",
          user: state.currentUser?.userName || "Director User",
          timestamp: new Date().toISOString(),
          details: `Authorized final Director signoff for August SitRep.`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);

        alert("✓ Report approved! Readiness unlocked for global publication.");
        mainRender();
      }
    });
  }

  // 6. Workflow - Publish
  const publishBtn = document.getElementById("btn-workflow-publish") || document.getElementById("btn-workflow-publish-only");
  if (publishBtn) {
    publishBtn.addEventListener("click", () => {
      if (!activeHrc) return;
      const comments = (document.getElementById("submission-comments") as HTMLTextAreaElement).value;
      const wf = state.workflows[activeHrc.id];
      if (wf) {
        wf.status = ReportStatus.Published;
        wf.approvedBy = state.currentUser?.userName || "Director User";
        wf.approvedDate = new Date().toISOString().split("T")[0];
        wf.comments = comments;
        saveToLocal("hart_workflows", state.workflows);

        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: activeHrc.id,
          action: "Report Published",
          user: state.currentUser?.userName || "Director User",
          timestamp: new Date().toISOString(),
          details: `Authorized final Director publication of August SitRep to Global Database.`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);

        alert("✓ Report published successfully to the global database registry!");
        mainRender();
      }
    });
  }

  // 7. Register HRC Form
  const addHrcForm = document.getElementById("form-admin-add-hrc");
  if (addHrcForm) {
    addHrcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = (document.getElementById("add-hrc-code") as HTMLInputElement).value;
      const name = (document.getElementById("add-hrc-name") as HTMLInputElement).value;
      const region = (document.getElementById("add-hrc-region") as HTMLSelectElement).value as Region;
      const country = (document.getElementById("add-hrc-country") as HTMLSelectElement).value as Country;

      const newId = code.toLowerCase().replace(/[^a-z0-9]/g, "-");

      const newHrc: HRC = {
        id: newId,
        code,
        name,
        country,
        region,
        status: HrcStatus.Active
      };

      state.hrcs.push(newHrc);
      saveToLocal("hart_hrcs", state.hrcs);

      // Seed default submission status workflow
      state.workflows[newHrc.id] = {
        hrcId: newHrc.id,
        status: ReportStatus.Draft,
        draftedBy: state.currentUser?.userName || "Admin User",
        draftedDate: new Date().toISOString().split("T")[0],
        submittedBy: "", submittedDate: "",
        reviewedBy: "", reviewedDate: "",
        approvedBy: "", approvedDate: "",
        comments: ""
      };
      saveToLocal("hart_workflows", state.workflows);

      // Log audit
      const newLog = {
        id: "log-" + Math.random().toString(36).substr(2, 9),
        hrcId: newHrc.id,
        action: "HRC Command Registered",
        user: state.currentUser?.userName || "Admin User",
        timestamp: new Date().toISOString(),
        details: `Registered new active HRC structure: ${newHrc.code} - ${newHrc.name}`
      };
      state.auditLogs = [newLog, ...state.auditLogs];
      saveToLocal("hart_audit_logs", state.auditLogs);

      alert(`✓ HRC registered successfully! Current active selection updated.`);
      
      state.activeHrcId = newHrc.id;
      mainRender();
    });
  }

  // 8. Delete HRC
  const deleteHrcButtons = document.querySelectorAll("[data-hrc-delete]");
  deleteHrcButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-hrc-delete")!;
      if (confirm(`Are you sure you want to delete HRC structure: ${id}? This is irreversible.`)) {
        state.hrcs = state.hrcs.filter(h => h.id !== id);
        saveToLocal("hart_hrcs", state.hrcs);
        
        syncActiveHrc();
        mainRender();
      }
    });
  });

  // 9. Status transition dropdown select change
  const statusSelects = document.querySelectorAll("[data-hrc-status-change]");
  statusSelects.forEach(sel => {
    sel.addEventListener("change", (e) => {
      const id = sel.getAttribute("data-hrc-status-change")!;
      const status = (e.target as HTMLSelectElement).value as HrcStatus;

      state.hrcs = state.hrcs.map(h => h.id === id ? { ...h, status } : h);
      saveToLocal("hart_hrcs", state.hrcs);

      const hrc = state.hrcs.find(h => h.id === id);
      if (hrc) {
        const newLog = {
          id: "log-" + Math.random().toString(36).substr(2, 9),
          hrcId: id,
          action: "HRC Transitioned",
          user: state.currentUser?.userName || "CurrentUser",
          timestamp: new Date().toISOString(),
          details: `Transitioned command status of ${hrc.code} to lifecycle: ${status}`
        };
        state.auditLogs = [newLog, ...state.auditLogs];
        saveToLocal("hart_audit_logs", state.auditLogs);
      }

      alert(`✓ HRC lifecycle transitioned to: ${status}`);
      mainRender();
    });
  });
}
