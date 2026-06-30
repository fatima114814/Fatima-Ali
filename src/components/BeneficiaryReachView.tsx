import React, { useState, useEffect } from "react";
import { UserCheck, Save, ArrowRight, Table, Sparkles, RefreshCw } from "lucide-react";
import { HRC, BeneficiaryReachState, UserRole } from "../types";

interface BeneficiaryReachViewProps {
  country: string;
  activeHrc: HRC | null;
  hrcs: HRC[];
  reachData: Record<string, BeneficiaryReachState>;
  onSaveBatch: (batch: Record<string, Partial<BeneficiaryReachState>>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

export function BeneficiaryReachView({
  country,
  activeHrc,
  hrcs,
  reachData,
  onSaveBatch,
  onNavigate,
  role
}: BeneficiaryReachViewProps) {
  const isEditable = role === UserRole.Editor;
  const countryHrcs = hrcs.filter((h) => h.country === country);

  // Overlap toggle state
  const [isOverlap, setIsOverlap] = useState(true);
  
  // Real time editing rows for all active HRCs of the country
  const [rows, setRows] = useState<Record<string, { boys: number; girls: number; men: number; women: number }>>({});
  const [isSaved, setIsSaved] = useState(true);

  // Sync state on load
  useEffect(() => {
    const initialRows: typeof rows = {};
    let overlapSetting = true;

    countryHrcs.forEach((hrc) => {
      const saved = reachData[hrc.id];
      if (saved) {
        initialRows[hrc.id] = {
          boys: saved.boys || 0,
          girls: saved.girls || 0,
          men: saved.men || 0,
          women: saved.women || 0
        };
        overlapSetting = saved.isOverlap;
      } else {
        initialRows[hrc.id] = { boys: 0, girls: 0, men: 0, women: 0 };
      }
    });

    setRows(initialRows);
    setIsOverlap(overlapSetting);
    setIsSaved(true);
  }, [country, reachData, hrcs]);

  const handleCellEdit = (hrcId: string, field: "boys" | "girls" | "men" | "women", val: string) => {
    const rawNum = val.replace(/[^0-9]/g, '');
    const num = rawNum ? parseInt(rawNum, 10) : 0;
    
    setRows((prev) => ({
      ...prev,
      [hrcId]: {
        ...prev[hrcId],
        [field]: num
      }
    }));
    setIsSaved(false);
  };

  const handleToggleOverlap = () => {
    if (!isEditable) return;
    setIsOverlap(prev => !prev);
    setIsSaved(false);
  };

  // Re-calculate totals
  // Column Totals
  let totalBoys = 0;
  let totalGirls = 0;
  let totalMen = 0;
  let totalWomen = 0;

  Object.keys(rows).forEach((id) => {
    const r = rows[id];
    totalBoys += r.boys;
    totalGirls += r.girls;
    totalMen += r.men;
    totalWomen += r.women;
  });

  const aggregateChildren = totalBoys + totalGirls;
  const aggregateAdults = totalMen + totalWomen;
  const aggregateTotal = aggregateChildren + aggregateAdults;

  const handleSaveAll = () => {
    const batchUpdates: Record<string, Partial<BeneficiaryReachState>> = {};
    
    Object.keys(rows).forEach((id) => {
      const r = rows[id];
      batchUpdates[id] = {
        isOverlap,
        boys: r.boys,
        girls: r.girls,
        men: r.men,
        women: r.women,
        isComplete: r.boys > 0 || r.girls > 0,
        updatedAt: new Date().toISOString().split('T')[0],
        updatedBy: "CurrentUser"
      };
    });

    onSaveBatch(batchUpdates);
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSaveAll();
    onNavigate("cluster_coordination");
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
      
      {/* Top action status panel */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <UserCheck className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Cumulative Beneficiary Reach</h3>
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

      {/* Overlap method card toggle */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5">
        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-tight mb-2">
          Beneficiary Counting Method
        </h4>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[11.5px] text-gray-500 leading-relaxed max-w-2xl font-serif">
            {isOverlap 
              ? "Counting Method: Overlap (Yes) - Beneficiaries reached once or multiple times are deduplicated based on sector participation logic to avoid double-counting."
              : "Counting Method: No Overlap - Beneficiaries were reached only once across all interventions (No beneficiary overlap exists). Outputs represent absolute discrete reach indices."
            }
          </p>

          <div className="flex items-center space-x-3 shrink-0">
            <span className="text-xs text-gray-500">Overlap?</span>
            <button
              onClick={handleToggleOverlap}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${isOverlap ? "bg-red-600" : "bg-gray-300"}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${isOverlap ? "left-7" : "left-1"}`} />
            </button>
            <span className="text-xs font-bold text-stone-900">{isOverlap ? "Yes (Deduplicated)" : "No"}</span>
          </div>
        </div>
      </div>

      {/* Aggregate metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Boys */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
          <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Boys (0-17 Years)</span>
          <h3 className="text-2xl font-black text-blue-600 mt-2 font-mono">
            {totalBoys.toLocaleString()}
          </h3>
          <p className="text-[9px] text-gray-500 mt-1">Beneficiary indicator</p>
        </div>

        {/* Girls */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
          <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Girls (0-17 Years)</span>
          <h3 className="text-2xl font-black text-rose-600 mt-2 font-mono">
            {totalGirls.toLocaleString()}
          </h3>
          <p className="text-[9px] text-gray-500 mt-1">Beneficiary indicator</p>
        </div>

        {/* Men */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
          <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Men (18+ Years)</span>
          <h3 className="text-2xl font-black text-[#555555] mt-2 font-mono">
            {totalMen.toLocaleString()}
          </h3>
          <p className="text-[9px] text-gray-500 mt-1">Beneficiary indicator</p>
        </div>

        {/* Women */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
          <span className="text-[10px] font-black tracking-wider text-gray-400 block uppercase">Women (18+ Years)</span>
          <h3 className="text-2xl font-black text-amber-700 mt-2 font-mono">
            {totalWomen.toLocaleString()}
          </h3>
          <p className="text-[9px] text-gray-500 mt-1 font-sans">Beneficiary indicator</p>
        </div>
      </div>

      {/* Editable Grid Table (Highly robust!) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-xs overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-200 bg-gray-50 flex items-center space-x-1.5 justify-between">
          <div className="flex items-center space-x-1.5">
            <Table className="w-4 h-4 text-gray-500" />
            <h4 className="text-xs font-bold text-gray-700 uppercase">Beneficiary Reach by Response</h4>
          </div>
          <p className="text-[10px] text-gray-400 italic">Editable table cell inputs dynamically sync aggregate metrics</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 text-gray-500 border-b border-gray-200 font-bold">
                <th className="p-4 uppercase tracking-wider text-[10px]">HRC#</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Boys</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Girls</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Children (Boys + Girls)</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Men</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Women</th>
                <th className="p-4 uppercase tracking-wider text-[10px]">Adults (Men + Women)</th>
                <th className="p-4 uppercase tracking-wider text-[10px] text-right">Total Reach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150">
              {countryHrcs.map((hrc) => {
                const values = rows[hrc.id] || { boys: 0, girls: 0, men: 0, women: 0 };
                const rowChildren = values.boys + values.girls;
                const rowAdults = values.men + values.women;
                const rowTotal = rowChildren + rowAdults;

                return (
                  <tr key={hrc.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-mono font-bold text-[#da291c]">{hrc.code}</td>
                    
                    {/* Boys cell */}
                    <td className="p-2">
                      <input
                        type="number"
                        disabled={!isEditable}
                        value={values.boys || 0}
                        onChange={(e) => handleCellEdit(hrc.id, "boys", e.target.value)}
                        className="w-20 font-mono text-stone-900 border border-gray-200 rounded px-2 py-1 text-center font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c] py-1.5 disabled:bg-gray-55"
                      />
                    </td>

                    {/* Girls cell */}
                    <td className="p-2">
                      <input
                        type="number"
                        disabled={!isEditable}
                        value={values.girls || 0}
                        onChange={(e) => handleCellEdit(hrc.id, "girls", e.target.value)}
                        className="w-20 font-mono text-stone-900 border border-gray-200 rounded px-2 py-1 text-center font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c] py-1.5 disabled:bg-gray-55"
                      />
                    </td>

                    {/* Computed Children */}
                    <td className="p-4 font-mono font-bold bg-[#fbfbfb] text-center text-stone-700">
                      {rowChildren.toLocaleString()}
                    </td>

                    {/* Men cell */}
                    <td className="p-2">
                      <input
                        type="number"
                        disabled={!isEditable}
                        value={values.men || 0}
                        onChange={(e) => handleCellEdit(hrc.id, "men", e.target.value)}
                        className="w-20 font-mono text-stone-900 border border-gray-200 rounded px-2 py-1 text-center font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c] py-1.5 disabled:bg-gray-55"
                      />
                    </td>

                    {/* Women cell */}
                    <td className="p-2">
                      <input
                        type="number"
                        disabled={!isEditable}
                        value={values.women || 0}
                        onChange={(e) => handleCellEdit(hrc.id, "women", e.target.value)}
                        className="w-20 font-mono text-stone-900 border border-gray-200 rounded px-2 py-1 text-center font-semibold focus:outline-none focus:ring-1 focus:ring-[#da291c] py-1.5 disabled:bg-gray-55"
                      />
                    </td>

                    {/* Computed Adults */}
                    <td className="p-4 font-mono font-bold bg-[#fbfbfb] text-center text-stone-700">
                      {rowAdults.toLocaleString()}
                    </td>

                    {/* Computed total block */}
                    <td className="p-4 font-mono font-black text-right text-stone-950 bg-red-50/20">
                      {rowTotal.toLocaleString()}
                    </td>
                  </tr>
                );
              })}

              {/* Totals row - computed automatically! */}
              <tr className="bg-neutral-150 font-black border-t-2 border-gray-300 text-stone-900">
                <td className="p-4 uppercase tracking-wider text-[10px]">Totals</td>
                <td className="p-4 font-mono">{totalBoys.toLocaleString()}</td>
                <td className="p-4 font-mono">{totalGirls.toLocaleString()}</td>
                <td className="p-4 font-mono text-stone-850 bg-neutral-100/50 text-center">
                  {aggregateChildren.toLocaleString()}
                </td>
                <td className="p-4 font-mono">{totalMen.toLocaleString()}</td>
                <td className="p-4 font-mono">{totalWomen.toLocaleString()}</td>
                <td className="p-4 font-mono text-stone-850 bg-neutral-100/50 text-center">
                  {aggregateAdults.toLocaleString()}
                </td>
                <td className="p-4 font-mono text-right text-[#da291c] bg-red-100/30">
                  {aggregateTotal.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("staffing")}
          className="text-xs bg-gray-100 hover:bg-gray-250 text-stone-750 font-bold px-4 py-2.5 rounded border border-gray-350 transition-all cursor-pointer"
        >
          Previous Unit
        </button>

        {isEditable && (
          <button
            onClick={handleSaveAll}
            disabled={isSaved}
            className={`flex items-center space-x-1.5 text-xs font-bold px-4 py-2.5 rounded border transition-all cursor-pointer ${
              isSaved 
                ? "bg-gray-100 text-gray-400 border-gray-205 cursor-default" 
                : "bg-slate-900 text-white border-slate-950 hover:bg-slate-800"
            }`}
          >
            <Save className="w-4 h-4" />
            <span>Save All Rows</span>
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
