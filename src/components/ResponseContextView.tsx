import React, { useState, useEffect } from "react";
import { BookOpen, CheckCircle, AlertTriangle, Save, ArrowRight } from "lucide-react";
import { HRC, ResponseContext, UserRole } from "../types";

interface ResponseContextViewProps {
  activeHrc: HRC | null;
  contextData: ResponseContext | null;
  onSave: (hrcId: string, data: Partial<ResponseContext>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function ResponseContextView({
  activeHrc,
  contextData,
  onSave,
  onNavigate,
  role
}: ResponseContextViewProps) {
  const isEditable = role === UserRole.Editor;

  const [responseUpdate, setResponseUpdate] = useState("");
  const [internalUpdates, setInternalUpdates] = useState("");
  const [isSaved, setIsSaved] = useState(true);

  // Load active HRC context data
  useEffect(() => {
    if (contextData) {
      setResponseUpdate(contextData.responseUpdate || "");
      setInternalUpdates(contextData.internalUpdates || "");
      setIsSaved(true);
    } else {
      setResponseUpdate("");
      setInternalUpdates("");
      setIsSaved(true);
    }
  }, [activeHrc, contextData]);

  const handleResponseChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= 2400) {
      setResponseUpdate(e.target.value);
      setIsSaved(false);
    }
  };

  const handleInternalChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= 2400) {
      setInternalUpdates(e.target.value);
      setIsSaved(false);
    }
  };

  const handleSave = () => {
    if (!activeHrc) return;
    
    // Auto complete if response update text is filled
    const isComplete = responseUpdate.trim().length > 10;
    
    onSave(activeHrc.id, {
      responseUpdate,
      internalUpdates,
      isComplete,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("targets");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  const isFormComplete = responseUpdate.trim().length > 15;

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top Banner Status (Depicted in Page 2 Screenshot bottom: Page Saved / Page Incomplete tags) */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-stone-900 uppercase">Response Context Update</h3>
        </div>

        <div className="flex items-center space-x-2">
          {isSaved ? (
            <span className="flex items-center space-x-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-250 px-2.5 py-1 rounded-md">
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Page Saved</span>
            </span>
          ) : (
            <span className="flex items-center space-x-1 text-[11px] font-black text-rose-700 bg-rose-50 border border-rose-250 px-2.5 py-1 rounded-md animate-pulse">
              <span>Page Not Saved</span>
            </span>
          )}

          {isFormComplete ? (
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

      {/* Editor Warning Details if not editable */}
      {!isEditable && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded p-3 text-xs flex items-center space-x-2">
          <span>* View Only Mode: Your current active profile authority ({role}) is permitted to read details or leave review messages, but inputs remain locked.</span>
        </div>
      )}

      {/* Field 1: Public Response Update */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-2">
        <label className="block text-xs font-bold text-gray-900">
          <span className="text-[#da291c]">*</span> Response Update - this information can be shared with trusted stakeholders, such as private donors, partners or advocacy targets.
        </label>
        
        <p className="text-[11px] text-gray-500 italic">
          Provide an overview of where we are working, when the response started, and what sectors we are working in. Outline any recent plans for scale up across sectors or operational areas. This information will show up on the SitRep and Factsheet.
        </p>

        <textarea
          disabled={!isEditable}
          value={responseUpdate}
          onChange={handleResponseChange}
          placeholder="Type public situation assessment summary..."
          className="w-full bg-white border border-gray-300 rounded p-3.5 text-xs text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none min-h-[140px] font-sans h-44 disabled:bg-gray-50"
        />

        <div className="text-right text-[10px] text-gray-400 font-mono font-medium">
          {responseUpdate.length}/2400 characters
        </div>
      </div>

      {/* Field 2: Internal-only content */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-2">
        <label className="block text-xs font-bold text-gray-900">
          <span className="text-[#da291c]">*</span> Additional response updates this part is strictly for internal use only and will not be shared with any external stakeholders. (This section will show up on the SitRep only.)
        </label>

        <p className="text-[11px] text-gray-500 italic">
          Build on the section above (do not repeat the same information). Detail security contexts, risk thresholds, fleet conditions or localized deficits.
        </p>

        <textarea
          disabled={!isEditable}
          value={internalUpdates}
          onChange={handleInternalChange}
          placeholder="Type operational private internal report details..."
          className="w-full bg-white border border-gray-300 rounded p-3.5 text-xs text-stone-900 focus:ring-1 focus:ring-[#da291c] focus:outline-none min-h-[140px] font-sans h-44 disabled:bg-gray-50"
        />

        <div className="text-right text-[10px] text-gray-400 font-mono font-medium">
          {internalUpdates.length}/2400 characters
        </div>
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("dashboard")}
          className="text-xs bg-gray-100 hover:bg-gray-200 text-stone-750 font-bold px-4 py-2.5 rounded border border-gray-350 transition-all cursor-pointer"
        >
          Back to Dashboard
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
