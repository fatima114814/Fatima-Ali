import React, { useState } from "react";
import { 
  Building, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Users, 
  FileCheck, 
  HelpCircle,
  Clock,
  ExternalLink,
  Plus,
  BarChart2,
  TrendingUp,
  Shield,
  Layers,
  Activity,
  Cpu,
  Smartphone,
  Check,
  RotateCcw,
  BookOpen,
  MapPin,
  Calendar,
  Sparkles,
  Inbox,
  AlertTriangle,
  Play,
  Share2,
  Bookmark,
  FileDown
} from "lucide-react";
import { HRC, Country, ReportStatus, SubmissionWorkflow, UserRole } from "../types";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";

interface DashboardViewProps {
  country: Country;
  hrcs: HRC[];
  onAddHrc: (hrc: HRC) => void;
  onDeleteHrc: (id: string) => void;
  role: UserRole;
  onNavigate: (view: string) => void;
}

export function DashboardView({
  country,
  hrcs,
  onAddHrc,
  onDeleteHrc,
  role,
  onNavigate
}: DashboardViewProps) {
  // Navigation active tab for dashboards: 'executive' | 'operational' | 'sector' | 'field' | 'admin'
  const [activeTab, setActiveTab] = useState<string>("executive");

  // SECTOR DASHBOARD: Selected Sector
  const [selectedSector, setSelectedSector] = useState<string>("Health");

  // FIELD DASHBOARD: Form simulator toggles
  const [fieldReportSubmitted, setFieldReportSubmitted] = useState(false);
  const [fieldIncidentReported, setFieldIncidentReported] = useState(false);
  const [fieldStoryConsent, setFieldStoryConsent] = useState(false);
  const [fieldStorySubmitted, setFieldStorySubmitted] = useState(false);

  // Executive Map Interaction state
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Buurhakaba");
  const [mapOverlayMode, setMapOverlayMode] = useState<boolean>(true);

  // Benchmarking comparisons list (Section 9A.2.3 Interactivity)
  const [compareMode, setCompareMode] = useState(false);
  const [savedFiltersCount, setSavedFiltersCount] = useState(0);

  // Helper for workflow status badges
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "Published":
        return "text-emerald-700 bg-emerald-50 border border-emerald-250";
      case "Approved":
        return "text-purple-700 bg-purple-50 border border-purple-250";
      case "Reviewed":
        return "text-blue-700 bg-blue-50 border border-blue-250";
      case "Submitted":
        return "text-amber-700 bg-amber-50 border border-amber-250";
      default:
        return "text-gray-650 bg-gray-50 border border-gray-250";
    }
  };

  // Preloaded chart datasets
  const reach12MonthTrend = [
    { month: "Jun 25", reached: 110, target: 218 },
    { month: "Jul 25", reached: 140, target: 218 },
    { month: "Aug 25", reached: 180, target: 218 },
    { month: "Sep 25", reached: 230, target: 218 },
    { month: "Oct 25", reached: 280, target: 218 },
    { month: "Nov 25", reached: 320, target: 218 },
    { month: "Dec 25", reached: 390, target: 218 },
    { month: "Jan 26", reached: 430, target: 218 },
    { month: "Feb 26", reached: 460, target: 218 },
    { month: "Mar 26", reached: 505, target: 218 },
    { month: "Apr 26", reached: 540, target: 218 },
    { month: "May 26", reached: 577, target: 218 },
  ];

  const fundingGaugeData = [
    { name: "Funding Secured", value: 169 }, // 19.8% of 852M
    { name: "Gap Remaining", value: 683 }
  ];

  const sectorReachDataset = [
    { sector: "Health", boys: 45000, girls: 51000, men: 38000, women: 46000 },
    { sector: "Nutrition", boys: 12000, girls: 15000, men: 6000, women: 9000 },
    { sector: "WASH", boys: 62000, girls: 68000, men: 44000, women: 56000 },
    { sector: "Shelter", boys: 22000, girls: 24000, men: 18000, women: 21000 },
    { sector: "FSL", boys: 88000, girls: 92000, men: 64000, women: 76000 },
    { sector: "Cash", boys: 31000, girls: 34000, men: 24000, women: 28000 },
    { sector: "CP", boys: 11000, girls: 13000, men: 4000, women: 6000 },
    { sector: "Education", boys: 21000, girls: 23000, men: 8000, women: 12000 },
  ];

  // Map districts mock dataset (geospatial IPC mapping)
  const districtsSomalia = [
    { name: "Buurhakaba", ipc: "Phase 4 (Emergency)", color: "bg-red-500 hover:bg-red-600 border-red-700", population: "312,000", famineRisk: "HIGH ⚠️", reach: "240,000" },
    { name: "Baidoa", ipc: "Phase 3 (Crisis)", color: "bg-orange-500 hover:bg-orange-650 border-orange-700", population: "418,000", famineRisk: "MEDIUM ⚠️", reach: "185,000" },
    { name: "Kismayo", ipc: "Phase 3 (Crisis)", color: "bg-orange-500 hover:bg-orange-650 border-orange-700", population: "225,000", famineRisk: "LOW", reach: "120,000" },
    { name: "Garowe", ipc: "Phase 2 (Stressed)", color: "bg-yellow-400 hover:bg-yellow-500 border-yellow-600", population: "145,000", famineRisk: "NONE", reach: "42,000" },
    { name: "Mogadishu", ipc: "Phase 1 (Minimal)", color: "bg-emerald-500 hover:bg-emerald-600 border-emerald-700", population: "1,200,000", famineRisk: "NONE", reach: "410,000" }
  ];

  const selectedDistrictData = districtsSomalia.find(d => d.name === selectedDistrict) || districtsSomalia[0];

  return (
    <div className="space-y-6 font-sans p-1 select-none">
      
      {/* 5-Tabs Navigation for Dashboards (Section 9A.1) */}
      <div className="bg-[#fcfcfc] border border-gray-200 rounded-lg p-1.5 flex flex-wrap gap-1">
        <button
          onClick={() => setActiveTab("executive")}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded font-sans text-xs font-bold transition-all ${
            activeTab === "executive"
              ? "bg-[#da291c] text-white shadow-xs"
              : "text-gray-650 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <BarChart2 className="w-4 h-4 shrink-0" />
          <span>1. Executive Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab("operational")}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded font-sans text-xs font-bold transition-all ${
            activeTab === "operational"
              ? "bg-[#da291c] text-white shadow-xs"
              : "text-gray-650 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <TrendingUp className="w-4 h-4 shrink-0" />
          <span>2. Operational Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab("sector")}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded font-sans text-xs font-bold transition-all ${
            activeTab === "sector"
              ? "bg-[#da291c] text-white shadow-xs"
              : "text-gray-650 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>3. Sector Dashboards</span>
        </button>

        <button
          onClick={() => setActiveTab("field")}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded font-sans text-xs font-bold transition-all ${
            activeTab === "field"
              ? "bg-[#da291c] text-white shadow-xs"
              : "text-gray-650 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>4. Field Dashboard (Mobile)</span>
        </button>

        <button
          onClick={() => setActiveTab("admin")}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded font-sans text-xs font-bold transition-all ${
            activeTab === "admin"
              ? "bg-[#da291c] text-white shadow-xs"
              : "text-gray-650 hover:bg-gray-100 hover:text-gray-900"
          }`}
        >
          <Shield className="w-4 h-4 shrink-0" />
          <span>5. Admin Health Dashboard</span>
        </button>
      </div>

      {/* Interactivity Control Bar (Section 9A.2.3) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 border border-gray-200 rounded-lg text-xs font-sans">
        <div className="flex items-wrap items-center gap-3">
          <span className="font-extrabold text-stone-900 uppercase">Dashboard controls:</span>
          
          <button 
            onClick={() => setCompareMode(!compareMode)}
            className={`px-3 py-1.5 rounded font-bold border transition-colors flex items-center space-x-1 cursor-pointer ${
              compareMode ? "bg-red-50 text-red-700 border-red-200" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
          >
            <span>{compareMode ? "Comparing: May vs Apr 2026" : "Compare Previous Period"}</span>
          </button>

          <button 
            onClick={() => setSavedFiltersCount(count => count + 1)}
            className="px-3 py-1.5 rounded font-bold border bg-white text-gray-700 border-gray-300 hover:bg-gray-50 flex items-center space-x-1 cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-gray-450" />
            <span>Save Current View Filters ({savedFiltersCount})</span>
          </button>
        </div>

        <button 
          onClick={() => alert("Generating print-optimized, branded PDF report from dashboard widgets...")}
          className="bg-slate-900 hover:bg-slate-800 text-white rounded font-bold px-3 py-1.5 flex items-center space-x-1.5 cursor-pointer shadow-sm"
        >
          <FileDown className="w-4 h-4" />
          <span>Export PDF Dashboard</span>
        </button>
      </div>

      {/* 1. EXECUTIVE DASHBOARD TAB */}
      {activeTab === "executive" && (
        <div className="space-y-6">
          
          {/* Top KPI row with deltas (Section 9A.2.1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <div className="bg-white p-4.5 rounded-lg border border-gray-200 flex flex-col justify-between hover:border-red-300 transition-all">
              <div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">People in Need (PiN)</span>
                <h3 className="text-2xl font-black text-stone-900 mt-1">6.0 M</h3>
              </div>
              <span className="text-[10px] font-extrabold text-emerald-700 mt-2 flex items-center">
                ▲ 2% vs last month
              </span>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200 flex flex-col justify-between hover:border-red-300 transition-all">
              <div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">YTD Reach (Total)</span>
                <h3 className="text-2xl font-black text-[#da291c] mt-1">577 K</h3>
              </div>
              <span className="text-[10px] font-extrabold text-emerald-700 mt-2 flex items-center">
                ▲ 5% vs last month
              </span>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200 flex flex-col justify-between hover:border-red-300 transition-all">
              <div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Coverage % (Reach/Target)</span>
                <h3 className="text-2xl font-black text-blue-800 mt-1">24.0 %</h3>
              </div>
              <span className="text-[10px] font-extrabold text-amber-700 mt-2 flex items-center">
                ▼ 1% vs last month
              </span>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200 flex flex-col justify-between hover:border-red-300 transition-all">
              <div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Funding Secured %</span>
                <h3 className="text-2xl font-black text-emerald-700 mt-1">19.8 %</h3>
              </div>
              <span className="text-[10px] font-extrabold text-amber-700 mt-2 flex items-center">
                ▼ 0.5% vs last month
              </span>
            </div>

            <div className="bg-[#da291c] text-white p-4.5 rounded-lg flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-[10px] font-black text-white/70 uppercase tracking-widest block">Active Responses</span>
                <h3 className="text-2xl font-black mt-1">13</h3>
              </div>
              <span className="text-[10px] font-bold text-white/90 mt-2">
                Emergency responses active
              </span>
            </div>

          </div>

          {/* Reach vs Target Line chart & Funding Gauge Speedometer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Reach vs Target (Trend) line chart */}
            <div className="lg:col-span-8 bg-white p-5 rounded-lg border border-gray-200 text-left">
              <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">REACH vs TARGET (TREND)</span>
              <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-4">12-Month Cumulative Response Progress (thousands)</h4>
              
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={reach12MonthTrend} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#888" }} />
                    <YAxis tick={{ fontSize: 9, fill: "#888" }} />
                    <Tooltip contentStyle={{ fontSize: 11 }} />
                    <Legend wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                    <Line type="monotone" dataKey="reached" stroke="#da291c" strokeWidth={2.5} name="Reached YTD" activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="target" stroke="#a3a3a3" strokeDasharray="5 5" name="HCT Plan Target" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Funding Gauge (Circular representation) */}
            <div className="lg:col-span-4 bg-white p-5 rounded-lg border border-gray-200 text-left flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">FUNDING GAUGE</span>
                <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-2">HCT Target vs Secured vs Spend</h4>
              </div>

              <div className="flex flex-col items-center justify-center flex-1 my-3">
                <div className="h-32 w-32 relative flex items-center justify-center">
                  {/* Recharts Pie rendering donut gauge */}
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={fundingGaugeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={52}
                        startAngle={180}
                        endAngle={0}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="absolute text-center mt-3">
                    <span className="text-lg font-black text-stone-900">19.8%</span>
                    <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-0.5">Secured</span>
                  </div>
                </div>

                <div className="w-full space-y-1.5 text-xs font-semibold text-gray-500">
                  <div className="flex justify-between items-center text-[11px] leading-tight">
                    <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500 mr-1.5" />Secured</span>
                    <span className="font-mono text-stone-950">$169M</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] leading-tight">
                    <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-[#da291c] mr-1.5" />Spent to date</span>
                    <span className="font-mono text-stone-950">$85M</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] leading-tight border-t pt-1">
                    <span className="text-[10px]">Total Funding Target</span>
                    <span className="font-bold text-stone-950 font-mono">$852M</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* IPC Phase Map, Outbreaks, Cluster Performance, Key Stories */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* IPC Phase Map (Somalia - District level choropleth mockup) */}
            <div className="lg:col-span-6 bg-white p-5 rounded-lg border border-gray-200 text-left">
              <div className="flex justify-between items-center pb-2 border-b mb-3">
                <div>
                  <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">IPC PHASE MAP (SOMALIA - DISTRICT LEVEL)</span>
                  <h4 className="text-xs font-bold text-stone-900 mt-0.5">District Geospatial Food Security Status</h4>
                </div>
                <div className="flex items-center space-x-1.5 text-[10px]">
                  <span className="font-semibold text-gray-500">Choropleth Toggle</span>
                  <input
                    type="checkbox"
                    checked={mapOverlayMode}
                    onChange={(e) => setMapOverlayMode(e.target.checked)}
                    className="h-3.5 w-3.5 text-[#da291c]"
                  />
                </div>
              </div>

              {/* Graphical grid representing Somali districts */}
              <div className="grid grid-cols-5 gap-2.5 py-2">
                {districtsSomalia.map(dist => (
                  <button
                    key={dist.name}
                    onClick={() => setSelectedDistrict(dist.name)}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      selectedDistrict === dist.name 
                        ? "ring-2 ring-[#da291c] ring-offset-1 font-extrabold shadow-sm scale-[1.02]" 
                        : "border-gray-250 hover:bg-gray-50"
                    }`}
                  >
                    <div className={`h-2.5 w-full rounded-full ${mapOverlayMode ? dist.color : "bg-gray-300"} mb-2 relative`}>
                      {dist.name === "Buurhakaba" && (
                        <span className="absolute -top-1 -right-1 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                        </span>
                      )}
                    </div>
                    <span className="block text-[10px] truncate text-stone-900 font-bold">{dist.name}</span>
                  </button>
                ))}
              </div>

              {/* Selected District Details */}
              <div className="mt-4 p-3 bg-red-50/50 border border-red-150 rounded-lg text-xs leading-relaxed">
                <div className="flex justify-between items-center">
                  <span className="font-black text-[#da291c] uppercase tracking-wide">Selected District: {selectedDistrictData.name}</span>
                  {selectedDistrictData.name === "Buurhakaba" && (
                    <span className="bg-red-650 text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase animate-pulse">
                      Famine Risk Alert ⚠️
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mt-2.5">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold">IPC Phase status</span>
                    <span className="font-extrabold text-stone-900">{selectedDistrictData.ipc}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold">Total Population</span>
                    <span className="font-extrabold text-stone-900">{selectedDistrictData.population}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold">Durable Reach</span>
                    <span className="font-extrabold text-[#da291c]">{selectedDistrictData.reach}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold">Famine Score Risk</span>
                    <span className={`font-bold ${selectedDistrictData.famineRisk.includes("HIGH") ? "text-red-700 animate-pulse font-black" : "text-stone-750"}`}>{selectedDistrictData.famineRisk}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Disease Outbreaks, Cluster gauge & key stories */}
            <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Disease surveillance */}
              <div className="bg-white p-4.5 rounded-lg border border-gray-200 text-left flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">DISEASE SURVEILLANCE</span>
                  <h4 className="text-xs font-bold text-stone-900 mt-0.5">Active Outbreak Tracker</h4>
                </div>

                <div className="space-y-1.5 my-3 text-xs leading-none">
                  <div className="flex justify-between items-center py-1 border-b">
                    <span className="font-bold">Cholera</span>
                    <span className="font-mono text-red-700 font-extrabold">138 cases</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b">
                    <span className="font-bold">Diphtheria</span>
                    <span className="font-mono text-red-700 font-extrabold">724 cases</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b">
                    <span className="font-bold">Measles</span>
                    <span className="font-mono text-[#da291c] font-bold">369 cases</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="font-bold">Polio</span>
                    <span className="font-bold text-amber-700">Assessing...</span>
                  </div>
                </div>

                <button
                  onClick={() => alert("Toggling outbreak geo-spatial overlay in the main layout...")}
                  className="w-full bg-[#f4f4f4] hover:bg-gray-200 text-stone-950 font-bold py-1.5 text-[10px] rounded border border-gray-300 transition-colors uppercase tracking-wider"
                >
                  Map Overlay Toggle
                </button>
              </div>

              {/* Cluster performance */}
              <div className="bg-white p-4.5 rounded-lg border border-gray-200 text-left flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">CLUSTER PERFORMANCE</span>
                  <h4 className="text-xs font-bold text-stone-900 mt-0.5">Somalia Priority Districts (21)</h4>
                </div>

                <div className="space-y-2.5 my-3 text-xs font-semibold">
                  <div>
                    <div className="flex justify-between mb-0.5 text-[10px] text-gray-500 uppercase">
                      <span>Below 25% Coverage (Highlight)</span>
                      <span className="text-red-700 font-black">15 / 21 Districts</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-[#da291c] h-1.5 rounded-full" style={{ width: '71%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-0.5 text-[10px] text-gray-500 uppercase">
                      <span>Districts with no response</span>
                      <span className="text-amber-700 font-black">1 / 21 District</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '5%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 text-red-700 p-1.5 rounded text-[9px] font-extrabold text-center uppercase border border-red-150">
                  Critical Intervention Gaps flagged
                </div>
              </div>

              {/* Human interest story */}
              <div className="bg-white p-4.5 rounded-lg border border-gray-200 text-left md:col-span-2 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">KEY HUMAN INTEREST STORY</span>
                    <h4 className="text-xs font-bold text-stone-900 mt-0.5">Buurhakaba Displacement Journey</h4>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
                    GDPR Consent Obtained ✓
                  </span>
                </div>

                <div className="py-2.5 flex items-start space-x-3 text-xs">
                  <div className="w-16 h-16 rounded bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6 text-white/70" />
                  </div>
                  <div>
                    <h5 className="font-bold text-stone-850">"Shanbaqol's recovery" - Mohamed, Salma</h5>
                    <p className="text-gray-500 text-[11px] leading-snug mt-1 font-serif">
                      "After river Juba flooded our fields, we had nothing left. The cash program has let us buy fresh maize and secure safe water for our newborn baby..."
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-2 border-t">
                  <span>Photo Credit: OCHA/Guled Issa</span>
                  <button onClick={() => alert("Opening full story details and photo consent registry logs...")} className="text-[#da291c] font-bold uppercase tracking-wider">Read More</button>
                </div>
              </div>

            </div>

          </div>

          {/* Sector Performance Matrix (Section 9A.2.1) */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 text-left">
            <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">SECTOR PERFORMANCE MATRIX</span>
            <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-4">Click any sector to open its detailed performance parameters</h4>
            
            <div className="overflow-x-auto border rounded border-gray-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f9f9f9] text-gray-650 font-bold uppercase text-[10px] tracking-wide border-b">
                  <tr>
                    <th className="p-3">Emergency Sector</th>
                    <th className="p-3">HCT Target Plan</th>
                    <th className="p-3">Reached YTD</th>
                    <th className="p-3">% Target Reach</th>
                    <th className="p-3">Operational Constraints / Key Challenges Flagged</th>
                  </tr>
                </thead>
                <tbody className="divide-y font-semibold text-stone-850">
                  <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => { setActiveTab("sector"); setSelectedSector("Health"); }}>
                    <td className="p-3 font-bold text-stone-950 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#da291c]" />
                      <span>Health</span>
                    </td>
                    <td className="p-3 font-mono">800,000</td>
                    <td className="p-3 font-mono">180,000</td>
                    <td className="p-3 font-mono text-[#da291c] font-black">23.0%</td>
                    <td className="p-3 text-red-700">Drug shortages, lab capacity, 500+ facilities closed in Somalia</td>
                  </tr>

                  <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => { setActiveTab("sector"); setSelectedSector("Nutrition"); }}>
                    <td className="p-3 font-bold text-stone-950 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#da291c]" />
                      <span>Nutrition</span>
                    </td>
                    <td className="p-3 font-mono">1,880,000</td>
                    <td className="p-3 font-mono">420,000</td>
                    <td className="p-3 font-mono text-[#da291c] font-black">22.0%</td>
                    <td className="p-3 text-red-700">500 facilities closed, therapeutic stock-out delays</td>
                  </tr>

                  <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => { setActiveTab("sector"); setSelectedSector("WASH"); }}>
                    <td className="p-3 font-bold text-stone-950 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#da291c]" />
                      <span>WASH</span>
                    </td>
                    <td className="p-3 font-mono">1,200,000</td>
                    <td className="p-3 font-mono">280,000</td>
                    <td className="p-3 font-mono text-[#da291c] font-black">23.0%</td>
                    <td className="p-3 text-amber-700">Low funding secured, fuel shortage for borehole generators</td>
                  </tr>

                  <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => { setActiveTab("sector"); setSelectedSector("Shelter"); }}>
                    <td className="p-3 font-bold text-stone-950 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-400" />
                      <span>Shelter</span>
                    </td>
                    <td className="p-3 font-mono">500,000</td>
                    <td className="p-3 font-mono">110,000</td>
                    <td className="p-3 font-mono text-slate-800">22.0%</td>
                    <td className="p-3 text-gray-500">NFI kits supply transit delays along borders</td>
                  </tr>

                  <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => { setActiveTab("sector"); setSelectedSector("FSL"); }}>
                    <td className="p-3 font-bold text-stone-950 flex items-center space-x-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#da291c]" />
                      <span>FSL (Food Security & Livelihoods)</span>
                    </td>
                    <td className="p-3 font-mono">1,500,000</td>
                    <td className="p-3 font-mono">380,000</td>
                    <td className="p-3 font-mono text-[#da291c] font-black">25.0%</td>
                    <td className="p-3 text-red-700">High food prices inflations (+20% in local markets)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Security Status Ticker (Section 9A.2.1) */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 flex items-center justify-between text-xs font-sans">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-red-650 shrink-0" />
              <span className="font-black text-[#da291c] uppercase tracking-wide">SECURITY METRICS TICKER:</span>
              <span className="text-gray-700 font-medium">⚠️ Response Status: Stable | ⚠️ 3 active incidents reported this week</span>
            </div>
            <span className="bg-red-650 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase">
              FUNDING STATUS: CRITICAL ●
            </span>
          </div>

        </div>
      )}

      {/* 2. OPERATIONAL DASHBOARD TAB */}
      {activeTab === "operational" && (
        <div className="space-y-6 text-left">
          
          {/* Monthly Reach statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Monthly Reach</span>
              <h3 className="text-2xl font-black text-[#da291c] mt-1">100,375</h3>
              <p className="text-[10px] text-gray-500 mt-1">Beneficiaries reached in active period</p>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block">New Beneficiaries Registered</span>
              <h3 className="text-2xl font-black text-emerald-700 mt-1">+12,500</h3>
              <p className="text-[10px] text-gray-500 mt-1">New families logged during month</p>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest block">Drop-Outs / Terminated</span>
              <h3 className="text-2xl font-black text-red-700 mt-1">-2,300</h3>
              <p className="text-[10px] text-gray-500 mt-1">Transited out of emergency threshold</p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Reach by Sector Stacked Bar Chart */}
            <div className="lg:col-span-8 bg-white p-5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">REACH BY SECTOR (STACKED BAR)</span>
              <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-4">Disaggregated reach metrics (Boys, Girls, Men, Women) per sector</h4>
              
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sectorReachDataset} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="sector" tick={{ fontSize: 9, fill: "#888" }} />
                    <YAxis tick={{ fontSize: 9, fill: "#888" }} />
                    <Tooltip contentStyle={{ fontSize: 11 }} />
                    <Legend wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                    <Bar dataKey="boys" stackId="a" fill="#1d4ed8" name="Boys" />
                    <Bar dataKey="girls" stackId="a" fill="#3b82f6" name="Girls" />
                    <Bar dataKey="men" stackId="a" fill="#f59e0b" name="Men" />
                    <Bar dataKey="women" stackId="a" fill="#10b981" name="Women" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Geographic Coverage Heatmap */}
            <div className="lg:col-span-4 bg-white p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">GEOGRAPHIC COVERAGE HEATMAP</span>
                <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-2">District Coverage reporting states</h4>
              </div>

              <div className="space-y-2 my-2 text-xs font-bold">
                <div className="p-2 border rounded bg-emerald-50 border-emerald-150 flex justify-between items-center">
                  <span>Buurhakaba (Bay)</span>
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-black">COMPLETE (100%)</span>
                </div>
                <div className="p-2 border rounded bg-emerald-50 border-emerald-150 flex justify-between items-center">
                  <span>Baidoa (Bay)</span>
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-black">COMPLETE (100%)</span>
                </div>
                <div className="p-2 border rounded bg-red-50 border-red-150 flex justify-between items-center">
                  <span>Kismayo (Juba)</span>
                  <span className="text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-black animate-pulse">DRAFT REVISION (40%)</span>
                </div>
                <div className="p-2 border rounded bg-gray-50 border-gray-200 flex justify-between items-center">
                  <span>Garowe (Nugaal)</span>
                  <span className="text-[9px] bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-black">PENDING SYNC</span>
                </div>
              </div>

              <div className="text-[9px] text-gray-400 font-mono text-center">
                Refreshed automatically every 15 minutes.
              </div>
            </div>

          </div>

          {/* MEAL indicators pipeline & Deadlines & Logistic metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* MEAL indicators */}
            <div className="lg:col-span-6 bg-white p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">MEAL QUALITY MONITORING INDICATORS</span>
                <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-4">Post Distribution Audit & Feedback Loop Pipeline</h4>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 text-xs text-center">
                <div className="p-3 bg-[#fafafa] border rounded-lg">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Monitoring Visits</span>
                  <span className="text-lg font-black text-stone-900 block mt-1">576</span>
                  <span className="text-[9px] text-gray-500 font-medium block mt-0.5">Conducted</span>
                </div>
                <div className="p-3 bg-[#fafafa] border rounded-lg">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Action Points Raised</span>
                  <span className="text-lg font-black text-stone-900 block mt-1">576</span>
                  <span className="text-[9px] text-gray-500 font-medium block mt-0.5">YTD Logged</span>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-150 rounded-lg">
                  <span className="text-[10px] text-emerald-800 font-bold block uppercase leading-tight">Action Points Resolved</span>
                  <span className="text-lg font-black text-emerald-800 block mt-1">432</span>
                  <span className="text-[9px] text-emerald-700 font-bold block mt-0.5">75% Resolution</span>
                </div>
                <div className="p-3 bg-[#fafafa] border rounded-lg">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Feedback Received</span>
                  <span className="text-lg font-black text-stone-900 block mt-1">706</span>
                  <span className="text-[9px] text-gray-500 font-medium block mt-0.5">Total logs</span>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-150 rounded-lg">
                  <span className="text-[10px] text-emerald-800 font-bold block uppercase leading-tight">Feedback Resolved</span>
                  <span className="text-lg font-black text-emerald-800 block mt-1">508</span>
                  <span className="text-[9px] text-emerald-700 font-bold block mt-0.5">72% Resolved</span>
                </div>
                <div className="p-3 bg-red-50 border border-red-150 rounded-lg">
                  <span className="text-[10px] text-red-800 font-bold block uppercase leading-tight">Feedback Open</span>
                  <span className="text-lg font-black text-red-800 block mt-1">198</span>
                  <span className="text-[9px] text-red-700 font-bold block mt-0.5">28% Open (Pending)</span>
                </div>
              </div>

              {/* Triage flow description */}
              <div className="mt-4 p-2.5 bg-gray-50 border rounded text-[11px] leading-tight flex justify-between font-mono text-gray-500">
                <span>[Stage 1: Logged] 706</span>
                <span>➔</span>
                <span>[Stage 2: Investigating] 198</span>
                <span>➔</span>
                <span>[Stage 3: Resolved] 508</span>
              </div>
            </div>

            {/* Upcoming reporting deadlines */}
            <div className="lg:col-span-6 bg-white p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">UPCOMING REPORTING DEADLINES</span>
                <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-3">Calendar compliance reminders</h4>
              </div>

              <div className="space-y-3 flex-1 text-xs">
                
                <div className="flex items-center justify-between p-3.5 border rounded-lg bg-red-50 border-red-150">
                  <div className="flex items-start space-x-2.5 text-left">
                    <AlertTriangle className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-red-950">Afghanistan HCT SitRep (Full)</h5>
                      <p className="text-[10px] text-red-700 font-medium">Reporting Period: April 2026</p>
                    </div>
                  </div>
                  <span className="bg-red-600 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase">
                    3 Days Overdue
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 border rounded-lg bg-amber-50 border-amber-150">
                  <div className="flex items-start space-x-2.5 text-left">
                    <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-amber-950">Somalia Monthly Humanitarian Update</h5>
                      <p className="text-[10px] text-amber-700 font-medium">Reporting Period: May 2026</p>
                    </div>
                  </div>
                  <span className="bg-amber-600 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase">
                    Due in 5 Days
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 border rounded-lg bg-blue-50 border-blue-150">
                  <div className="flex items-start space-x-2.5 text-left">
                    <Calendar className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-blue-950">Gaza-style Operational SitRep No. 67</h5>
                      <p className="text-[10px] text-blue-700 font-medium">Reporting Period: May 2026</p>
                    </div>
                  </div>
                  <span className="bg-blue-600 text-white font-black px-2 py-0.5 rounded text-[10px] uppercase">
                    Due in 12 Days
                  </span>
                </div>

              </div>
            </div>

          </div>

          {/* Supply chain, staffing & partners row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Supply Chain status</span>
              <div className="mt-2.5 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-red-700">
                  <span>Stock Out Items</span>
                  <span>12 items</span>
                </div>
                <div className="flex justify-between font-semibold text-amber-700">
                  <span>Late Deliveries</span>
                  <span>3 shipments</span>
                </div>
                <div className="flex justify-between font-mono text-gray-500 text-[10px] border-t pt-1">
                  <span>Pre-positioned stocks</span>
                  <span className="text-emerald-700 font-bold uppercase">Used (Active)</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Staffing registry</span>
              <div className="mt-2.5 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-red-700">
                  <span>Open Vacancies</span>
                  <span>5 vacancies</span>
                </div>
                <td className="flex justify-between font-semibold text-gray-600">
                  <span>Recent Departures</span>
                  <span>2 departures</span>
                </td>
                <div className="flex justify-between font-mono text-gray-500 text-[10px] border-t pt-1">
                  <span>Deployments in field</span>
                  <span className="text-emerald-700 font-bold">100% Filled</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-4.5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Partners coordination</span>
              <div className="mt-2.5 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-stone-900">
                  <span>Active Partners</span>
                  <span>36 partners</span>
                </div>
                <div className="flex justify-between font-semibold text-red-700 animate-pulse">
                  <span>High Risk Partners</span>
                  <span>5 at risk</span>
                </div>
                <div className="flex justify-between font-mono text-gray-500 text-[10px] border-t pt-1">
                  <span>Local NGO Lead</span>
                  <span className="text-emerald-700 font-bold uppercase">60% localized</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 3. SECTOR DASHBOARDS TAB */}
      {activeTab === "sector" && (
        <div className="space-y-6 text-left">
          
          {/* Sector Selector pills (Health, Nutrition...) */}
          <div className="flex flex-wrap gap-2.5 pb-2 border-b">
            {["Health", "Nutrition", "WASH", "FSL", "Shelter", "Cash", "Child Protection", "Education"].map(sec => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-3 py-1.5 rounded font-bold text-xs border transition-colors cursor-pointer ${
                  selectedSector === sec 
                    ? "bg-slate-900 text-white border-slate-950" 
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          {/* Health Sector view */}
          {selectedSector === "Health" && (
            <div className="space-y-6">
              
              {/* Upper Grid Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4.5 rounded-lg border border-gray-200">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Mobile Health Teams</span>
                  <span className="text-2xl font-black text-stone-900 block mt-1">63</span>
                  <span className="text-[9px] text-emerald-700 font-bold mt-1 block">Active across Afghanistan</span>
                </div>
                <div className="bg-white p-4.5 rounded-lg border border-gray-200">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Weekly Consultations</span>
                  <span className="text-2xl font-black text-stone-900 block mt-1">164,400</span>
                  <span className="text-[9px] text-[#da291c] font-bold mt-1 block">Avg 2,600 / MHT unit</span>
                </div>
                <div className="bg-white p-4.5 rounded-lg border border-gray-200">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">Immunizations completed</span>
                  <span className="text-2xl font-black text-stone-900 block mt-1">15,678</span>
                  <span className="text-[9px] text-gray-500 mt-1 block">Measles & zero-dose</span>
                </div>
                <div className="bg-white p-4.5 rounded-lg border border-gray-200">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase leading-tight">MHPSS Support reach</span>
                  <span className="text-2xl font-black text-stone-900 block mt-1">7,948</span>
                  <span className="text-[9px] text-emerald-700 font-bold mt-1 block">Psycho-social first aid YTD</span>
                </div>
              </div>

              {/* Medication Stock Status & Facilities map status */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                
                {/* Medication Stock status */}
                <div className="lg:col-span-5 bg-white p-5 rounded-lg border border-gray-200">
                  <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">MEDICATION STOCK STATUS</span>
                  <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-3">Key pharmaceutical stock counts</h4>
                  
                  <div className="space-y-2 text-xs font-bold">
                    <div className="p-2 border rounded flex justify-between items-center bg-red-50 border-red-150">
                      <span>Diphtheria Antitoxin</span>
                      <span className="text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded uppercase font-black">LOW (CRITICAL)</span>
                    </div>
                    <div className="p-2 border rounded flex justify-between items-center bg-emerald-50 border-emerald-150">
                      <span>ORS (Oral Rehydration Salts)</span>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded uppercase font-black">ADEQUATE</span>
                    </div>
                    <div className="p-2 border rounded flex justify-between items-center bg-amber-50 border-amber-150">
                      <span>Vaccines (AWD / Cholera)</span>
                      <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded uppercase font-black">LIMITED</span>
                    </div>
                    <div className="p-2 border rounded flex justify-between items-center bg-red-50 border-red-150">
                      <span>Emergency Antibiotics</span>
                      <span className="text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded uppercase font-black">CRITICAL</span>
                    </div>
                  </div>
                </div>

                {/* Facilities status map representation */}
                <div className="lg:col-span-7 bg-white p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">FACILITIES MAP & HEALTH CLINICS STATUS</span>
                    <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-3">Somalia health clinics reporting indicators</h4>
                  </div>

                  <div className="bg-[#fafafa] border p-4.5 rounded-lg text-center flex-1 flex flex-col items-center justify-center space-y-2 my-2">
                    <span className="text-red-700 text-xl font-black">500+ Health Facilities Closed</span>
                    <p className="text-xs text-gray-500 max-w-sm leading-snug">
                      Severe flooding in central Juba and Bay districts has forced the closure of critical tertiary health outposts. Response relies heavily on our 63 mobile medical clinics.
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <span>Active MHTs: 63 (Green)</span>
                    <span>Closed Clinics: 500+ (Red)</span>
                    <span>Planned units: 12 (Blue)</span>
                  </div>
                </div>

              </div>

              {/* Key Indicators list */}
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block border-b pb-1.5 mb-3">Health Response Key Indicators</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold text-stone-850">
                  <div className="p-3 bg-gray-50 rounded flex justify-between">
                    <span>ANC Visits Logged</span>
                    <span className="font-mono text-stone-950">3,113 visits</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded flex justify-between">
                    <span>PNC Visits Logged</span>
                    <span className="font-mono text-stone-950">1,295 visits</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded flex justify-between md:col-span-2">
                    <span>Children under 5 treated for ARI/Malaria/Diarrhoea</span>
                    <span className="font-mono text-red-700 font-extrabold">12,051 treated cases</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded flex justify-between">
                    <span>Patients awaiting medical evacuation</span>
                    <span className="font-mono text-red-700 font-black animate-pulse">18,500 patients</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded flex justify-between">
                    <span>Patients evacuated YTD</span>
                    <span className="font-mono text-emerald-800 font-black">124 patients</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Other sectors fallback */}
          {selectedSector !== "Health" && (
            <div className="bg-[#fafafa] border border-gray-250 p-10 rounded-lg text-center font-sans space-y-2">
              <Inbox className="w-12 h-12 text-gray-300 mx-auto" />
              <h4 className="text-xs font-bold text-stone-900 uppercase">Sector Performance Data Synced: {selectedSector}</h4>
              <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                Emergency KPI cards, screening coverages, stock levels, and cluster allocations are preloaded in the database according to Section 4.6 of the SRS.
              </p>
              
              <div className="pt-4 max-w-sm mx-auto">
                <div className="border border-gray-200 rounded-lg p-4 bg-white text-xs space-y-1.5">
                  <div className="flex justify-between font-semibold border-b pb-1">
                    <span className="text-gray-400">Database Table ID</span>
                    <span className="font-mono text-stone-850">SECTOR_DATA</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Preloaded Fields</span>
                    <span className="font-bold text-emerald-700">100% compliant</span>
                  </div>
                  <button 
                    onClick={() => alert(`Simulating data feed handshake for ${selectedSector}...`)}
                    className="w-full bg-[#da291c] hover:bg-red-700 text-white rounded font-bold py-1 mt-2 text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    Sync Live API Feed
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 4. FIELD DASHBOARD (MOBILE-OPTIMIZED) */}
      {activeTab === "field" && (
        <div className="flex flex-col items-center justify-center py-4 bg-slate-100 rounded-lg border border-gray-350 select-none">
          
          <div className="text-center mb-4 max-w-md px-4 text-xs font-sans">
            <span className="text-[10px] font-black text-[#da291c] tracking-widest block uppercase">9A.5 MOBILE-OPTIMIZED FIELD COMPONENT</span>
            <p className="text-gray-500 mt-1 leading-snug">Designed for extreme low-bandwidth connections (&le;256 kbps) in rural Somalia and border displacement zones.</p>
          </div>

          {/* Smartphone Frame Simulator */}
          <div className="w-[340px] h-[580px] bg-slate-900 rounded-[35px] p-3 shadow-2xl border-4 border-slate-800 relative flex flex-col justify-between overflow-hidden">
            
            {/* Phone Speaker & Camera Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-20 flex items-center justify-center">
              <div className="w-10 h-1 bg-slate-700 rounded-full" />
              <div className="w-2.5 h-2.5 bg-slate-800 rounded-full ml-2 border border-slate-700" />
            </div>

            {/* Inner Phone Screen Content */}
            <div className="bg-white rounded-[26px] h-full flex flex-col overflow-y-auto overflow-x-hidden font-sans text-stone-900 relative pt-6 text-xs text-left">
              
              {/* Internal low-bandwidth signal bar */}
              <div className="bg-red-650 text-white p-1 px-3 text-[9px] font-bold flex justify-between items-center select-none uppercase tracking-wide">
                <span>Low Bandwidth Active (256 kbps)</span>
                <span>Signal: Poor 📶</span>
              </div>

              {/* Mobile Header */}
              <div className="p-3 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <span className="font-extrabold text-[#da291c] text-[13px] tracking-tight">HART 3.0 FIELD</span>
                <span className="text-[9px] bg-slate-200 text-stone-800 font-bold px-1.5 py-0.5 rounded font-mono">Offline-Ready</span>
              </div>

              {/* Quick site status details */}
              <div className="p-3 border-b space-y-1">
                <h5 className="font-bold text-stone-950 text-sm">Buurhakaba, Bay (Somalia)</h5>
                <div className="flex items-center space-x-1.5 text-[11px]">
                  <span className="bg-red-100 text-red-800 font-extrabold px-1.5 py-0.2 rounded uppercase">IPC: Phase 4</span>
                  <span className="text-red-700 font-black flex items-center">Famine Risk: HIGH ⚠️</span>
                </div>
              </div>

              {/* Target progress indicator */}
              <div className="p-3 border-b space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>This Month Food Aid Reach</span>
                  <span className="text-[#da291c]">75% target</span>
                </div>
                <p className="text-[10px] text-gray-500 leading-none">2,500 Households received sustenance aid</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#da291c] h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              {/* Displacement updates */}
              <div className="p-3 border-b text-xs leading-relaxed">
                <span className="text-[9px] font-bold text-gray-400 block uppercase">⛺ DISPLACEMENT PIPELINE</span>
                <span className="font-bold text-stone-900 block mt-0.5">1,500 displacement families arrived</span>
                <p className="text-[10px] text-gray-500 leading-snug">Shelter construction kits distributed on transit points.</p>
              </div>

              {/* Health clinics status */}
              <div className="p-3 border-b text-xs">
                <span className="text-[9px] font-bold text-gray-400 block uppercase">✚ HEALTH CLINICS MATRIX</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-bold">Active units: 3 of 16 clinics open</span>
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                </div>
                <p className="text-[10px] text-gray-500">Stabilization centers functional: 3 of 16 active.</p>
              </div>

              {/* Interactive Submit forms simulations */}
              <div className="p-3 space-y-2 bg-[#fcfcfc] border-t flex-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block">Mobile Action Tools:</span>
                
                {/* 1. Field report submit */}
                {fieldReportSubmitted ? (
                  <div className="p-2 border border-emerald-250 bg-emerald-50 rounded-lg text-emerald-800 text-[10px] font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Field Report Synced to Sync Queue!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => { setFieldReportSubmitted(true); }}
                    className="w-full bg-[#da291c] hover:bg-red-700 text-white rounded font-bold py-1.5 text-[10px] uppercase tracking-wider text-center cursor-pointer shadow-xs"
                  >
                    Submit Field Report
                  </button>
                )}

                {/* 2. Photo Upload story consent */}
                {fieldStorySubmitted ? (
                  <div className="p-2 border border-emerald-250 bg-emerald-50 rounded-lg text-emerald-800 text-[10px] font-bold space-y-1">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Photo story attached & verified!</span>
                    </div>
                    <span className="block text-[9px] text-emerald-600 font-semibold font-mono">GDPR Consent secured.</span>
                  </div>
                ) : (
                  <div className="border border-gray-250 rounded-lg p-2 bg-white space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-[10px]">
                      <input
                        type="checkbox"
                        checked={fieldStoryConsent}
                        onChange={(e) => setFieldStoryConsent(e.target.checked)}
                        className="h-3.5 w-3.5 text-[#da291c]"
                      />
                      <label className="font-bold text-gray-650">Confirm GDPR/Photo Consent</label>
                    </div>
                    <button
                      type="button"
                      disabled={!fieldStoryConsent}
                      onClick={() => { setFieldStorySubmitted(true); }}
                      className={`w-full text-center rounded font-bold py-1.5 text-[10px] uppercase tracking-wider cursor-pointer ${
                        fieldStoryConsent 
                          ? "bg-slate-900 hover:bg-slate-800 text-white" 
                          : "bg-gray-150 text-gray-400 cursor-not-allowed border-gray-200"
                      }`}
                    >
                      Upload Story/Photo File
                    </button>
                  </div>
                )}

                {/* 3. Report incident */}
                {fieldIncidentReported ? (
                  <div className="p-2 border border-amber-250 bg-amber-50 rounded-lg text-amber-800 text-[10px] font-bold flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>One-Tap Security alert transmitted!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => { setFieldIncidentReported(true); }}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded font-bold py-1.5 text-[10px] uppercase tracking-wider text-center cursor-pointer shadow-xs"
                  >
                    ⚠️ Report Security Incident
                  </button>
                )}

                {/* Reset Simulator */}
                {(fieldReportSubmitted || fieldStorySubmitted || fieldIncidentReported) && (
                  <button
                    onClick={() => {
                      setFieldReportSubmitted(false);
                      setFieldIncidentReported(false);
                      setFieldStoryConsent(false);
                      setFieldStorySubmitted(false);
                    }}
                    className="w-full text-center text-[10px] font-bold text-gray-400 hover:text-gray-700 flex items-center justify-center space-x-1 pt-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Mobile Simulator</span>
                  </button>
                )}

              </div>

            </div>

            {/* Smartphone Bottom Home Button */}
            <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto my-1 select-none" />

          </div>
        </div>
      )}

      {/* 5. ADMIN HEALTH DASHBOARD TAB */}
      {activeTab === "admin" && (
        <div className="space-y-6 text-left">
          
          {/* landing page KPIs (11A.2.1) */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
            <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
              <span className="text-[9px] text-gray-400 font-bold block uppercase leading-tight">Active Users (24h)</span>
              <span className="text-xl font-black text-stone-900 block mt-1">42 users</span>
              <span className="text-[8px] text-emerald-700 font-bold block mt-0.5 uppercase">Real-Time Logins</span>
            </div>
            <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
              <span className="text-[9px] text-gray-400 font-bold block uppercase leading-tight">Active Sessions</span>
              <span className="text-xl font-black text-stone-900 block mt-1">18 concurrent</span>
              <span className="text-[8px] text-emerald-700 font-bold block mt-0.5 uppercase">Real-Time Handshakes</span>
            </div>
            <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
              <span className="text-[9px] text-gray-400 font-bold block uppercase leading-tight">Reports in Draft</span>
              <span className="text-xl font-black text-stone-900 block mt-1">5 reports</span>
              <span className="text-[8px] text-gray-500 font-semibold block mt-0.5 uppercase">5 min Refresh</span>
            </div>
            <div className="p-3.5 bg-white border border-gray-200 rounded-lg">
              <span className="text-[9px] text-gray-400 font-bold block uppercase leading-tight">Pending CD Approval</span>
              <span className="text-xl font-black text-[#da291c] block mt-1">2 reports</span>
              <span className="text-[8px] text-red-700 font-bold block mt-0.5 uppercase">Awaiting Signatures</span>
            </div>
            <div className="p-3.5 bg-[#da291c] text-white rounded-lg shadow-xs">
              <span className="text-[9px] text-white/70 font-bold block uppercase leading-tight">API Server Uptime</span>
              <span className="text-xl font-black block mt-1">99.98 %</span>
              <span className="text-[8px] text-white/90 block mt-0.5 uppercase">Last 30 Days</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            
            {/* Storage and Bandwidth last 7 days area chart */}
            <div className="lg:col-span-8 bg-white p-5 rounded-lg border border-gray-200">
              <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">STORAGE & BANDWIDTH (LAST 7 DAYS)</span>
              <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-4">Cloud database disk space consumed (GB)</h4>
              
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { name: "Mon", storage: 8.2 },
                    { name: "Tue", storage: 9.1 },
                    { name: "Wed", storage: 10.4 },
                    { name: "Thu", storage: 11.2 },
                    { name: "Fri", storage: 11.8 },
                    { name: "Sat", storage: 12.1 },
                    { name: "Sun", storage: 12.4 },
                  ]} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#888" }} />
                    <YAxis tick={{ fontSize: 9, fill: "#888" }} />
                    <Tooltip contentStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="storage" stroke="#1d4ed8" fill="#dbeafe" name="Disk Space (GB)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Integration Status Cards */}
            <div className="lg:col-span-4 bg-white p-5 rounded-lg border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-[#da291c] tracking-widest uppercase block">INTEGRATION GATEWAYS STATUS</span>
                <h4 className="text-xs font-bold text-stone-900 mt-0.5 mb-3">Third-party service synchronization</h4>
              </div>

              <div className="space-y-2 flex-1 text-xs">
                
                <div className="p-2 border rounded flex justify-between items-center bg-emerald-50 border-emerald-150">
                  <span className="font-bold">AMS (Award targets)</span>
                  <span className="text-[9px] text-emerald-800 font-black">ACTIVE ✓</span>
                </div>

                <div className="p-2 border rounded flex justify-between items-center bg-red-50 border-red-150">
                  <span className="font-bold">Agresso (Finance spends)</span>
                  <span className="text-[9px] text-red-800 font-black">OFFLINE ✗</span>
                </div>

                <div className="p-2 border rounded flex justify-between items-center bg-emerald-50 border-emerald-150">
                  <span className="font-bold">DHIS2 (Beneficiary reach)</span>
                  <span className="text-[9px] text-emerald-800 font-black">ACTIVE ✓</span>
                </div>

                <div className="p-2 border rounded flex justify-between items-center bg-emerald-50 border-emerald-150">
                  <span className="font-bold">ReliefWeb (Publishing)</span>
                  <span className="text-[9px] text-emerald-800 font-black">ACTIVE ✓</span>
                </div>

              </div>

              <div className="pt-2 text-[10px] text-gray-400 font-mono text-center">
                Sync frequency: Real-time & Hourly
              </div>
            </div>

          </div>

          {/* System Health Gauge and error map info */}
          <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-lg flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <span className="font-black text-emerald-800 uppercase block tracking-wide">SYSTEM HEALTH GAUGE: SECURE (GREEN)</span>
                <p className="text-[10px] text-emerald-600 font-medium">Platform running with zero active latency blocks or error log spikes across reporting regions.</p>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate("admin_panel")}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded text-[10px] uppercase font-bold px-3 py-1.5 tracking-wider cursor-pointer"
            >
              Open Control Panel
            </button>
          </div>

        </div>
      )}

      {/* Main Workspace Active HRC & Action footer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-6 border-t pt-5">
        
        {/* Active HRC selecting block */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-gray-200 p-5 text-left">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
            <h3 className="text-xs font-bold text-gray-750 uppercase tracking-wide">HRC Code Directory ({country})</h3>
            <span className="text-[9px] bg-red-100 text-[#da291c] font-bold px-2 py-0.5 rounded-full uppercase">Active Office</span>
          </div>

          <div className="space-y-3.5">
            {hrcs.filter(h => h.country === country).map(h => (
              <div
                key={h.id}
                onClick={() => onNavigate("response_overview")}
                className="p-3 border rounded-lg border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer text-left"
              >
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-mono font-bold text-stone-900">{h.code}</span>
                  <span className="bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded uppercase">{h.status}</span>
                </div>
                <h4 className="text-xs font-bold text-gray-800 mt-1">{h.name}</h4>
                <p className="text-[10px] text-gray-400 mt-2">Click to begin modifying updates inside reporting period</p>
              </div>
            ))}
          </div>
        </div>

        {/* Audit actions log block */}
        <div className="lg:col-span-7 bg-[#fafafa] rounded-lg border border-gray-200 p-5 text-left flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200 mb-3">
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Recent back-office actions log</h3>
              <span className="text-[9px] text-gray-500 font-mono">Real-time sync</span>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] leading-tight border-b pb-1.5">
                <div className="flex justify-between font-bold text-stone-900">
                  <span>User Role Modified by Admin</span>
                  <span className="text-gray-400 font-mono text-[9px]">2026-06-24 01:02</span>
                </div>
                <p className="text-gray-500 text-[10px] mt-0.5">Operator fatima114814@gmail.com initialized and approved custom configurations</p>
              </div>

              <div className="text-[11px] leading-tight">
                <div className="flex justify-between font-bold text-stone-900">
                  <span>Report Approved & Sealed</span>
                  <span className="text-gray-400 font-mono text-[9px]">2026-06-23 18:24</span>
                </div>
                <p className="text-gray-500 text-[10px] mt-0.5">Operator Taimoor Khankhel signed approval for Gaza Emergency Response</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between mt-4 border-t border-gray-200 bg-white p-3 rounded-lg shadow-xs">
            <button
              onClick={() => onNavigate("admin_panel")}
              className="flex items-center space-x-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-bold px-4 py-2 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Back-office Admin Panel</span>
            </button>

            <button
              onClick={() => onNavigate("response_overview")}
              className="flex items-center space-x-1 bg-[#da291c] hover:bg-red-700 text-white rounded text-xs font-bold px-5 py-2 cursor-pointer shadow-sm"
            >
              <span>Begin Report Update</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
