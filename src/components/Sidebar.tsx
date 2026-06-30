import React from "react";
import { 
  BarChart2, 
  MapPin, 
  Calendar, 
  BookOpen, 
  FileText, 
  TrendingUp, 
  Layers, 
  Truck, 
  Users, 
  UserCheck, 
  Compass, 
  Image, 
  PhoneCall, 
  CheckCircle, 
  Send,
  Sliders,
  LogOut
} from "lucide-react";
import { Logo } from "./Logo";

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  selectedCountry: string;
}

export function Sidebar({ currentView, onNavigate, selectedCountry }: SidebarProps) {
  const sections = [
    {
      title: "OVERVIEW",
      items: [
        { id: "reporting_selector", label: "Reporting Month & Roles", icon: Calendar },
        { id: "dashboard", label: "Dashboard", icon: BarChart2 },
        { id: "active_responses", label: "Active Responses", icon: MapPin },
      ]
    },
    {
      title: "RESPONSE INFORMATION",
      items: [
        { id: "response_overview", label: "Response Overview", icon: BookOpen },
        { id: "targets", label: "Targets", icon: TrendingUp },
        { id: "sector_updates", label: "Sector-Specific Updates", icon: Layers },
        { id: "supply_chain", label: "Supply Chain", icon: Truck },
        { id: "staffing", label: "Staffing", icon: Users },
        { id: "beneficiary_reach", label: "Beneficiary Reach", icon: UserCheck },
        { id: "cluster_coordination", label: "Cluster Coordination", icon: Compass },
        { id: "supporting_images", label: "Supporting Images", icon: Image },
        { id: "focal_points", label: "Focal Points", icon: PhoneCall },
      ]
    },
    {
      title: "SitRep STATUS",
      items: [
        { id: "completion_status", label: "Completion Status", icon: CheckCircle },
        { id: "submission_status", label: "Submission Status", icon: Send },
      ]
    },
    {
      title: "ADMINISTRATION",
      items: [
        { id: "admin_panel", label: "Admin Control Panel", icon: Sliders },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#fbfbfb] border-r border-[#e5e5e5] flex flex-col h-full shrink-0 select-none">
      {/* Brand Logo Container */}
      <div className="p-5 border-b border-[#e5e5e5] bg-white">
        <Logo size="sm" theme="red" />
      </div>

      {/* Navigation Scrollable Area */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {sections.map((section) => (
          <div key={section.title} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold text-gray-400 tracking-wider uppercase">
              {section.title}
            </h3>
            <ul className="space-y-[2px] mt-1">
              {section.items.map((item) => {
                const isActive = currentView === item.id;
                const Icon = item.icon;
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onNavigate(item.id)}
                      className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-md font-sans text-[13px] font-medium transition-all duration-150 text-left ${
                        isActive
                          ? "bg-[#da291c] text-white shadow-sm"
                          : "text-[#4d4d4d] hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-gray-400"}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Branding Info */}
      <div className="p-3 border-t border-gray-200 bg-gray-50 flex flex-col space-y-1 text-center">
        <span className="text-[10px] text-gray-400 font-mono">
          Save the Children Intl © 2026
        </span>
        <span className="text-[9px] text-gray-500 font-sans font-medium bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full mx-auto w-fit">
          HART v3.2026.03
        </span>
      </div>
    </aside>
  );
}
