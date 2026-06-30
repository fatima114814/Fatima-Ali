import React, { useState } from "react";
import { List, Check, AlertTriangle, FileCheck2, ArrowRight, Settings2, Sparkles, X } from "lucide-react";
import { HRC, HrcStatus, Country, ReportStatus, SubmissionWorkflow } from "../types";

interface ActiveResponsesViewProps {
  country: Country;
  hrcs: HRC[];
  workflows: Record<string, SubmissionWorkflow>;
  onUpdateHrcStatus: (hrcId: string, status: HrcStatus) => void;
  onNavigate: (view: string) => void;
  onOpenAccessManagement: () => void;
}

export function ActiveResponsesView({
  country,
  hrcs,
  workflows,
  onUpdateHrcStatus,
  onNavigate,
  onOpenAccessManagement
}: ActiveResponsesViewProps) {
  const countryHrcs = hrcs.filter((h) => h.country === country);
  
  // State for selected HRC being edited
  const [editingHrcId, setEditingHrcId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<HrcStatus>(HrcStatus.Active);

  const getHrcStatusBadge = (status: HrcStatus) => {
    switch (status) {
      case HrcStatus.Active:
        return "text-emerald-700 bg-emerald-50 border border-emerald-150 font-bold px-2.5 py-0.5 rounded text-xs";
      case HrcStatus.PreClosure:
        return "text-amber-700 bg-amber-50 border border-amber-150 font-bold px-2.5 py-0.5 rounded text-xs";
      case HrcStatus.Closed:
        return "text-gray-600 bg-gray-50 border border-gray-150 font-medium px-2.5 py-0.5 rounded text-xs";
    }
  };

  const getWorkflowBadge = (status: ReportStatus) => {
    switch (status) {
      case ReportStatus.Published:
        return "text-emerald-800 bg-emerald-50 border border-emerald-200";
      case ReportStatus.Approved:
        return "text-purple-850 bg-purple-50 border border-purple-200";
      case ReportStatus.Reviewed:
        return "text-blue-800 bg-blue-50 border border-blue-200";
      case ReportStatus.Submitted:
        return "text-amber-800 bg-amber-50 border border-amber-200";
      default:
        return "text-[#da291c] bg-red-50 border border-red-150";
    }
  };

  const handleOpenChangePanel = (hrc: HRC) => {
    setEditingHrcId(hrc.id);
    setSelectedStatus(hrc.status);
  };

  const handleUpdateStatus = () => {
    if (editingHrcId) {
      onUpdateHrcStatus(editingHrcId, selectedStatus);
      setEditingHrcId(null);
    }
  };

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Table Box */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <List className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-extrabold text-stone-900 uppercase tracking-tight">
              Active Humanitarian Responses
            </h3>
          </div>
          <span className="text-[10px] bg-slate-200 text-slate-700 px-2.5 py-0.5 rounded font-mono font-bold">
            OCs: {countryHrcs.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-400 font-bold">
                <th className="p-4 uppercase tracking-wider text-[10px]">HRC</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Response Name</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Submission Status</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Last Updated</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Updated By</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">HRC Status</th>
                <th className="p-4 text-right uppercase tracking-wider text-[10px]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {countryHrcs.length > 0 ? (
                countryHrcs.map((h) => {
                  const wf = workflows[h.id];
                  const status = wf ? wf.status : ReportStatus.Draft;
                  const date = wf?.draftedDate || "2026-06-22";
                  const editor = wf?.draftedBy || "Aakif Nazeer";
                  
                  return (
                    <tr key={h.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-mono font-black text-gray-800">{h.code}</td>
                      <td className="p-4 font-bold text-gray-900">{h.name}</td>
                      <td className="p-4">
                        <span className={`inline-block font-bold text-[10px] uppercase px-2 py-0.5 rounded border ${getWorkflowBadge(status)}`}>
                          {status}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-gray-500">{date}</td>
                      <td className="p-4 text-gray-600 font-medium">{editor}</td>
                      <td className="p-4">
                        <span className={getHrcStatusBadge(h.status)}>
                          {h.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleOpenChangePanel(h)}
                          className="text-xs bg-[#f4f4f4] hover:bg-gray-250 text-stone-750 font-bold px-2.5 py-1 rounded border border-[#d5d5d5] hover:border-gray-405 transition-all cursor-pointer"
                        >
                          Change
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400 font-medium font-sans">
                    No response items exist for {country}. Configure HRC codes under Access Management.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inline HRC Status Change Panel (Depicted in Page 2 Screenshot middle) */}
      {editingHrcId && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 animate-in fade-in duration-200">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-4">
            <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-1.5 uppercase tracking-wider">
              <Settings2 className="w-4 h-4 text-slate-505" />
              <span>Update HRC Status & Lifecycle Parameters</span>
            </h4>
            <button 
              onClick={() => setEditingHrcId(null)}
              className="p-1 hover:bg-slate-200 rounded-full text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Response HRC</label>
              <input
                type="text"
                disabled
                value={hrcs.find(h => h.id === editingHrcId)?.code || ""}
                className="w-full bg-slate-100 text-stone-700 font-bold rounded px-3 py-1.5 text-xs border border-gray-300"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">New HRC Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as HrcStatus)}
                className="w-full bg-white text-stone-900 font-bold rounded px-2.5 py-1.5 text-xs border border-gray-300 focus:ring-1 focus:ring-[#da291c] focus:outline-none"
              >
                {Object.values(HrcStatus).map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleUpdateStatus}
                className="bg-[#da291c] hover:bg-red-700 text-white rounded font-bold px-4 py-2 text-xs transition duration-150 cursor-pointer w-full text-center"
              >
                Update Status
              </button>
              <button
                onClick={() => setEditingHrcId(null)}
                className="border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 rounded font-bold px-3 py-2 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
          
          {/* Validation guard reminder as per SRS FR-3.4 (Prevent HCC/HRC closure if active responses exist) */}
          <p className="text-[10px] text-gray-500 mt-3 italic">
            * Note: Changing response status updates the central response registry. Pending approvals should ideally be cleared before closing campaigns.
          </p>
        </div>
      )}

      {/* Button footer row */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-250 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={onOpenAccessManagement}
          className="text-xs bg-slate-900 hover:bg-slate-800 text-white border border-slate-950 px-4 py-2.5 rounded font-bold cursor-pointer"
        >
          Access Management Register
        </button>

        <button
          onClick={() => onNavigate("response_overview")}
          className="flex items-center space-x-1 bg-[#da291c] hover:bg-red-700 text-white px-5 py-2.5 rounded text-xs font-bold transition-all duration-150 shadow-sm cursor-pointer"
        >
          <span>Continue (Next Section)</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}
