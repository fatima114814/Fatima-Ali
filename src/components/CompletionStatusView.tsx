import React from "react";
import { CheckCircle, XCircle, ArrowRight, Table, Sparkles } from "lucide-react";
import { 
  HRC, 
  Country, 
  ResponseContext, 
  ResponseTargets, 
  SectorUpdates, 
  SupplyChain, 
  Staffing, 
  BeneficiaryReachState, 
  ClusterCoordination 
} from "../types";

interface CompletionStatusViewProps {
  country: Country;
  hrcs: HRC[];
  contextData: Record<string, ResponseContext>;
  targetsData: Record<string, ResponseTargets>;
  sectorData: Record<string, SectorUpdates>;
  supplyChainData: Record<string, SupplyChain>;
  staffingData: Record<string, Staffing>;
  reachData: Record<string, BeneficiaryReachState>;
  coordinationData: Record<string, ClusterCoordination>;
  onNavigate: (view: string) => void;
  onSelectHrc: (hrc: HRC) => void;
}

export function CompletionStatusView({
  country,
  hrcs,
  contextData,
  targetsData,
  sectorData,
  supplyChainData,
  staffingData,
  reachData,
  coordinationData,
  onNavigate,
  onSelectHrc
}: CompletionStatusViewProps) {
  const countryHrcs = hrcs.filter((h) => h.country === country);

  // Define rows to track
  const sections = [
    { id: "response_overview", label: "Response Overview" },
    { id: "targets", label: "Targets" },
    { id: "sector_updates", label: "Sector-Specific Updates" },
    { id: "supply_chain", label: "Supply Chain" },
    { id: "staffing", label: "Staffing" },
    { id: "beneficiary_reach", label: "Beneficiary Reach" },
    { id: "cluster_coordination", label: "Cluster Coordination" }
  ];

  // Helper function to query completeness for a section and HRC
  const getIsComplete = (hrcId: string, sectId: string): boolean => {
    switch (sectId) {
      case "response_overview":
        return contextData[hrcId]?.isComplete || false;
      case "targets":
        return targetsData[hrcId]?.isComplete || false;
      case "sector_updates":
        return sectorData[hrcId]?.isComplete || false;
      case "supply_chain":
        return supplyChainData[hrcId]?.isComplete || false;
      case "staffing":
        return staffingData[hrcId]?.isComplete || false;
      case "beneficiary_reach":
        return reachData[hrcId]?.isComplete || false;
      case "cluster_coordination":
        return coordinationData[hrcId]?.isComplete || false;
      default:
        return false;
    }
  };

  const getHrcOverallComplete = (hrcId: string): boolean => {
    return sections.every((s) => getIsComplete(hrcId, s.id));
  };

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Upper description / title bar */}
      <div className="flex justify-between items-center pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Table className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">SitRep Status by HRC</h3>
        </div>
        <span className="text-[10px] text-gray-500 font-mono">COMPLIANCE READINESS CHECK</span>
      </div>

      <p className="text-xs text-gray-400 italic">
        * This page serves as a final readiness check to help ensure that response reporting is complete and ready for submission. Click any row to jump straight to that form section.
      </p>

      {/* Checklist grid matrix */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 font-bold">
                <th className="p-4 uppercase tracking-wider text-[10px] w-64">Reporting Sections</th>
                {countryHrcs.map((hrc) => (
                  <th key={hrc.id} className="p-4 text-center font-mono font-black text-gray-800 border-l border-gray-150">
                    <button 
                      onClick={() => { onSelectHrc(hrc); onNavigate("response_overview"); }}
                      className="hover:text-[#da291c] hover:underline"
                    >
                      {hrc.code}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150">
              {/* Overall Completeness Row */}
              <tr className="bg-red-50/15 font-bold">
                <td className="p-4 text-xs font-black text-slate-800">Responses Overall Status</td>
                {countryHrcs.map((hrc) => {
                  const complete = getHrcOverallComplete(hrc.id);
                  return (
                    <td key={hrc.id} className="p-4 text-center border-l border-gray-150">
                      {complete ? (
                        <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase">
                          Response Complete
                        </span>
                      ) : (
                        <span className="inline-block text-[10px] font-bold text-[#da291c] bg-red-50 border border-red-150 px-2 py-0.5 rounded uppercase">
                          Response Incomplete
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Individual Sections Checklist Rows */}
              {sections.map((sect) => (
                <tr 
                  key={sect.id} 
                  onClick={() => onNavigate(sect.id)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-bold text-gray-700 font-sans hover:text-[#da291c] transition-colors flex items-center justify-between">
                    <span>{sect.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 hover:opacity-100 text-gray-400" />
                  </td>

                  {countryHrcs.map((hrc) => {
                    const status = getIsComplete(hrc.id, sect.id);
                    return (
                      <td key={hrc.id} className="p-4 text-center border-l border-gray-150">
                        <div className="flex items-center justify-center">
                          {status ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                          ) : (
                            <XCircle className="w-5 h-5 text-[#da291c] fill-red-50" />
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Navigation button at bottom */}
      <div className="flex justify-end pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("submission_status")}
          className="flex items-center space-x-1.5 bg-[#da291c] hover:bg-red-700 text-white px-5 py-2.5 rounded text-xs font-bold transition-all duration-150 shadow-sm cursor-pointer"
        >
          <span>Go to Submission & Approvals</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

    </div>
  );
}
