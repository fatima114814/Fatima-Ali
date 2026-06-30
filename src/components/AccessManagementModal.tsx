import React, { useState } from "react";
import { X, Building, Plus, ToggleLeft, ShieldCheck, Trash } from "lucide-react";
import { HRC, HrcStatus, Country, Region } from "../types";

interface AccessManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  hrcs: HRC[];
  onAddHrc: (hrc: HRC) => void;
  onDeleteHrc: (id: string) => void;
}

export function AccessManagementModal({
  isOpen,
  onClose,
  hrcs,
  onAddHrc,
  onDeleteHrc
}: AccessManagementModalProps) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState<Country>(Country.Afghanistan);
  const [region, setRegion] = useState<Region>(Region.Asia);
  const [status, setStatus] = useState<HrcStatus>(HrcStatus.Active);
  
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) {
      setErrorMsg("Please populate both the unique HRC code and Response campaign name.");
      return;
    }

    // Prevent duplicates
    if (hrcs.some((h) => h.code.trim().toUpperCase() === code.trim().toUpperCase())) {
      setErrorMsg(`HRC Code "${code}" is already configured inside another active response campaign.`);
      return;
    }

    const newHrc: HRC = {
      id: "hrc-" + Math.random().toString(36).substr(2, 9),
      code: code.trim().toUpperCase(),
      name: name.trim(),
      country,
      region,
      status
    };

    onAddHrc(newHrc);
    setCode("");
    setName("");
    setErrorMsg("");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-w-2xl w-full border border-gray-150 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-2">
            <Building className="w-5 h-5 text-[#da291c] fill-[#da291c]/20" />
            <h3 className="text-sm font-black tracking-tight uppercase">HART Access Management & Campaign Registry</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-full transition-colors cursor-pointer text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Panel Scrollable */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 text-left">
          
          <div className="bg-sky-50 border border-sky-150 p-3 rounded-lg text-xs text-sky-800 flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Use this admin directory to establish active Humanitarian Response Codes (HRCs or HCCs) across regions. Once added, those codes will become reportable blocks under the selected country.
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-gray-50 border p-4 rounded-lg space-y-4">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center space-x-1">
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>Define New HRC Campaign block</span>
            </h4>

            {errorMsg && (
              <div className="p-2.5 bg-red-100 border border-red-200 text-red-700 text-xs rounded font-bold animate-shake">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Code */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                  * HRC Code (e.g. AFG-EQ1-25)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="AFG-CF1-26"
                  className="w-full bg-white border border-gray-350 rounded px-2.5 py-1.5 text-xs font-mono text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#da291c] font-bold"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                  * Initial Lifecycle status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as HrcStatus)}
                  className="w-full bg-white border border-gray-355 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]"
                >
                  {Object.values(HrcStatus).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Region */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                  * Geographic Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as Region)}
                  className="w-full bg-white border border-gray-355 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]"
                >
                  {Object.values(Region).map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              {/* Country */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                  * Country Office
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value as Country)}
                  className="w-full bg-white border border-gray-355 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]"
                >
                  {Object.values(Country).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Campaign Name */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                * Response Campaign/Emergency Activity Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Afghanistan - AFG PAK Conflict Displacement Response 2026"
                className="w-full bg-white border border-gray-350 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]"
              />
            </div>

            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white rounded font-bold px-4 py-2 text-xs transition duration-150 cursor-pointer text-center block w-full"
            >
              Add Command HRC Code
            </button>
          </form>

          {/* Current list */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Current HRC campaign register ({hrcs.length})
            </h4>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {hrcs.map((hrc) => (
                <div key={hrc.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-[#da291c]">{hrc.code}</span>
                      <span className="text-gray-400">•</span>
                      <span className="font-semibold text-gray-500 uppercase text-[9px]">{hrc.country} ({hrc.region})</span>
                    </div>
                    <p className="font-bold text-gray-800 mt-0.5">{hrc.name}</p>
                    <p className="text-[9px] text-gray-400 italic mt-0.5 font-medium">Lifecycle: {hrc.status}</p>
                  </div>

                  <button
                    onClick={() => onDeleteHrc(hrc.id)}
                    className="p-1 text-gray-400 hover:text-black hover:bg-gray-150 rounded"
                    title="Delete HRC"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t shrink-0 flex justify-end">
          <button
            onClick={onClose}
            className="border-gray-300 border bg-white hover:bg-gray-100 text-gray-750 font-bold rounded px-4 py-2 text-xs cursor-pointer shadow-xs"
          >
            Close Panel
          </button>
        </div>

      </div>
    </div>
  );
}
