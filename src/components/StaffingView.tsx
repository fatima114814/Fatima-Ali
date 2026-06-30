import React, { useState, useEffect } from "react";
import { Users, Link2, Save, ArrowRight } from "lucide-react";
import { HRC, Staffing, UserRole } from "../types";

interface StaffingViewProps {
  activeHrc: HRC | null;
  staffingData: Staffing | null;
  onSave: (hrcId: string, data: Partial<Staffing>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function StaffingView({
  activeHrc,
  staffingData,
  onSave,
  onNavigate,
  role
}: StaffingViewProps) {
  const isEditable = role === UserRole.Editor;

  const [nationalStaff, setNationalStaff] = useState<number>(0);
  const [internationalStaff, setInternationalStaff] = useState<number>(0);
  const [trackerUrl, setTrackerUrl] = useState("");
  const [isSaved, setIsSaved] = useState(true);

  // Sync state on load
  useEffect(() => {
    if (staffingData) {
      setNationalStaff(staffingData.nationalStaff || 0);
      setInternationalStaff(staffingData.internationalStaff || 0);
      setTrackerUrl(staffingData.trackerUrl || "");
      setIsSaved(true);
    } else {
      setNationalStaff(0);
      setInternationalStaff(0);
      setTrackerUrl("");
      setIsSaved(true);
    }
  }, [activeHrc, staffingData]);

  const handleFieldChange = (setter: React.Dispatch<React.SetStateAction<number>>, val: string) => {
    const valCleaned = val.replace(/[^0-9]/g, '');
    const num = valCleaned ? parseInt(valCleaned, 10) : 0;
    setter(num);
    setIsSaved(false);
  };

  const handleUrlChange = (val: string) => {
    setTrackerUrl(val);
    setIsSaved(false);
  };

  const handleSave = () => {
    if (!activeHrc) return;
    
    // Deem complete if at least national staff count in configured (can be 0 or more, let's say true)
    onSave(activeHrc.id, {
      nationalStaff,
      internationalStaff,
      trackerUrl,
      isComplete: true,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("beneficiary_reach");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  // Completeness indicator: is completed if either exists
  const isFormComplete = nationalStaff > 0 || internationalStaff > 0;

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top Status and saved badges */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Response Staffing Overview</h3>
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

          {isFormComplete ? (
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-205 px-2.5 py-1 rounded-md">
              Page Completed
            </span>
          ) : (
            <span className="text-[11px] font-bold text-red-[#da291c] bg-red-100 border border-red-205 px-2.5 py-1 rounded-md">
              Page Incomplete
            </span>
          )}
        </div>
      </div>

      {/* Main Staff Form block */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-6 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* National responder staff counts */}
          <div>
            <label className="block text-xs font-bold text-gray-850 uppercase mb-2">
              <span className="text-red-500">*</span> National Response Staff
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={nationalStaff || ""}
              onChange={(e) => handleFieldChange(setNationalStaff, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-950 focus:outline-none focus:ring-1 focus:ring-[#da291c] disabled:bg-gray-55"
            />
            <p className="text-[10px] text-gray-400 mt-1.5 italic">
              Include local/national contractors and active partners directly funded to deliver SCI outcomes.
            </p>
          </div>

          {/* International responders */}
          <div>
            <label className="block text-xs font-bold text-gray-850 uppercase mb-2">
              <span className="text-red-500">*</span> International Response Staff
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={internationalStaff || ""}
              onChange={(e) => handleFieldChange(setInternationalStaff, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-950 focus:outline-none focus:ring-1 focus:ring-[#da291c] disabled:bg-gray-55"
            />
            <p className="text-[10px] text-gray-400 mt-1.5 italic">
              Include regional rosters and deployed surge staff.
            </p>
          </div>
        </div>

        {/* Tracker link */}
        <div className="pt-4 border-t border-gray-150">
          <label className="block text-xs font-bold text-gray-850 uppercase mb-2 flex items-center space-x-1.5">
            <Link2 className="w-4 h-4 text-gray-450" />
            <span>Response Development Tracker URL/Link</span>
          </label>
          <input
            type="text"
            disabled={!isEditable}
            value={trackerUrl}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="http://savethechildren.sharepoint.com/teams/..."
            className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs text-stone-900 font-mono focus:outline-none focus:ring-1 focus:ring-[#da291c] disabled:bg-gray-55"
          />
          <p className="text-[10.5px] text-gray-400 mt-1 italic">
            Enter the central HR mobilization tracker, roster spreadsheet or active deployment registry SharePoint URI.
          </p>
        </div>

      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("supply_chain")}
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
