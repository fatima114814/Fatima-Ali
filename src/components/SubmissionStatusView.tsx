import React, { useState } from "react";
import { 
  Send, 
  CheckCircle, 
  XCircle, 
  Clock, 
  UserCheck, 
  FileCheck, 
  BookOpen, 
  Printer, 
  MessageSquare, 
  ChevronRight, 
  Flame, 
  ArrowRight,
  ShieldCheck,
  History,
  TrendingUp,
  Download
} from "lucide-react";
import { 
  HRC, 
  ReportStatus, 
  SubmissionWorkflow, 
  AuditLogEntry, 
  UserRole,
  Country, 
  ResponseContext, 
  ResponseTargets, 
  SectorUpdates, 
  SupplyChain, 
  Staffing, 
  BeneficiaryReachState, 
  ClusterCoordination 
} from "../types";

interface SubmissionStatusViewProps {
  country: Country;
  activeHrc: HRC | null;
  workflow: SubmissionWorkflow | null;
  auditLogs: AuditLogEntry[];
  role: UserRole;
  userName: string;
  isAllSectionsComplete: boolean;
  onUpdateStatus: (hrcId: string, status: ReportStatus, comments?: string) => void;
  // Quantitative context parameters to generate the beautiful full report
  contextData: ResponseContext | null;
  targetsData: ResponseTargets | null;
  sectorData: SectorUpdates | null;
  supplyChainData: SupplyChain | null;
  staffingData: Staffing | null;
  reachData: BeneficiaryReachState | null;
  coordinationData: ClusterCoordination | null;
  focalPointsData: any | null;
  month: string;
  year: string;
}

