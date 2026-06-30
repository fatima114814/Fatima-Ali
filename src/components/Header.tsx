import React from "react";
import { ChevronRight, Shield, RefreshCw, Layers, Calendar, ArrowLeftRight } from "lucide-react";
import { Country, Region, UserRole, HRC } from "../types";

interface HeaderProps {
  region: Region;
  country: Country;
  year: string;
  month: string;
  role: UserRole;
  userEmail: string;
  userName: string;
  activeHrc: HRC | null;
  hrcs: HRC[];
  onHrcChange: (hrc: HRC) => void;
  onRefresh?: () => void;
  onResetSession: () => void;
  onPreviousMonthImport?: () => void;
}

export function Header({
  region,
  country,
  year,
  month,
  role,
  userEmail,
  userName,
  activeHrc,
  hrcs,
  onHrcChange,
  onRefresh,
  onResetSession,
  onPreviousMonthImport
}: HeaderProps) {
  // Filter HRCs for the active country Office
  const countryHrcs = hrcs.filter((h) => h.country === country);

  const getRoleBadgeColor = (r: UserRole) => {
    switch (r) {
      case UserRole.Editor:
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case UserRole.Reviewer:
        return "bg-blue-50 text-blue-700 border-blue-200";
      case UserRole.Approver:
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shrink-0 font-sans">
      {/* Top Bar Segment with meta-parameters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-6 py-3 border-b border-gray-100 bg-[#f9fafb]">
        {/* Breadcrumb section */}
        <div className="flex flex-wrap items-center text-xs font-semibold text-gray-500 space-x-1.5 py-1">
          <span className="hover:text-gray-900 cursor-pointer">Global response</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-600 font-bold">{region}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#da291c] font-black">{country}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-800 bg-slate-200 rounded px-1.5 py-0.5 font-mono">{month} {year}</span>
        </div>

        {/* User state and logout session */}
        <div className="flex items-center space-x-3 mt-2 md:mt-0">
          <div className="text-right">
            <p className="text-[11px] font-bold text-gray-700 leading-none">
              {userName}
            </p>
            <p className="text-[10px] text-gray-500 font-mono mt-0.5">
              {userEmail}
            </p>
          </div>

          <div className="flex items-center space-x-1.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border text-center select-none uppercase tracking-wider ${getRoleBadgeColor(role)}`}>
              {role}
            </span>
            
            {role === UserRole.Editor && (
              <span className="text-[10px] bg-red-100 text-red-700 border border-red-200 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                EDITABLE
              </span>
            )}
          </div>

          <button
            onClick={onResetSession}
            className="text-xs bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 rounded px-2.5 py-1.5 font-bold transition-all duration-150 cursor-pointer"
          >
            Change Context
          </button>
        </div>
      </div>

      {/* Main Secondary Sub-Header section (HRC selection & actions) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-6 py-3.5 gap-3 bg-white">
        {/* Context Information Summary */}
        <div className="flex items-center space-x-3">
          <h2 className="text-[15px] font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
            <Layers className="w-4 h-4 text-gray-500 fill-gray-100" />
            <span>Active Response Reporting Workspace</span>
          </h2>
          {activeHrc && (
            <span className="text-xs font-mono font-medium bg-red-50 text-[#da291c] border border-red-100 px-2.5 py-0.5 rounded-md">
              HRC: {activeHrc.code}
            </span>
          )}
        </div>

        {/* Workspace controls */}
        {countryHrcs.length > 0 ? (
          <div className="flex items-center space-x-3 shrink-0">
            {/* HRC Context Selector Dropdown */}
            {activeHrc && (
              <div className="flex items-center space-x-2">
                <label className="text-xs font-bold text-gray-500">HRC:</label>
                <select
                  value={activeHrc.id}
                  onChange={(e) => {
                    const hrc = countryHrcs.find((h) => h.id === e.target.value);
                    if (hrc) onHrcChange(hrc);
                  }}
                  className="bg-white border border-gray-300 rounded-md px-2.5 py-1.5 text-xs text-stone-950 font-bold focus:ring-1 focus:ring-[#da291c] focus:outline-none shadow-xs"
                >
                  {countryHrcs.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.code} - {h.name.length > 30 ? h.name.slice(0, 30) + "..." : h.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Back to previous month data loader */}
            {onPreviousMonthImport && (
              <button
                onClick={onPreviousMonthImport}
                className="flex items-center space-x-1.5 text-xs bg-[#f4f4f4] hover:bg-gray-250 text-[#3a3a3a] border border-[#d5d5d5] hover:border-gray-400 rounded-md px-3 py-1.5 font-semibold transition-all duration-150 cursor-pointer"
                title="Poput-fill data fields from previous saved month to save typing effort."
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Previous Month Data</span>
              </button>
            )}

            {onRefresh && (
              <button
                onClick={onRefresh}
                className="p-1.5 text-gray-500 hover:text-gray-900 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
                title="Refresh page states"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1.5 rounded-md border border-amber-200">
            No active humanitarian responses found for {country}. Use Access Management to define HRC codes.
          </div>
        )}
      </div>
    </header>
  );
}
