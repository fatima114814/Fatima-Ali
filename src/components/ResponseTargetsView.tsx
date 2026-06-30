import React, { useState, useEffect } from "react";
import { Users2, DollarSign, Activity, Save, ArrowRight, Undo } from "lucide-react";
import { HRC, ResponseTargets, UserRole } from "../types";

interface ResponseTargetsViewProps {
  activeHrc: HRC | null;
  targetsData: ResponseTargets | null;
  onSave: (hrcId: string, data: Partial<ResponseTargets>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function ResponseTargetsView({
  activeHrc,
  targetsData,
  onSave,
  onNavigate,
  role
}: ResponseTargetsViewProps) {
  const isEditable = role === UserRole.Editor;

  // Local Form state
  const [totalAffected, setTotalAffected] = useState<number>(0);
  const [affectedChildren, setAffectedChildren] = useState<number>(0);
  const [targetReach, setTargetReach] = useState<number>(0);
  const [targetChildrenReach, setTargetChildrenReach] = useState<number>(0);

  const [fundingTarget, setFundingTarget] = useState<number>(0);
  const [fundingSecured, setFundingSecured] = useState<number>(0);
  const [spendToDate, setSpendToDate] = useState<number>(0);

  const [crisisModifier, setCrisisModifier] = useState<number>(0);
  const [isSaved, setIsSaved] = useState(true);

  // Sync state with active record
  useEffect(() => {
    if (targetsData) {
      setTotalAffected(targetsData.totalAffected || 0);
      setAffectedChildren(targetsData.affectedChildren || 0);
      setTargetReach(targetsData.targetReach || 0);
      setTargetChildrenReach(targetsData.targetChildrenReach || 0);
      setFundingTarget(targetsData.fundingTarget || 0);
      setFundingSecured(targetsData.fundingSecured || 0);
      setSpendToDate(targetsData.spendToDate || 0);
      setCrisisModifier(targetsData.crisisModifier || 0);
      setIsSaved(true);
    } else {
      setTotalAffected(0);
      setAffectedChildren(0);
      setTargetReach(0);
      setTargetChildrenReach(0);
      setFundingTarget(0);
      setFundingSecured(0);
      setSpendToDate(0);
      setCrisisModifier(0);
      setIsSaved(true);
    }
  }, [activeHrc, targetsData]);

  const handleFieldChange = (setter: React.Dispatch<React.SetStateAction<number>>, val: string) => {
    const parsed = parseFloat(val.replace(/[^0-9.]/g, ''));
    setter(isNaN(parsed) ? 0 : parsed);
    setIsSaved(false);
  };

  const handleDiscard = () => {
    if (targetsData) {
      setTotalAffected(targetsData.totalAffected || 0);
      setAffectedChildren(targetsData.affectedChildren || 0);
      setTargetReach(targetsData.targetReach || 0);
      setTargetChildrenReach(targetsData.targetChildrenReach || 0);
      setFundingTarget(targetsData.fundingTarget || 0);
      setFundingSecured(targetsData.fundingSecured || 0);
      setSpendToDate(targetsData.spendToDate || 0);
      setCrisisModifier(targetsData.crisisModifier || 0);
      setIsSaved(true);
    }
  };

  const handleSave = () => {
    if (!activeHrc) return;
    
    // Deem complete if at least Total Affected & Funding Target are configured (> 0)
    const isComplete = totalAffected > 0 && fundingTarget > 0;
    
    onSave(activeHrc.id, {
      totalAffected,
      affectedChildren,
      targetReach,
      targetChildrenReach,
      fundingTarget,
      fundingSecured,
      spendToDate,
      crisisModifier,
      isComplete,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("sector_updates");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  const isFormComplete = totalAffected > 0 && fundingTarget > 0;

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top Banner Control Status bar */}
      <div className="flex h-11 items-center justify-between pb-3 border-b border-gray-200">
        <h3 className="text-sm font-extrabold text-stone-900 uppercase">Response Targets & Funding</h3>
        
        <div className="flex items-center space-x-2">
          {isEditable && (
            <button
              onClick={handleDiscard}
              disabled={isSaved}
              className={`flex items-center space-x-1 text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                isSaved 
                  ? "bg-gray-100 text-gray-400 border-gray-205 cursor-default" 
                  : "bg-white hover:bg-gray-50 border-gray-300 text-gray-700 cursor-pointer"
              }`}
            >
              <Undo className="w-3 h-3" />
              <span>Discard Changes</span>
            </button>
          )}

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

      {/* Card Section 1: Reach metrics */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-gray-100">
          <Users2 className="w-4.5 h-4.5 text-[#da291c]" />
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">1. Reach indices</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Total Affected Population
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={totalAffected || ""}
              onChange={(e) => handleFieldChange(setTotalAffected, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Affected Children (0-17 Years)
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={affectedChildren || ""}
              onChange={(e) => handleFieldChange(setAffectedChildren, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Target Population Reach
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={targetReach || ""}
              onChange={(e) => handleFieldChange(setTargetReach, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Target Children Reach
            </label>
            <input
              type="number"
              disabled={!isEditable}
              value={targetChildrenReach || ""}
              onChange={(e) => handleFieldChange(setTargetChildrenReach, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
            />
          </div>
        </div>
      </div>

      {/* Card Section 2: Funding, Income and Spend */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-gray-100">
          <DollarSign className="w-4.5 h-4.5 text-emerald-650" />
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">2. Funding, Income and Spend (USD)</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Overall Funding Target (USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                disabled={!isEditable}
                value={fundingTarget || ""}
                onChange={(e) => handleFieldChange(setFundingTarget, e.target.value)}
                placeholder="0"
                className="w-full bg-white border border-gray-300 rounded pl-7 pr-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Funding Secured to Date (USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                disabled={!isEditable}
                value={fundingSecured || ""}
                onChange={(e) => handleFieldChange(setFundingSecured, e.target.value)}
                placeholder="0"
                className="w-full bg-white border border-gray-300 rounded pl-7 pr-3 py-2 text-xs font-mono text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none disabled:bg-gray-55"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
              * Overall Spend to Date (USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400 text-xs font-mono">$</span>
              <input
                type="number"
                disabled={!isEditable}
                value={spendToDate || ""}
                onChange={(e) => handleFieldChange(setSpendToDate, e.target.value)}
                placeholder="0"
                className="w-full bg-white border border-gray-300 rounded pl-7 pr-3 py-2 text-xs font-mono text-stone-900 focus:ring-[#da291c] focus:ring-1 focus:outline-none disabled:bg-gray-55"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Card Section 3: Crisis Modifier */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-gray-100">
          <Activity className="w-4.5 h-4.5 text-blue-500" />
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">3. Crisis modifier allocations</h4>
        </div>

        <div className="max-w-xs">
          <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
            * Crisis Modifier Value in Year (USD)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-gray-400 text-xs font-mono">$</span>
            <input
              type="number"
              disabled={!isEditable}
              value={crisisModifier || ""}
              onChange={(e) => handleFieldChange(setCrisisModifier, e.target.value)}
              placeholder="0"
              className="w-full bg-white border border-gray-300 rounded pl-7 pr-3 py-2 text-xs font-mono text-stone-900 focus:ring-[#da291c] focus:ring-1 focus:outline-none disabled:bg-gray-55"
            />
          </div>
        </div>
      </div>

      {/* Controls Footer */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("response_overview")}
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