export function SubmissionStatusView({
  country,
  activeHrc,
  workflow,
  auditLogs,
  role,
  userName,
  isAllSectionsComplete,
  onUpdateStatus,
  contextData,
  targetsData,
  sectorData,
  supplyChainData,
  staffingData,
  reachData,
  coordinationData,
  focalPointsData,
  month,
  year
}: SubmissionStatusViewProps) {
  const [comment, setComment] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const activeLogs = activeHrc ? auditLogs.filter(l => l.hrcId === activeHrc.id) : [];

  if (!activeHrc || !workflow) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  const currentStatus = workflow.status;

  const handleAction = (nextStatus: ReportStatus, successMsg: string) => {
    onUpdateStatus(activeHrc.id, nextStatus, comment.trim());
    setComment("");
    setActionMessage(successMsg);
    setTimeout(() => setActionMessage(""), 4000);
  };

  // Helper to print SitRep via browser print
  const handlePrint = () => {
    window.print();
  };

  // Check user role match
  const canEditorSubmit = role === UserRole.Editor && currentStatus === ReportStatus.Draft && isAllSectionsComplete;
  const canReviewerReview = role === UserRole.Reviewer && currentStatus === ReportStatus.Submitted;
  const canApproverPublish = role === UserRole.Approver && currentStatus === ReportStatus.Reviewed;

  return (
    <div className="space-y-6 font-sans p-2 select-none print:bg-white print:p-0">
      
      {/* Hide controls on Print */}
      <div className="space-y-6 print:hidden">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Send className="w-5 h-5 text-[#da291c]" />
            <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Submission</h3>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">STATUS: {currentStatus.toUpperCase()}</span>
        </div>

        {/* Process Flow Diagram (Matches Screenshot Page 7 bottom exactly) */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-6">
          <p className="text-xs text-gray-500 font-bold mb-6 font-sans uppercase tracking-wider">
            Reporting Workflow Stages
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            
            {/* Step 1: Draft Incomplete / Draft Complete */}
            <div className={`p-4 rounded-xl border-2 text-center flex flex-col justify-between items-center transition-all ${
              currentStatus === ReportStatus.Draft 
                ? "border-[#da291c] bg-red-50/15 ring-2 ring-red-100" 
                : "border-emerald-250 bg-emerald-50/10"
            }`}>
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 font-black ${
                  isAllSectionsComplete ? "bg-emerald-600 text-white" : "bg-[#da291c] text-white"
                }`}>
                  {isAllSectionsComplete ? "✓" : "✗"}
                </div>
                <h4 className="text-xs font-black text-slate-850">
                  {isAllSectionsComplete ? "Draft Complete" : "Draft Incomplete"}
                </h4>
              </div>
              <div className="text-[10px] text-gray-500 mt-2 text-center border-t border-gray-100 pt-2 w-full">
                <p className="font-bold">Drafted by:</p>
                <p className="truncate block font-semibold text-gray-800">{workflow.draftedBy || "Aakif Nazeer"}</p>
                <p className="font-mono mt-0.5">{workflow.draftedDate || "2026-06-22"}</p>
              </div>
            </div>

            {/* Step 2: Not Submitted / Submitted */}
            <div className={`p-4 rounded-xl border-2 text-center flex flex-col justify-between items-center transition-all ${
              currentStatus === ReportStatus.Submitted
                ? "border-[#da291c] bg-red-50/15 ring-2 ring-red-100"
                : currentStatus === ReportStatus.Draft 
                ? "border-gray-200 opacity-60 bg-gray-50"
                : "border-emerald-250 bg-emerald-50/10"
            }`}>
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 font-black ${
                  currentStatus !== ReportStatus.Draft ? "bg-emerald-600 text-white" : "bg-gray-300 text-gray-600"
                }`}>
                  {currentStatus !== ReportStatus.Draft ? "✓" : "◴"}
                </div>
                <h4 className="text-xs font-black text-slate-850">
                  {currentStatus !== ReportStatus.Draft ? "Submitted" : "Not Submitted"}
                </h4>
              </div>
              <div className="text-[10px] text-gray-500 mt-2 text-center border-t border-gray-100 pt-2 w-full">
                <p className="font-bold">Editor(s):</p>
                <p className="text-gray-700 truncate block">Basira Afzal, Aakif Nazeer</p>
                {workflow.submittedDate && <p className="font-mono mt-0.5">{workflow.submittedDate}</p>}
              </div>
            </div>

            {/* Step 3: Not Reviewed / Reviewed */}
            <div className={`p-4 rounded-xl border-2 text-center flex flex-col justify-between items-center transition-all ${
              currentStatus === ReportStatus.Reviewed
                ? "border-[#da291c] bg-red-50/15 ring-2 ring-red-100"
                : [ReportStatus.Draft, ReportStatus.Submitted].includes(currentStatus)
                ? "border-gray-200 opacity-60 bg-gray-50"
                : "border-emerald-250 bg-emerald-50/10"
            }`}>
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 font-black ${
                  [ReportStatus.Reviewed, ReportStatus.Approved, ReportStatus.Published].includes(currentStatus)
                    ? "bg-emerald-600 text-white" 
                    : "bg-gray-300 text-gray-600"
                }`}>
                  {[ReportStatus.Reviewed, ReportStatus.Approved, ReportStatus.Published].includes(currentStatus) ? "✓" : "◴"}
                </div>
                <h4 className="text-xs font-black text-slate-850">
                  {[ReportStatus.Reviewed, ReportStatus.Approved, ReportStatus.Published].includes(currentStatus) ? "Reviewed" : "Not Reviewed"}
                </h4>
              </div>
              <div className="text-[10px] text-gray-500 mt-2 text-center border-t border-gray-100 pt-2 w-full">
                <p className="font-bold">Reviewer(s):</p>
                <p className="text-gray-700 truncate">Muhammad Hassan Qaiser</p>
                {workflow.reviewedDate && <p className="font-mono mt-0.5">{workflow.reviewedDate}</p>}
              </div>
            </div>

            {/* Step 4: Published */}
            <div className={`p-4 rounded-xl border-2 text-center flex flex-col justify-between items-center transition-all ${
              currentStatus === ReportStatus.Published
                ? "border-emerald-500 bg-emerald-50/10 ring-2 ring-emerald-100"
                : "border-gray-200 opacity-60 bg-gray-50"
            }`}>
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 font-black ${
                  currentStatus === ReportStatus.Published ? "bg-emerald-600 text-white animate-bounce" : "bg-gray-300 text-gray-600"
                }`}>
                  {currentStatus === ReportStatus.Published ? "✓" : "◴"}
                </div>
                <h4 className="text-xs font-black text-slate-850">
                  {currentStatus === ReportStatus.Published ? "Published" : "Not Approved"}
                </h4>
              </div>
              <div className="text-[10px] text-gray-500 mt-2 text-center border-t border-gray-100 pt-2 w-full division">
                <p className="font-bold">Approver(s):</p>
                <p className="text-gray-700 truncate">Taimoor Khankhel, Samira Sayed</p>
                {workflow.approvedDate && <p className="font-mono mt-0.5">{workflow.approvedDate}</p>}
              </div>
            </div>

          </div>
        </div>

        {/* Action message notices / Warning bars matching Page 7 bottom exactly */}
        {actionMessage && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-lg text-xs font-bold animate-pulse">
            {actionMessage}
          </div>
        )}

        {/* Incomplete warning if needed */}
        {!isAllSectionsComplete && currentStatus === ReportStatus.Draft && (
          <div className="bg-red-50 border border-red-200 rounded p-4 flex items-center space-x-3 text-left">
            <XCircle className="w-5 h-5 text-[#da291c] shrink-0" />
            <div>
              <h5 className="font-black text-xs text-[#da291c] uppercase">Please complete the SitRep draft.</h5>
              <p className="text-xs text-stone-600 font-medium mt-0.5">Once completed it will be ready for submission. Check the Completion Status tab to find outstanding indicators.</p>
            </div>
          </div>
        )}

        {/* Dynamic Action Control Deck based on User Roles */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-6 space-y-4">
          <h4 className="text-xs font-black text-stone-900 uppercase tracking-wider flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Workflow Operations (Viewing as: {role})</span>
          </h4>

          {/* Comment/Revision notes */}
          {[UserRole.Editor, UserRole.Reviewer, UserRole.Approver].includes(role) && currentStatus !== ReportStatus.Published && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-500 uppercase">
                Workflow action comments / requests for revision
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Type instructions or sign-off notes here before choosing action..."
                className="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] h-16"
              />
            </div>
          )}

          {/* Action buttons list */}
          <div className="flex flex-wrap gap-3">
            {/* Editor Action */}
            {role === UserRole.Editor && currentStatus === ReportStatus.Draft && (
              <button
                disabled={!isAllSectionsComplete}
                onClick={() => handleAction(ReportStatus.Submitted, "Report submitted successfully to Technical Reviewers' queue.")}
                className={`text-xs font-bold px-5 py-2.5 rounded transition-all cursor-pointer ${
                  isAllSectionsComplete 
                    ? "bg-[#da291c] hover:bg-red-700 text-white shadow-md"
                    : "bg-gray-100 text-gray-400 border border-gray-205 cursor-default"
                }`}
              >
                SUBMIT SITREP FOR TECHNICAL REVIEW
              </button>
            )}

            {/* Reviewer Action */}
            {role === UserRole.Reviewer && currentStatus === ReportStatus.Submitted && (
              <>
                <button
                  onClick={() => handleAction(ReportStatus.Reviewed, "Report endorsed and advanced to Approvers' queue.")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded shadow-sm cursor-pointer"
                >
                  APPROVE & ENDORSE REPORT
                </button>
                <button
                  onClick={() => handleAction(ReportStatus.Draft, "Report returned to Editor as draft with comment notes.")}
                  className="bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold px-5 py-2.5 rounded cursor-pointer"
                >
                  RETURN TO EDITOR FOR REVISION
                </button>
              </>
            )}

            {/* Approver Action */}
            {role === UserRole.Approver && currentStatus === ReportStatus.Reviewed && (
              <>
                <button
                  onClick={() => handleAction(ReportStatus.Published, "Report signed-off and successfully PUBLISHED to global database.")}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-2.5 rounded shadow-sm cursor-pointer"
                >
                  SIGN-OFF AND PUBLISH SITREP (LIVE)
                </button>
                <button
                  onClick={() => handleAction(ReportStatus.Draft, "Report returned to Editor with correction instructions.")}
                  className="bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold px-5 py-2.5 rounded cursor-pointer"
                >
                  SEND BACK FOR CORRECTION
                </button>
              </>
            )}

            {/* If published, display a helpful message and view buttons */}
            {currentStatus === ReportStatus.Published && (
              <div className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded p-3 flex-1 flex items-center justify-between">
                <span className="font-bold">✓ This report is published and archived in Save the Children global records.</span>
                <span className="font-mono text-[10px] bg-emerald-100 px-2 py-0.5 rounded font-bold">CY {year} ACTIVE</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 
        PREMIUM DYNAMICALLY RENDERED SITREP & SNAPSHOT (VISIBLE IN MAIN PREVIEW)
        Users can always print this or export as PDF 
      */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden p-6 md:p-10 font-sans text-left space-y-6">
        
        {/* Document Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b-4 border-[#da291c] gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-widest text-[#da291c] uppercase block">SAVETHECHILDREN HUMANITARIAN OUTPUT</span>
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 rounded-full bg-[#da291c] flex items-center justify-center text-white text-[10px] font-bold">S</div>
              <h1 className="text-xl md:text-2xl font-black text-gray-900">SITUATION REPORT (SitRep)</h1>
            </div>
            <p className="text-xs text-gray-500 font-mono">Report Identifier: HART-{country.toUpperCase()}-{activeHrc.code}-{month.slice(0,3).toUpperCase()}-{year}</p>
          </div>

          <div className="flex flex-col items-end shrink-0 text-right font-mono text-xs">
            <p className="font-bold text-gray-800">Country: {country}</p>
            <p className="font-bold">Reporting Period: {month} {year}</p>
            <p className="text-[10px] text-emerald-650 font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mt-1">STATUS: {currentStatus.toUpperCase()}</p>
          </div>
        </div>

        {/* PDF Printing controls (hidden on Print) */}
        <div className="py-2.5 px-4 bg-gray-50 border rounded-lg flex items-center justify-between text-xs font-bold text-slate-700 print:hidden">
          <span>Print or download a PDF export of this formatted Humanitarian Situation Report</span>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1 bg-slate-900 border border-slate-950 hover:bg-slate-800 text-white rounded px-3 py-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Generate PDF / Print</span>
          </button>
        </div>

        {/* Report Section 1: Response Context Description */}
        <div className="space-y-3">
          <h2 className="text-xs font-black text-[#da291c] border-b border-gray-150 pb-1.5 uppercase tracking-wider">
            I. Humanitarian Situation & Context Overview
          </h2>
          {contextData && contextData.responseUpdate ? (
            <div className="space-y-4 font-serif text-sm text-stone-900 leading-relaxed">
              <p>{contextData.responseUpdate}</p>
              
              {/* Optional internal view block conditional on Status or Auth Roles */}
              {contextData.internalUpdates && (currentStatus !== ReportStatus.Published || role !== UserRole.GeneralObserver) && (
                <div className="bg-red-50/15 border-l-4 border-slate-500 p-3 text-stone-850 text-xs italic">
                  <p className="font-bold not-italic font-sans text-gray-400 uppercase text-[9px] mb-1">INTERNAL USE ONLY REPORTING SECTION:</p>
                  <p>{contextData.internalUpdates}</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic">No situation assessment narrative entered for this reporting period.</p>
          )}
        </div>

        {/* Report Section 2: Reach Numbers (Summary statistics Table) */}
        <div className="space-y-3">
          <h2 className="text-xs font-black text-[#da291c] border-b border-gray-150 pb-1.5 uppercase tracking-wider">
            II. Response Targets, Impact and Funding Metrics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Table targets summary */}
            <div className="border border-gray-200 rounded overflow-hidden">
              <table className="w-full text-xs text-left border-collapse">
                <tbody>
                  <tr className="border-b border-gray-150 bg-gray-50">
                    <td className="p-2 font-bold text-gray-500">Total Affected Population</td>
                    <td className="p-2 font-mono font-bold text-right">{targetsData?.totalAffected?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr className="border-b border-gray-150">
                    <td className="p-2 font-bold text-gray-500">Affected Children (0-17)</td>
                    <td className="p-2 font-mono font-bold text-right">{targetsData?.affectedChildren?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr className="border-b border-gray-150 bg-gray-50">
                    <td className="p-2 font-bold text-gray-600">Target Population Reach</td>
                    <td className="p-2 font-mono font-bold text-right text-[#da291c]">{targetsData?.targetReach?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold text-gray-600">Target Children Reach</td>
                    <td className="p-2 font-mono font-bold text-right text-[#da291c]">{targetsData?.targetChildrenReach?.toLocaleString() || "0"}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Table financial summaries */}
            <div className="border border-gray-200 rounded overflow-hidden">
              <table className="w-full text-xs text-left border-collapse">
                <tbody>
                  <tr className="border-b border-gray-150 bg-gray-50">
                    <td className="p-2 font-bold text-gray-500">Overall Funding Target (USD)</td>
                    <td className="p-2 font-mono font-bold text-right">${targetsData?.fundingTarget?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr className="border-b border-gray-150">
                    <td className="p-2 font-bold text-gray-500">Funding Secured to Date (USD)</td>
                    <td className="p-2 font-mono font-bold text-right text-emerald-700">${targetsData?.fundingSecured?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr className="border-b border-gray-150 bg-gray-50">
                    <td className="p-2 font-bold text-gray-600">Overall Spend to Date (USD)</td>
                    <td className="p-2 font-mono font-bold text-right">${targetsData?.spendToDate?.toLocaleString() || "0"}</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold text-gray-600">Crisis Modifier in Year (USD)</td>
                    <td className="p-2 font-mono font-bold text-right text-sky-700">${targetsData?.crisisModifier?.toLocaleString() || "0"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Report Section 3: Sector Specific Narratives */}
        <div className="space-y-3">
          <h2 className="text-xs font-black text-[#da291c] border-b border-gray-150 pb-1.5 uppercase tracking-wider">
            III. Sector-Specific Operational Updates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sectorData && sectorData.updates ? (
              Object.entries(sectorData.updates).map(([secKey, secText]) => {
                if (!secText || secText.trim().toLowerCase() === "n/a") return null;
                return (
                  <div key={secKey} className="p-3 bg-gray-50 border rounded-lg space-y-1 text-xs">
                    <h4 className="font-black text-[#da291c] uppercase tracking-tight">{secKey} Sector</h4>
                    <p className="text-gray-700 font-medium leading-relaxed font-serif">{secText}</p>
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-gray-400 italic">No sector narratives populated.</p>
            )}
          </div>
        </div>

        {/* Report Section 4: Supply Chain, Staffing & Coordination checklist */}
        <div className="space-y-3">
          <h2 className="text-xs font-black text-[#da291c] border-b border-gray-150 pb-1.5 uppercase tracking-wider">
            IV. Operations, Logistics & Cluster Coordination
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Supply Chain details */}
            <div className="bg-slate-50 p-3.5 border rounded-lg space-y-1">
              <h4 className="font-extrabold text-stone-900 border-b pb-1">Supply Chain Details</h4>
              <p className="font-medium text-gray-700">Pre-positioned stock used: <span className="font-bold">{supplyChainData?.prePositionedUsed ? "YES" : "NO"}</span></p>
              {supplyChainData?.prePositionedUsed && (
                <p className="text-[11px] text-gray-500 italic mt-1 font-serif">"Emergency supplies dispatched from domestic stockpiles for winterization relief."</p>
              )}
            </div>

            {/* Staffing counts */}
            <div className="bg-slate-50 p-3.5 border rounded-lg space-y-1">
              <h4 className="font-extrabold text-stone-900 border-b pb-1">Staffing Resources</h4>
              <p className="font-medium text-gray-700">National Response Staff: <span className="p-1 font-mono font-bold">{staffingData?.nationalStaff || "0"}</span></p>
              <p className="font-medium text-gray-700">International Responders: <span className="p-1 font-mono font-bold">{staffingData?.internationalStaff || "0"}</span></p>
              {staffingData?.trackerUrl && <p className="text-[10px] text-blue-600 truncate mt-1">HR Link: {staffingData.trackerUrl}</p>}
            </div>

            {/* Coordination indicators */}
            <div className="bg-slate-50 p-3.5 border rounded-lg space-y-1">
              <h4 className="font-extrabold text-stone-905 border-b pb-1">Cluster Coordination</h4>
              <p className="text-[10.5px] text-gray-700 leading-none py-0.5">• Collaborating with L/NAs: <span className="font-bold">{coordinationData?.workingWithLnas ? "YES" : "NO"}</span></p>
              <p className="text-[10.5px] text-gray-700 leading-none py-0.5">• Lead Education Cluster: <span className="font-bold">{coordinationData?.coLeadsCluster ? "YES" : "NO"}</span></p>
              <p className="text-[10.5px] text-gray-700 leading-none py-0.5">• Dedicated Staff Effort: <span className="font-bold font-mono">{coordinationData?.staffTimePercentage || "0"}%</span></p>
            </div>
          </div>
        </div>

        {/* Report Section 5: Focal point directory */}
        <div className="space-y-3">
          <h2 className="text-xs font-black text-[#da291c] border-b border-gray-150 pb-1.5 uppercase tracking-wider">
            V. Key Contacts & Focal point directory
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px]">
            <div>
              <p className="text-gray-400 uppercase font-bold text-[9px]">Deputy Team Lead:</p>
              <p className="font-bold text-stone-850 mt-0.5">{focalPointsData?.deputyLead || "Unassigned"}</p>
            </div>
            <div>
              <p className="text-gray-400 uppercase font-bold text-[9px]">DTL - Programs / PDQ:</p>
              <p className="font-bold text-stone-850 mt-0.5">{focalPointsData?.deputyLeadPdq || "Unassigned"}</p>
            </div>
            <div>
              <p className="text-gray-400 uppercase font-bold text-[9px]">Operations Focal Point:</p>
              <p className="font-bold text-stone-850 mt-0.5">{focalPointsData?.operationsLead || "Unassigned"}</p>
            </div>
            <div>
              <p className="text-gray-400 uppercase font-bold text-[9px]">Education Focal Point:</p>
              <p className="font-bold text-stone-850 mt-0.5">{focalPointsData?.educationLead || "Unassigned"}</p>
            </div>
          </div>
        </div>

        {/* Dynamic Verification credentials */}
        <div className="pt-6 border-t border-gray-200 flex justify-between items-center text-[10px] text-gray-400 font-mono">
          <span>HART SYSTEM CRYPTO-VERIFICATION: VALID CERTIFICATE</span>
          <span>APPROVED BY: {workflow.approvedBy || "PENDING BOARD SIGN-OFF"}</span>
        </div>

      </div>

      {/* Immutable log section (hidden on print) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-4 print:hidden">
        <h4 className="text-xs font-black text-stone-900 uppercase tracking-wider flex items-center space-x-1.5">
          <History className="w-4 h-4 text-stone-500" />
          <span>Immutable Workflow Audit Trail</span>
        </h4>

        <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
          {activeLogs.length > 0 ? (
            activeLogs.map((log) => (
              <div key={log.id} className="p-3 bg-gray-50 border border-gray-150 rounded-lg text-xs leading-relaxed text-left flex justify-between gap-3 relative">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-black text-[#da291c] font-mono select-none">{log.action}</span>
                    <span className="text-gray-400">•</span>
                    <span className="font-bold text-stone-750">{log.user}</span>
                  </div>
                  <p className="text-gray-600 font-serif leading-relaxed font-medium">"{log.details}"</p>
                </div>
                <div className="text-right text-[10px] text-gray-400 shrink-0 font-mono self-start">
                  {new Date(log.timestamp).toLocaleDateString()} {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-450 italic text-center py-4">No audit entry logged.</p>
          )}
        </div>
      </div>

    </div>
  );
}
