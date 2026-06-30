import React, { useState, useEffect } from "react";
import { Info, LogIn, Users, FileText, Globe, Key, ShieldAlert } from "lucide-react";
import { Region, Country, UserRole, UserProfile } from "../types";
import { DEFAULT_USERS, MONTHS, YEARS } from "../initialData";
import { Logo } from "./Logo";

interface LoginScreenProps {
  onLogin: (context: {
    region: Region;
    country: Country;
    year: string;
    month: string;
    role: UserRole;
    userEmail: string;
    userName: string;
  }) => void;
  initialContext?: any;
}

const REGION_COUNTRIES: Record<Region, Country[]> = {
  [Region.Asia]: [Country.Afghanistan, Country.Yemen],
  [Region.EastAndSouthernAfrica]: [Country.Somalia, Country.Ethiopia, Country.SouthSudan],
  [Region.WestAndCentralAfrica]: [Country.SouthSudan],
  [Region.MiddleEastAndEasternEurope]: [Country.GazaOpt],
  [Region.LatinAmericaAndCaribbean]: [Country.GazaOpt]
};

export function LoginScreen({ onLogin, initialContext }: LoginScreenProps) {
  // Region & Country states
  const [selectedRegion, setSelectedRegion] = useState<Region>(Region.Asia);
  const [selectedCountry, setSelectedCountry] = useState<Country>(Country.Afghanistan);
  const [reportingYear, setReportingYear] = useState<string>("2026");
  const [reportingMonth, setReportingMonth] = useState<string>("August");
  const [userRole, setUserRole] = useState<UserRole>(UserRole.Editor);
  
  // Custom email or login-as select
  const [selectedProfileIndex, setSelectedProfileIndex] = useState<number>(0);
  const [customEmail, setCustomEmail] = useState<string>(DEFAULT_USERS[0].email);
  const [customName, setCustomName] = useState<string>(DEFAULT_USERS[0].name);

  // Update country choices based on selected region
  useEffect(() => {
    const countries = REGION_COUNTRIES[selectedRegion];
    if (countries && countries.length > 0) {
      setSelectedCountry(countries[0]);
    }
  }, [selectedRegion]);

  // Sync profile selection role & email
  useEffect(() => {
    const profile = DEFAULT_USERS[selectedProfileIndex];
    if (profile) {
      setCustomEmail(profile.email);
      setCustomName(profile.name);
      setUserRole(profile.role);
    }
  }, [selectedProfileIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      region: selectedRegion,
      country: selectedCountry,
      year: reportingYear,
      month: reportingMonth,
      role: userRole,
      userEmail: customEmail,
      userName: customName
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 selection:bg-red-200">
      <div className="max-w-6xl w-full bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Info Column */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-br from-white via-slate-50 to-gray-100 relative">
          
          {/* Brand header */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-100">
            <Logo size="md" theme="red" />
            <span className="text-[10px] text-gray-500 font-mono tracking-tight bg-gray-200 px-2 py-1 rounded">
              SECURE PLATFORM
            </span>
          </div>

          {/* Slogan area */}
          <div className="my-8 space-y-4">
            <div className="inline-block bg-red-50 text-[#da291c] font-sans text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              SAVE THE CHILDREN
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-950 font-sans tracking-tight leading-none">
              Welcome to <span className="text-[#da291c]">HART</span>
            </h1>
            <p className="text-lg text-gray-700 font-sans font-medium">
              Humanitarian Analysis & Reporting Tool
            </p>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl font-sans">
              Capture response updates, generate situation reports, and provide actionable humanitarian intelligence across Save the Children global operations.
            </p>
          </div>

          {/* Graphic Banner Simulation */}
          <div className="border border-slate-200 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-5 flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-[#da291c] flex items-center justify-center text-white shrink-0 font-bold text-lg shadow-sm">
              SCI
            </div>
            <div>
              <p className="text-xs text-[#da291c] font-bold uppercase tracking-widest font-sans">WE ARE THERE</p>
              <h4 className="text-sm font-extrabold text-slate-800 font-sans">THERE FOR CHILDREN</h4>
              <p className="text-xs text-slate-600 mt-0.5">Track progress, manage Humanitarian Categorization Codes, and verify indicators in real time.</p>
            </div>
          </div>

          {/* HART Outputs Description Grid */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-4">HART OUTPUTS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 bg-white shadow-xs">
                <div className="p-2 rounded-md bg-red-100 text-[#da291c] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-stone-900 leading-tight">Situation Reports (SitRep)</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">Comprehensive reports on the humanitarian status.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 bg-white shadow-xs">
                <div className="p-2 rounded-md bg-blue-100 text-blue-600 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-stone-900 leading-tight">Humanitarian Snapshot</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">Key maps, figures and highlights in a factsheet.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 bg-white shadow-xs">
                <div className="p-2 rounded-md bg-emerald-100 text-emerald-600 shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-stone-900 leading-tight">External Factsheets</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">Critical response briefings for donors and stakeholders.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 bg-white shadow-xs">
                <div className="p-2 rounded-md bg-amber-100 text-amber-600 shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-stone-900 leading-tight">Program & Sector Updates</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">Track multi-sector progress, health metrics & WASH.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Get Started / Selector Column */}
        <div className="lg:col-span-5 p-8 md:p-10 bg-slate-900 text-white flex flex-col justify-between border-l border-slate-800">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#da291c] uppercase mb-1">GET STARTED</p>
            <h2 className="text-xl font-bold tracking-tight text-white font-sans">
              Select your reporting context
            </h2>
            <p className="text-xs text-slate-400 mt-1 mb-6">
              Establish your target office parameters to begin drafting or authorization.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Region Selector */}
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  * Region
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value as Region)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-[#da291c] focus:outline-none"
                >
                  {Object.values(Region).map((region) => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              {/* Country Selector */}
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  * Country Office
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value as Country)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-[#da291c] focus:outline-none"
                >
                  {(REGION_COUNTRIES[selectedRegion] || [Country.Afghanistan]).map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              {/* Year & Month rows */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    * Reporting Year
                  </label>
                  <select
                    value={reportingYear}
                    onChange={(e) => setReportingYear(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-[#da291c] focus:outline-none"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                    * Reporting Month
                  </label>
                  <select
                    value={reportingMonth}
                    onChange={(e) => setReportingMonth(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-[#da291c] focus:outline-none"
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* User Roles with Info icon */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                    * User Role
                  </label>
                  <div className="group relative flex items-center text-slate-400 hover:text-white cursor-pointer">
                    <Info className="w-3.5 h-3.5" />
                    <div className="hidden group-hover:block absolute bottom-5 right-0 w-52 bg-slate-950 text-[10px] text-slate-300 p-2 rounded shadow-xl leading-relaxed z-30 border border-slate-700">
                      Editor (can edit reports), Reviewer (can approve/reject draft for endorsement), Approver (signs off and publishes).
                    </div>
                  </div>
                </div>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as UserRole)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-[#da291c] focus:outline-none"
                >
                  {Object.values(UserRole).map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              {/* Admin test preset selector */}
              <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 mt-2 space-y-2">
                <div className="flex items-center space-x-1.5 text-sky-400">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest">Admin Quick Login As</span>
                </div>
                
                <select
                  value={selectedProfileIndex}
                  onChange={(e) => setSelectedProfileIndex(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-md px-2 py-1.5 text-[11px] focus:ring-1 focus:ring-[#da291c] focus:outline-none"
                >
                  {DEFAULT_USERS.map((user, idx) => (
                    <option key={user.email} value={idx}>
                      {user.name} ({user.role})
                    </option>
                  ))}
                </select>
                
                <div className="text-[10px] text-slate-400 font-mono flex flex-col space-y-0.5 mt-2">
                  <span>Email: {customEmail}</span>
                  <span>Preset Authority: {DEFAULT_USERS[selectedProfileIndex]?.countries.join(", ") || "All"}</span>
                </div>
              </div>

              {/* Log In Trigger */}
              <button
                type="submit"
                className="w-full bg-[#da291c] hover:bg-red-700 active:bg-red-800 text-white rounded-md py-2.5 px-4 text-xs font-bold transition-all duration-150 shadow-md flex items-center justify-center space-x-2 mt-4 cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Log In & Initialize Session</span>
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-slate-800 text-center flex flex-col space-y-1">
            <span className="text-[10px] text-slate-500 font-mono">
              HART SECURE CONTAINER INGRESS 
            </span>
            <span className="text-[9px] text-slate-400">
              This environment is strictly configured for organizational preview. All authentication actions are logged transparently for regulatory compliance compliance audits.
            </span>
            <span className="text-[9px] text-amber-500 mt-1 font-semibold">
              App Version 3.220626.01
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
