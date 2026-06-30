import React, { useState, useEffect } from "react";
import { PhoneCall, Save, ArrowRight, UserCheck2, ShieldCheck, Mail } from "lucide-react";
import { Country, CountryFocalPoints, UserRole } from "../types";
import { DEFAULT_USERS } from "../initialData";

interface FocalPointsViewProps {
  country: Country;
  focalPointsData: CountryFocalPoints | null;
  onSave: (country: Country, data: Partial<CountryFocalPoints>) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

const SCI_CONTACS_DIRECTORY = [
  "Aakif Nazeer (Aakif.Nazeer@savethechildren.org)",
  "Basira Afzal (Basira.Afzal@savethechildren.org)",
  "Muhammad Hassan Qaiser (Hassan.Qaiser@savethechildren.org)",
  "Taimoor Khankhel (Taimoor.Khankhel@savethechildren.org)",
  "Samira Sayed (Samira.Sayed@savethechildren.org)",
  "Fahim Mayar (Fahim.Mayar@savethechildren.org)",
  "Rahimi Nadinga (Rahimi.Nadinga@savethechildren.org)",
  "Nafisa Rahimi (Nafisa.Rahimi@savethechildren.org)",
  "Ismail Duale (Ismail.Duale@savethechildren.org)",
  "Amina Gure (Amina.Gure@savethechildren.org)"
];

export function FocalPointsView({
  country,
  focalPointsData,
  onSave,
  onNavigate,
  role
}: FocalPointsViewProps) {
  const isEditable = role === UserRole.Editor;

  // Contact list states
  const [deputyLead, setDeputyLead] = useState("");
  const [deputyLeadPdq, setDeputyLeadPdq] = useState("");
  const [operationsLead, setOperationsLead] = useState("");
  const [healthLead, setHealthLead] = useState("");
  const [nutritionLead, setNutritionLead] = useState("");
  const [washLead, setWashLead] = useState("");
  const [shelterLead, setShelterLead] = useState("");
  const [educationLead, setEducationLead] = useState("");
  const [isSaved, setIsSaved] = useState(true);

  // Sync with state
  useEffect(() => {
    if (focalPointsData) {
      setDeputyLead(focalPointsData.deputyLead || "");
      setDeputyLeadPdq(focalPointsData.deputyLeadPdq || "");
      setOperationsLead(focalPointsData.operationsLead || "");
      setHealthLead(focalPointsData.healthLead || "");
      setNutritionLead(focalPointsData.nutritionLead || "");
      setWashLead(focalPointsData.washLead || "");
      setShelterLead(focalPointsData.shelterLead || "");
      setEducationLead(focalPointsData.educationLead || "");
      setIsSaved(true);
    } else {
      setDeputyLead("");
      setDeputyLeadPdq("");
      setOperationsLead("");
      setHealthLead("");
      setNutritionLead("");
      setWashLead("");
      setShelterLead("");
      setEducationLead("");
      setIsSaved(true);
    }
  }, [country, focalPointsData]);

  const handleFieldChange = (setter: React.Dispatch<React.SetStateAction<string>>, val: string) => {
    setter(val);
    setIsSaved(false);
  };

  const handleSave = () => {
    onSave(country, {
      deputyLead,
      deputyLeadPdq,
      operationsLead,
      healthLead,
      nutritionLead,
      washLead,
      shelterLead,
      educationLead,
      isComplete: true,
      updatedAt: new Date().toISOString().split('T')[0],
      updatedBy: "CurrentUser"
    });
    setIsSaved(true);
  };

  const handleSaveAndNext = () => {
    handleSave();
    onNavigate("completion_status");
  };

  const renderContactSelect = (label: string, value: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    return (
      <div className="bg-white p-4 rounded-lg border border-gray-200 hover:border-gray-350 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-tight md:max-w-xs w-full block">
          <span className="text-red-500">*</span> {label}
        </label>

        <div className="flex-1 max-w-lg w-full flex items-center space-x-2">
          <select
            disabled={!isEditable}
            value={value}
            onChange={(e) => handleFieldChange(setter, e.target.value)}
            className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c] disabled:bg-gray-55"
          >
            <option value="">-- Find Items / Assign Personnel --</option>
            {SCI_CONTACS_DIRECTORY.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Header section */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <PhoneCall className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Country Response Focal Points and Key Contacts</h3>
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

      {/* Visual directory status info */}
      <div className="bg-slate-50 border border-gray-200 rounded-lg p-3.5 text-xs flex items-center space-x-2.5">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <p className="text-[11px] text-gray-600">
          <span className="font-bold text-slate-800">Focal Directory:</span> Contacts defined here act as emergency responders and will represent the Country Office in public factsheets, SitReps, and media outputs.
        </p>
      </div>

      {/* Forms loop */}
      <div className="space-y-3">
        {renderContactSelect("Deputy Team Lead", deputyLead, setDeputyLead)}
        {renderContactSelect("Deputy Team Lead – Programs / PDQ", deputyLeadPdq, setDeputyLeadPdq)}
        {renderContactSelect("Operations Focal Point", operationsLead, setOperationsLead)}
        {renderContactSelect("Health Focal Point", healthLead, setHealthLead)}
        {renderContactSelect("Nutrition Focal Point", nutritionLead, setNutritionLead)}
        {renderContactSelect("WASH Focal Point", washLead, setWashLead)}
        {renderContactSelect("Shelter Focal Point", shelterLead, setShelterLead)}
        {renderContactSelect("Education Focal Point", educationLead, setEducationLead)}
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("supporting_images")}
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
