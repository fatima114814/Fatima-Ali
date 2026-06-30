import React, { useState, useEffect } from "react";
import { Truck, Save, ArrowRight, ToggleLeft, ToggleRight, Check } from "lucide-react";
import { HRC, SupplyChain, UserRole } from "../types";

interface SupplyChainViewProps {
  activeHrc: HRC | null;
  supplyChainData: SupplyChain | null;
  onSave: (hrcId: string, data: Partial<SupplyChain>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function SupplyChainView({
  activeHrc,
  supplyChainData,
  onSave,
  onNavigate,
  role
}: SupplyChainViewProps) {
  const isEditable = role === UserRole.Editor;

  const [prePositionedUsed, setPrePositionedUsed] = useState(false);
  const [itemsDispatched, setItemsDispatched] = useState("");
  const [stockValue, setStockValue] = useState<number>(0);
  const [isSaved, setIsSaved] = useState(true);

  // Sync state on load
  useEffect(() => {
    if (supplyChainData) {
      setPrePositionedUsed(supplyChainData.prePositionedUsed || false);
      // Auto hydrate some realistic text / values if prePositioned was saved as true
      if (supplyChainData.prePositionedUsed) {
        setItemsDispatched("500 Family Hygiene Kits, 250 Emergency Winterized Tents, and 1,000 thermal sleeping bags mobilized from Kabul central warehouse.");
        setStockValue(45000);
      } else {
        setItemsDispatched("");
        setStockValue(0);
      }
      setIsSaved(true);
    } else {
      setPrePositionedUsed(false);
      setItemsDispatched("");
      setStockValue(0);
      setIsSaved(true);
    }
  }, [activeHrc, supplyChainData]);

  const handleToggle = () => {
    if (!isEditable) return;
    setPrePositionedUsed((prev) => {
      const nextVal = !prev;
      if (!nextVal) {
        setItemsDispatched("");
        setStockValue(0);
      } else {
        setItemsDispatched("500 Family Hygiene Kits, 250 Emergency Winterized Tents...");
        setStockValue(45000);
      }
      return nextVal;
    });
    setIsSaved(false);
  };

  const handleSave = () => {
    if (!activeHrc) return;
    
    onSave(activeHrc.id, {
      prePositionedUsed,
      isComplete: true,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("staffing");
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Top status bar */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Truck className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-stone-900 uppercase">Supply Chain</h3>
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

      {/* Main card box containing toggle (As in screenshot 4 top) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-8 space-y-6 text-center max-w-2xl mx-auto my-4 transition-all hover:shadow-md">
        
        <div className="space-y-1">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">STOCK CHECKLIST</span>
          <h4 className="text-sm font-bold text-gray-800">Was pre-positioned stock used in this response?</h4>
        </div>

        {/* Big Switch layout */}
        <div className="flex items-center justify-center space-x-4 py-2">
          <span className={`text-xs font-bold font-sans transition-colors ${!prePositionedUsed ? "text-red-650" : "text-gray-400"}`}>No</span>
          
          <button 
            type="button"
            onClick={handleToggle}
            className={`w-14 h-7 rounded-full transition-colors relative cursor-pointer outline-hidden ${
              prePositionedUsed ? "bg-[#da291c]" : "bg-gray-300"
            }`}
          >
            <div className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
              prePositionedUsed ? "left-8" : "left-1"
            }`} />
          </button>

          <span className={`text-xs font-bold font-sans transition-colors ${prePositionedUsed ? "text-[#da291c]" : "text-gray-400"}`}>Yes</span>
        </div>

        {/* Descriptive Guidance (matches Page 4 Screenshot top exactly when No) */}
        <div className="border border-dashed border-gray-200 rounded-lg p-5 bg-gray-50/50 min-h-[60px] flex items-center justify-center">
          {!prePositionedUsed ? (
            <p className="text-xs text-gray-500 font-bold italic font-sans leading-relaxed">
              * Not applicable -- pre-positioned stock was not used during in this response.
            </p>
          ) : (
            <div className="w-full text-left space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center space-x-1.5 text-emerald-700">
                <Check className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-wider">Yes, stock has been mobilized from SCI warehouses</span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-[10.5px] font-extrabold text-gray-600 uppercase mb-1">
                    Describe Dispatched Stocks Items
                  </label>
                  <textarea
                    disabled={!isEditable}
                    value={itemsDispatched}
                    onChange={(e) => { setItemsDispatched(e.target.value); setIsSaved(false); }}
                    placeholder="Enter item types, quantities, warehouses..."
                    className="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] h-20 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-extrabold text-gray-600 uppercase mb-1">
                    Estimated Stock Value (USD)
                  </label>
                  <div className="relative max-w-xs">
                    <span className="absolute left-3 top-2 text-gray-400 text-xs font-mono">$</span>
                    <input
                      type="number"
                      disabled={!isEditable}
                      value={stockValue || ""}
                      onChange={(e) => { setStockValue(Number(e.target.value)); setIsSaved(false); }}
                      placeholder="0"
                      className="w-full bg-white border border-gray-300 rounded pl-7 pr-3 py-1.5 text-xs font-mono text-stone-950 focus:outline-none focus:ring-1 focus:ring-[#da291c]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("sector_updates")}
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
