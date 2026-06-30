import React, { useState, useEffect } from "react";
import { Compass, Save, ArrowRight, ToggleLeft, ToggleRight, Check } from "lucide-react";
import { HRC, ClusterCoordination, UserRole } from "../types";

interface ClusterCoordinationProps {
  activeHrc: HRC | null;
  coordinationData: ClusterCoordination | null;
  onSave: (hrcId: string, data: Partial<ClusterCoordination>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function ClusterCoordinationView({
  activeHrc,
  coordinationData,
  onSave,
  onNavigate,
  role
}: ClusterCoordinationProps) {
  const isEditable = role === UserRole.Editor;

  const [workingWithLnas, setWorkingWithLnas] = useState(false);
  const [representedOnHct, setRepresentedOnHct] = useState(false);
  const [educationClusterActivated, setEducationClusterActivated] = useState(false);
  const [staffInPlace, setStaffInPlace] = useState(false);
  const [coLeadsCluster, setCoLeadsCluster] = useState(false);
  const [staffTimePercentage, setStaffTimePercentage] = useState<number>(0);
  const [isSaved, setIsSaved] = useState(true);

  // Sync state on load
  useEffect(() => {
    if (coordinationData) {
      setWorkingWithLnas(coordinationData.workingWithLnas || false);
      setRepresentedOnHct(coordinationData.representedOnHct || false);
      setEducationClusterActivated(coordinationData.educationClusterActivated || false);
      setStaffInPlace(coordinationData.staffInPlace || false);
      setCoLeadsCluster(coordinationData.coLeadsCluster || false);
      setStaffTimePercentage(coordinationData.staffTimePercentage || 0);
      setIsSaved(true);
    } else {
      setWorkingWithLnas(false);
      setRepresentedOnHct(false);
      setEducationClusterActivated(false);
      setStaffInPlace(false);
      setCoLeadsCluster(false);
      setStaffTimePercentage(0);
      setIsSaved(true);
    }
  }, [activeHrc, coordinationData]);

  const handleToggle = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    if (!isEditable) return;
    setter(prev => !prev);
    setIsSaved(false);
  };

  const handlePercentageChange = (val: string) => {
    const rawVal = val.replace(/[^0-9]/g, '');
    let num = rawVal ? parseInt(rawVal, 10) : 0;
    if (num > 100) num = 100;
    setStaffTimePercentage(num);
    setIsSaved(false);
  };

  const handleSave = () => {
    if (!activeHrc) return;
    onSave(activeHrc.id, {
      workingWithLnas,
      representedOnHct,
      educationClusterActivated,
      staffInPlace,
      coLeadsCluster,
      staffTimePercentage,
      isComplete: true,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("supporting_images");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  const renderToggleRow = (label: string, value: boolean, setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    return (
      <div className="flex items-center justify-between py-3.5 border-b border-gray-100">
        <span className="text-xs font-bold text-gray-700 font-sans pr-4">{label}</span>
        
        <div className="flex items-center space-x-3 shrink-0">
          <span className="text-[11px] text-gray-400 uppercase font-bold tracking-tight">No {"<--->"} Yes</span>
          <button
            type="button"
            disabled={!isEditable}
            onClick={() => handleToggle(setter)}
            className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${value ? "bg-[#da291c]" : "bg-gray-300"} disabled:opacity-60`}
          >
            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${value ? "left-6" : "left-1"}`} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top action details */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Compass className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Coordination and Cluster Engagement</h3>
        </div>

        <div className="flex items-center space-x-2">
          {isSaved ? (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-250 px-2.5 py-1 rounded-md">
              Page Saved
            </span>
          ) : (
            <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-250 px-2.5 py-1 rounded-md animate-pulse">
              Page Not Saved
            </span>
          )}

          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-205 px-2.5 py-1 rounded-md">
            Page Completed
          </span>
        </div>
      </div>

      {/* Internal note tag */}
      <div className="text-[11px] bg-sky-50 text-sky-800 p-2 py-2.5 border border-sky-200 rounded italic">
        * Internal Use Only. This coordination registry feeds core indicators with global humanitarian reports.
      </div>

      {/* Switch Form Matrix */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-6 space-y-2">
        {renderToggleRow("Save the Children is working with Local and National Actors (L/NAs)?", workingWithLnas, setWorkingWithLnas)}
        {renderToggleRow("Save the Children is represented on the Humanitarian Country Team (HCT)?", representedOnHct, setRepresentedOnHct)}
        {renderToggleRow("Education Cluster or Education Working Group Activated?", educationClusterActivated, setEducationClusterActivated)}
        {renderToggleRow("Save the Children Education Cluster Staff in Place?", staffInPlace, setStaffInPlace)}
        {renderToggleRow("Save the Children Co-Leads the Education Cluster or Working Group?", coLeadsCluster, setCoLeadsCluster)}

        {/* Staff coord percentage */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="block text-xs font-bold text-gray-800 uppercase">
            * Percentage of Staff Time Dedicated to Education Cluster Coordination
          </label>
          
          <div className="relative max-w-[140px] shrink-0">
            <input
              type="number"
              min={0}
              max={100}
              disabled={!isEditable}
              value={staffTimePercentage || ""}
              onChange={(e) => handlePercentageChange(e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded pr-8 pl-3 py-1.5 font-mono text-stone-900 text-xs text-center font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c] disabled:bg-gray-55"
            />
            <span className="absolute right-3 top-1.5 text-gray-400 text-xs font-mono">%</span>
          </div>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("beneficiary_reach")}
          className="text-xs bg-gray-100 hover:bg-gray-250 text-stone-750 font-bold px-4 py-2.5 rounded border border-gray-350 transition-all cursor-pointer"
        >
          Previous Unit
        </button>

        {isEditable && (
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`flex items-center space-x-1.5 text-xs font-bold px-4 py-2.5 rounded border transition-all cursor-pointer ${
              isSaved 
                ? "bg-gray-100 text-gray-400 border-gray-205 cursor-default" 
                : "bg-slate-900 text-white border-slate-950 hover:bg-slate-800"
            }`}
          >
            <Save className="w-4 h-4" />
            <span>Save Progress</span>
          </button>
        )}

        <button
          onClick={handleSaveAndNext}
          className="flex items-center space-x-1 bg-[#da291c] hover:bg-red-700 text-white px-5 py-2.5 rounded text-xs font-bold transition-all duration-150 shadow-sm cursor-pointer"
        >
          <span>Save and Next Unit</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

    </div>
  );
}
