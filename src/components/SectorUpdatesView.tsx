import React, { useState, useEffect } from "react";
import { Layers, HelpCircle, Save, ArrowRight, ClipboardCheck, Sparkles, AlertCircle } from "lucide-react";
import { HRC, SectorUpdates, UserRole } from "../types";

interface SectorUpdatesViewProps {
  activeHrc: HRC | null;
  sectorData: SectorUpdates | null;
  onSave: (hrcId: string, data: Partial<SectorUpdates>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

const SECTORS_LIST = [
  { key: "Health", label: "Health", color: "border-red-500 bg-red-50 text-red-700" },
  { key: "Nutrition", label: "Nutrition", color: "border-orange-500 bg-orange-50 text-orange-700" },
  { key: "WASH", label: "WASH (Water, Sanitation & Hygiene)", color: "border-blue-500 bg-blue-50 text-blue-700" },
  { key: "Shelter", label: "Shelter & Non-Food Items (NFIs)", color: "border-amber-500 bg-amber-50 text-amber-700" },
  { key: "Food Security & Livelihood", label: "Food Security & Livelihoods (FSL)", color: "border-emerald-500 bg-emerald-50 text-emerald-700" },
  { key: "Child Protection", label: "Child Protection", color: "border-purple-500 bg-purple-50 text-purple-700" },
  { key: "Education", label: "Education in Emergencies", color: "border-cyan-500 bg-cyan-50 text-cyan-700" },
  { key: "MEAL", label: "MEAL (Monitoring, Evaluation, Accountability & Learning)", color: "border-stone-500 bg-stone-50 text-stone-700" }
];

export function SectorUpdatesView({
  activeHrc,
  sectorData,
  onSave,
  onNavigate,
  role
}: SectorUpdatesViewProps) {
  const isEditable = role === UserRole.Editor;

  // Local record state for each sector summary
  const [updates, setUpdates] = useState<Record<string, string>>({});
  const [isSaved, setIsSaved] = useState(true);

  // Sync state with active record data
  useEffect(() => {
    if (sectorData && sectorData.updates) {
      const stateCopy: Record<string, string> = {};
      SECTORS_LIST.forEach((s) => {
        stateCopy[s.key] = sectorData.updates[s.key] || "";
      });
      setUpdates(stateCopy);
      setIsSaved(true);
    } else {
      const clearState: Record<string, string> = {};
      SECTORS_LIST.forEach((s) => {
        clearState[s.key] = "";
      });
      setUpdates(clearState);
      setIsSaved(true);
    }
  }, [activeHrc, sectorData]);

  const handleTextChange = (sectorKey: string, val: string) => {
    if (val.length <= 2400) {
      setUpdates((prev) => ({
        ...prev,
        [sectorKey]: val
      }));
      setIsSaved(false);
    }
  };

  const fillNa = (sectorKey: string) => {
    if (!isEditable) return;
    setUpdates((prev) => ({
      ...prev,
      [sectorKey]: "N/A"
    }));
    setIsSaved(false);
  };

  const handleSave = () => {
    if (!activeHrc) return;
    
    // Check if at least one sector contains real text
    const hasAnyContent = Object.values(updates).some(
      (text) => (text as string).trim().length > 3 && (text as string).trim().toLowerCase() !== "n/a"
    );
    
    onSave(activeHrc.id, {
      updates,
      isComplete: hasAnyContent,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("supply_chain");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  // Calculate sector summary progress percentages
  const filledSectors = SECTORS_LIST.filter(s => (updates[s.key] || "").trim().length > 0).length;
  const progressPercent = Math.round((filledSectors / SECTORS_LIST.length) * 100);

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top Banner Status (Depicted in Page 3 Screenshot bottom: Page Saved / Page Incomplete tags) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-3 border-b border-gray-200 gap-2">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Sector-Specific Updates</h3>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <div className="text-[10px] text-gray-500 font-bold uppercase shrink-0 mr-1">
            Progress: {filledSectors}/8 Filled ({progressPercent}%)
          </div>

          {isSaved ? (
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-250 px-2.5 py-1 rounded-md">
              Page Saved
            </span>
          ) : (
            <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-250 px-2.5 py-1 rounded-md animate-pulse">
              Page Not Saved
            </span>
          )}

          {progressPercent > 30 ? (
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-205 px-2.5 py-1 rounded-md">
              Page Completed
            </span>
          ) : (
            <span className="text-[11px] font-bold text-red-800 bg-red-100 border border-red-205 px-2.5 py-1 rounded-md">
              Page Incomplete
            </span>
          )}
        </div>
      </div>

      {/* Helper Context notice banner */}
      <div className="bg-slate-50 border border-gray-200 rounded-lg p-3 text-[11px] text-gray-600 flex items-start space-x-2 leading-relaxed">
        <AlertCircle className="w-4 h-4 text-[#da291c] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-gray-800">Standardized Formatting:</span> For sectors that are not active under this response plan, type <span className="font-mono bg-white px-1 py-0.5 border rounded font-bold">N/A</span>. Submissions with uncompleted clusters will fail compliance check rules.
        </div>
      </div>

      {/* Interactive Sectors Loop Grid */}
      <div className="space-y-4">
        {SECTORS_LIST.map((sector) => {
          const currentText = updates[sector.key] || "";
          const charCount = currentText.length;
          
          return (
            <div 
              key={sector.key} 
              className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 shadow-xs p-5 transition-shadow"
            >
              {/* Header inside Sector box */}
              <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 mb-3">
                <div className="flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${sector.key === "Health" ? "bg-red-500" : sector.key === "Nutrition" ? "bg-orange-500" : "bg-sky-500"}`} />
                  <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">{sector.label}</h4>
                </div>
                
                {isEditable && (
                  <button
                    type="button"
                    onClick={() => fillNa(sector.key)}
                    className="text-[10px] bg-gray-100 hover:bg-gray-200 hover:text-black text-slate-600 font-bold px-2 py-1 rounded border border-gray-300 transition-colors cursor-pointer"
                  >
                    Set "N/A"
                  </button>
                )}
              </div>

              {/* Box Directions */}
              <p className="text-[10px] text-gray-400 italic mb-2">
                "Please write 'N/A' if not applicable; otherwise please: Provide a summary of the {sector.key} response, share the total reach of the sector against the target, and highlight the top 3 achievements for the sector. This information will show up on the SitRep and the Factsheet."
              </p>

              {/* Text Input Block */}
              <textarea
                disabled={!isEditable}
                value={currentText}
                onChange={(e) => handleTextChange(sector.key, e.target.value)}
                placeholder="Write sector narrative synopsis or press 'Set N/A'..."
                className="w-full bg-white border border-gray-300 rounded p-3 text-xs text-stone-950 focus:ring-1 focus:ring-[#da291c] focus:outline-none min-h-[90px] h-28 disabled:bg-gray-50"
              />

              {/* Character counting indicator */}
              <div className="text-right text-[9px] text-gray-400 font-mono mt-1">
                {charCount}/2400 units
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("targets")}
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
