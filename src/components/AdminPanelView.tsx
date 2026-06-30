import React, { useState } from "react";
import { 
  Sliders, 
  Users, 
  Globe, 
  FileText, 
  Cpu, 
  ShieldCheck, 
  Database, 
  Bell, 
  LifeBuoy, 
  Plus, 
  Trash2, 
  Search, 
  Check, 
  X, 
  AlertTriangle, 
  RefreshCw, 
  Download, 
  UserPlus, 
  Key, 
  Eye, 
  Settings, 
  CheckSquare, 
  Activity, 
  Lock, 
  Layers, 
  CheckCircle2, 
  Info,
  Calendar,
  AlertCircle
} from "lucide-react";
import { HRC, Country, Region, UserRole, HrcStatus, ReportStatus } from "../types";

interface AdminPanelViewProps {
  country: Country;
  hrcs: HRC[];
  onAddHrc: (hrc: HRC) => void;
  onDeleteHrc: (id: string) => void;
  role: UserRole;
  onNavigate: (view: string) => void;
}

// Initial Admin data
const INITIAL_USERS = [
  { id: "u1", name: "Aakif Nazeer", email: "Aakif.Nazeer@savethechildren.org", role: UserRole.Editor, country: Country.Afghanistan, lastLogin: "2026-06-23 09:12", status: "Active", mfa: true },
  { id: "u2", name: "Basira Afzal", email: "Basira.Afzal@savethechildren.org", role: UserRole.Editor, country: Country.Afghanistan, lastLogin: "2026-06-22 14:05", status: "Active", mfa: true },
  { id: "u3", name: "Muhammad Hassan Qaiser", email: "Hassan.Qaiser@savethechildren.org", role: UserRole.Reviewer, country: Country.Somalia, lastLogin: "2026-06-23 11:30", status: "Active", mfa: true },
  { id: "u4", name: "Taimoor Khankhel", email: "Taimoor.Khankhel@savethechildren.org", role: UserRole.Approver, country: Country.GazaOpt, lastLogin: "2026-06-23 16:45", status: "Active", mfa: true },
  { id: "u5", name: "Samira Sayed", email: "Samira.Sayed@savethechildren.org", role: UserRole.Approver, country: Country.Ethiopia, lastLogin: "2026-06-21 08:20", status: "Active", mfa: true },
  { id: "u6", name: "Fatima Al-Subaie", email: "fatima114814@gmail.com", role: UserRole.Approver, country: Country.Somalia, lastLogin: "2026-06-24 01:00", status: "Active", mfa: true },
];

const INITIAL_AUDIT_TRAIL = [
  { id: "aud-1", timestamp: "2026-06-24 01:02:15", user: "fatima114814@gmail.com", action: "User Access Log", module: "User Management", details: "Logged in via Multi-Factor Authentication from Mogadishu IP" },
  { id: "aud-2", timestamp: "2026-06-23 18:24:10", user: "Taimoor Khankhel", action: "Report Status Update", module: "Approval Workflow", details: "Approved Gaza Emergency Response SitRep No. 66 and published to server" },
  { id: "aud-3", timestamp: "2026-06-23 15:10:45", user: "Hassan Qaiser", action: "Quality Audit Logged", module: "MEAL Tracker", details: "Conducted quality monitoring audit for Somalia Flood Response" },
  { id: "aud-4", timestamp: "2026-06-22 11:35:02", user: "Aakif Nazeer", action: "Context Field Saved", module: "Report Authoring", details: "Modified 'Response Updates' text fields for AFG PAK border conflict" },
  { id: "aud-5", timestamp: "2026-06-21 16:50:11", user: "Admin", action: "MFA Enrollment Enforced", module: "Security Settings", details: "Enabled mandatory MFA policies for all Approver accounts" },
  { id: "aud-6", timestamp: "2026-06-20 14:22:18", user: "Admin", action: "Database Backup Completed", module: "Backup & Recovery", details: "Scheduled differential backup written to primary Azure bucket (File size: 312 MB)" },
];

const INITIAL_INTEGRATIONS = [
  { id: "int-ams", name: "AMS (Award Management)", type: "REST API", purpose: "Funding targets & secured", endpoint: "https://ams.savethechildren.net/api/v3", status: "Active", lastSync: "2026-06-24 00:45" },
  { id: "int-agresso", name: "Agresso Financials", type: "REST API", purpose: "Actual spend tracking", endpoint: "https://finance.savethechildren.org/agresso", status: "Failed", lastSync: "2026-06-23 23:00", error: "Connection Timeout (504)" },
  { id: "int-dhis2", name: "DHIS2", type: "REST API", purpose: "Beneficiary reach tracking", endpoint: "https://dhis2.who-health.org/api", status: "Active", lastSync: "2026-06-24 00:30" },
  { id: "int-reliefweb", name: "ReliefWeb API", type: "REST API", purpose: "External report publishing", endpoint: "https://api.reliefweb.int/v1", status: "Active", lastSync: "2026-06-23 12:00" },
];

export function AdminPanelView({
  country,
  hrcs,
  onAddHrc,
  onDeleteHrc,
  role,
  onNavigate
}: AdminPanelViewProps) {
  // Navigation active tab inside Admin Panel
  const [activeAdminTab, setActiveAdminTab] = useState("users");

  // State managers
  const [userList, setUserList] = useState(INITIAL_USERS);
  const [auditList, setAuditList] = useState(INITIAL_AUDIT_TRAIL);
  const [integrationList, setIntegrationList] = useState(INITIAL_INTEGRATIONS);

  // Form states for creating User
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<UserRole>(UserRole.Editor);
  const [newCountry, setNewCountry] = useState<Country>(Country.Somalia);

  // HRC add form states
  const [newHrcCode, setNewHrcCode] = useState("");
  const [newHrcName, setNewHrcName] = useState("");
  const [newHrcCountry, setNewHrcCountry] = useState<Country>(Country.Somalia);
  const [newHrcRegion, setNewHrcRegion] = useState<Region>(Region.EastAndSouthernAfrica);

  // Settings State
  const [orgName, setOrgName] = useState("Save the Children International");
  const [mfaMandatory, setMfaMandatory] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [pwdMinLength, setPwdMinLength] = useState(12);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Search/Filter states
  const [userSearch, setUserSearch] = useState("");
  const [auditSearch, setAuditSearch] = useState("");

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFirstName || !newLastName || !newEmail) return;

    const newUser = {
      id: "u-" + Math.random().toString(36).substr(2, 9),
      name: `${newFirstName} ${newLastName}`,
      email: newEmail,
      role: newRole,
      country: newCountry,
      lastLogin: "Never",
      status: "Active",
      mfa: mfaMandatory
    };

    setUserList([...userList, newUser]);

    // Add Audit Log
    const newAudit = {
      id: "aud-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: "fatima114814@gmail.com",
      action: "User Created",
      module: "User Management",
      details: `Created new user account for ${newUser.name} (${newUser.role})`
    };
    setAuditList([newAudit, ...auditList]);

    // Reset Form
    setNewFirstName("");
    setNewLastName("");
    setNewEmail("");
    setShowAddUserForm(false);
  };

  const handleHrcSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHrcCode || !newHrcName) return;

    const newHrc: HRC = {
      id: "hrc-" + Math.random().toString(36).substr(2, 9),
      code: newHrcCode.toUpperCase(),
      name: newHrcName,
      country: newHrcCountry,
      region: newHrcRegion,
      status: HrcStatus.Active
    };

    onAddHrc(newHrc);

    // Reset
    setNewHrcCode("");
    setNewHrcName("");

    // Add Audit Log
    const newAudit = {
      id: "aud-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: "fatima114814@gmail.com",
      action: "Command HRC Created",
      module: "Country & Response",
      details: `Initialized new active command structure: ${newHrc.code} - ${newHrc.name}`
    };
    setAuditList([newAudit, ...auditList]);
  };

  const handleToggleUserStatus = (id: string) => {
    setUserList(userList.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === "Active" ? "Inactive" : "Active";
        
        // Log Audit
        const newAudit = {
          id: "aud-" + Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          user: "fatima114814@gmail.com",
          action: "User Status Modified",
          module: "User Management",
          details: `Changed account state of user '${u.name}' to ${nextStatus}`
        };
        setAuditList([newAudit, ...auditList]);

        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const triggerManualBackup = () => {
    const newAudit = {
      id: "aud-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: "fatima114814@gmail.com",
      action: "Manual Backup Triggered",
      module: "Backup & Recovery",
      details: "Manual full database snapshot triggered. Backup written to azure-gl-secondary. Size: 324.2 MB."
    };
    setAuditList([newAudit, ...auditList]);
    alert("Manual snapshot and differential database archiving completed successfully! Check the Audit Log for verification.");
  };

  const retryIntegration = (id: string) => {
    setIntegrationList(integrationList.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: "Active",
          lastSync: new Date().toISOString().replace('T', ' ').substring(0, 16),
          error: undefined
        };
      }
      return item;
    }));

    const newAudit = {
      id: "aud-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: "fatima114814@gmail.com",
      action: "Integration Synced Manually",
      module: "Integrations",
      details: `Re-established handshake protocol with ${id}`
    };
    setAuditList([newAudit, ...auditList]);
  };

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* Title Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Sliders className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">HART 3.0 Back-Office Control Panel</h3>
        </div>
        <div className="text-xs bg-red-100 text-[#da291c] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
          System Admin Role
        </div>
      </div>

      {/* Grid containing Admin navigation and Module viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side Tab bar */}
        <div className="lg:col-span-3 bg-[#fbfbfb] border border-gray-200 rounded-lg p-3 space-y-1">
          <span className="px-3 text-[10px] font-black text-gray-400 tracking-wider uppercase block mb-2">Admin Modules</span>
          
          <button
            onClick={() => setActiveAdminTab("users")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "users" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>A1: User Management</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("countries")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "countries" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>A3: Response Configurations</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("templates")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "templates" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>A4: Template Management</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("integrations")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "integrations" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Cpu className="w-4 h-4 shrink-0" />
            <span>A5: Integration Connections</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("system")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "system" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>A6: System Configuration</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("audit")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "audit" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>A7: Audit & Compliance</span>
          </button>

          <button
            onClick={() => setActiveAdminTab("backup")}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded font-medium text-xs transition-colors ${
              activeAdminTab === "backup" ? "bg-[#da291c] text-white" : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            <span>A9: Backup & Recovery</span>
          </button>
        </div>

        {/* Right Side Tab Panel */}
        <div className="lg:col-span-9 bg-white border border-gray-200 rounded-lg p-5">
          
          {/* USER MANAGEMENT TAB */}
          {activeAdminTab === "users" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div>
                  <h4 className="text-sm font-bold text-gray-800">User Account Directory</h4>
                  <p className="text-[11px] text-gray-500">Search, configure roles, and set country permissions for HART editors.</p>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search accounts..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="pl-8 pr-3 py-1 bg-gray-50 border border-gray-350 text-xs rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-red-400 w-44"
                    />
                  </div>

                  <button
                    onClick={() => setShowAddUserForm(!showAddUserForm)}
                    className="bg-[#da291c] hover:bg-red-700 text-white rounded text-xs font-bold px-3 py-1.5 flex items-center space-x-1 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Create User</span>
                  </button>
                </div>
              </div>

              {/* Add User Form Section */}
              {showAddUserForm && (
                <form onSubmit={handleAddUserSubmit} className="bg-gray-50 border border-gray-250 p-4 rounded-lg space-y-3">
                  <span className="text-xs font-bold text-gray-700 block border-b pb-1.5 uppercase tracking-wide">Register New Staff Account</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">First Name</label>
                      <input
                        type="text"
                        required
                        value={newFirstName}
                        onChange={(e) => setNewFirstName(e.target.value)}
                        placeholder="e.g., Jane"
                        className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-950 focus:outline-none focus:ring-1 focus:ring-red-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Last Name</label>
                      <input
                        type="text"
                        required
                        value={newLastName}
                        onChange={(e) => setNewLastName(e.target.value)}
                        placeholder="e.g., Doe"
                        className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-950 focus:outline-none focus:ring-1 focus:ring-red-400"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">SCI Work Email Address</label>
                      <input
                        type="email"
                        required
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        placeholder="e.g., Jane.Doe@savethechildren.org"
                        className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-950 focus:outline-none focus:ring-1 focus:ring-red-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Primary Security Role</label>
                      <select
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value as UserRole)}
                        className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-950 focus:outline-none"
                      >
                        <option value={UserRole.Editor}>Editor (Author & Submit)</option>
                        <option value={UserRole.Reviewer}>Reviewer (PDQ / Technical endorsement)</option>
                        <option value={UserRole.Approver}>Approver (Country Director / CD approval)</option>
                        <option value={UserRole.GeneralObserver}>General Observer (Read Only)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Assigned Country Office</label>
                      <select
                        value={newCountry}
                        onChange={(e) => setNewCountry(e.target.value as Country)}
                        className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-950 focus:outline-none"
                      >
                        {Object.values(Country).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-2 border-t">
                    <button
                      type="button"
                      onClick={() => setShowAddUserForm(false)}
                      className="bg-white border text-gray-700 px-3 py-1.5 text-xs font-bold rounded hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-[#da291c] hover:bg-red-700 text-white px-4 py-1.5 text-xs font-bold rounded"
                    >
                      Save Account
                    </button>
                  </div>
                </form>
              )}

              {/* User Directory Table */}
              <div className="overflow-x-auto border rounded border-gray-200">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-gray-50 text-gray-600 font-bold uppercase text-[10px] tracking-wide border-b">
                    <tr>
                      <th className="p-3">Staff Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Primary Role</th>
                      <th className="p-3">Jurisdiction</th>
                      <th className="p-3">MFA</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y font-medium text-stone-850">
                    {userList
                      .filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase()))
                      .map(u => (
                        <tr key={u.id} className="hover:bg-gray-50">
                          <td className="p-3 font-bold text-stone-900">{u.name}</td>
                          <td className="p-3 font-mono text-gray-500">{u.email}</td>
                          <td className="p-3">
                            <span className="bg-slate-100 border text-slate-700 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase">
                              {u.role}
                            </span>
                          </td>
                          <td className="p-3 font-semibold text-slate-750">{u.country}</td>
                          <td className="p-3">
                            {u.mfa ? (
                              <span className="text-emerald-700 font-black">ENFORCED</span>
                            ) : (
                              <span className="text-amber-700 font-black">OPTIONAL</span>
                            )}
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              u.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-150 text-gray-600"
                            }`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleUserStatus(u.id)}
                              className="text-[10px] font-bold text-gray-600 hover:text-gray-900 border px-1.5 py-0.5 rounded"
                            >
                              {u.status === "Active" ? "Deactivate" : "Activate"}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* COUNTRIES & EMERGENCY RESPONSE CONFIGURATION */}
          {activeAdminTab === "countries" && (
            <div className="space-y-5">
              <div>
                <h4 className="text-sm font-bold text-gray-800">Response & HRC Setup Directory</h4>
                <p className="text-[11px] text-gray-500">Configure global Humanitarian Response Codes (HRCs) across active countries (Somalia, Gaza oPt, Afghanistan).</p>
              </div>

              {/* Add HRC Form */}
              <form onSubmit={handleHrcSubmit} className="bg-gray-50 border p-4 rounded-lg space-y-3">
                <span className="text-xs font-bold text-stone-900 block border-b pb-1.5 uppercase tracking-wide">Onboard New Active Response (HRC)</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">HRC Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., SOM-FL1-26"
                      value={newHrcCode}
                      onChange={(e) => setNewHrcCode(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-950 font-bold focus:outline-none focus:ring-1 focus:ring-red-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Response Title Description</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Somalia - Juba Valley Flooding"
                      value={newHrcName}
                      onChange={(e) => setNewHrcName(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-950 font-bold focus:outline-none focus:ring-1 focus:ring-red-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Country</label>
                    <select
                      value={newHrcCountry}
                      onChange={(e) => setNewHrcCountry(e.target.value as Country)}
                      className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-950 focus:outline-none"
                    >
                      {Object.values(Country).map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Region</label>
                    <select
                      value={newHrcRegion}
                      onChange={(e) => setNewHrcRegion(e.target.value as Region)}
                      className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs font-bold text-stone-950 focus:outline-none"
                    >
                      {Object.values(Region).map(r => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-[#da291c] hover:bg-red-700 text-white rounded text-xs font-bold px-4 py-2 cursor-pointer"
                  >
                    Activate Response Structure
                  </button>
                </div>
              </form>

              {/* Active HRC Code Registry */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block">Registered active codes in directory</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {hrcs.map(h => (
                    <div key={h.id} className="border border-gray-250 p-3.5 rounded-lg flex items-start justify-between hover:border-gray-350 bg-white">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-extrabold bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded border border-gray-200">{h.code}</span>
                          <span className="text-[9px] bg-red-50 text-red-700 font-bold px-1.5 py-0.5 rounded-full uppercase">{h.status}</span>
                        </div>
                        <h5 className="text-xs font-bold text-gray-800 mt-1.5 leading-snug">{h.name}</h5>
                        <p className="text-[10px] text-gray-400 mt-1 font-medium">{h.country} ({h.region})</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteHrc(h.id)}
                        className="p-1 hover:bg-red-50 text-gray-400 hover:text-[#da291c] rounded"
                        title="Delete code structure"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE MANAGEMENT */}
          {activeAdminTab === "templates" && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-gray-800">A4: Template Management & Field Registry</h4>
                <p className="text-[11px] text-gray-500">Configure report types, lock visual styling, and customize WYSIWYG block elements.</p>
              </div>

              {/* Template list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="border border-gray-200 p-4 rounded bg-[#fcfcfc] text-left">
                  <span className="text-[9px] text-[#da291c] font-black uppercase tracking-wider">HCT SitRep (Full)</span>
                  <p className="text-xs font-bold text-gray-800 mt-1">Multi-page monthly narrative & targets</p>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono">Source: Afghanistan</p>
                  <div className="mt-4 pt-3 border-t flex justify-between items-center text-[10px]">
                    <span className="text-emerald-700 font-bold">Standardized</span>
                    <button className="text-[#da291c] font-bold">Edit Fields</button>
                  </div>
                </div>

                <div className="border border-gray-200 p-4 rounded bg-[#fcfcfc] text-left">
                  <span className="text-[9px] text-emerald-600 font-black uppercase tracking-wider">Public Factsheet</span>
                  <p className="text-xs font-bold text-gray-800 mt-1">1-3 page public-facing layout, heavy visuals</p>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono">Source: Afghanistan Factsheet</p>
                  <div className="mt-4 pt-3 border-t flex justify-between items-center text-[10px]">
                    <span className="text-emerald-700 font-bold">Standardized</span>
                    <button className="text-[#da291c] font-bold">Edit Fields</button>
                  </div>
                </div>

                <div className="border border-gray-200 p-4 rounded bg-[#fcfcfc] text-left">
                  <span className="text-[9px] text-blue-600 font-black uppercase tracking-wider">Monthly Humanitarian Update</span>
                  <p className="text-xs font-bold text-gray-800 mt-1">OCHA-style cluster performance analysis</p>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono">Source: Somalia</p>
                  <div className="mt-4 pt-3 border-t flex justify-between items-center text-[10px]">
                    <span className="text-emerald-700 font-bold">Standardized</span>
                    <button className="text-[#da291c] font-bold">Edit Fields</button>
                  </div>
                </div>
              </div>

              {/* Template fields drag-and-drop info block */}
              <div className="bg-red-50/50 rounded-lg p-4 border border-red-100 flex items-start space-x-3 text-left">
                <Info className="w-5 h-5 text-[#da291c] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">HART 3.0 Standard Field Library (140+ fields)</span>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    A total of 141 core fields are preloaded from Somalia, Afghanistan, and Gaza responses. Templates dynamically show and hide blocks according to country context. Fields are compiled into standard JSON structures and locked to avoid down-stream migration failures.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* INTEGRATIONS CONNECTION */}
          {activeAdminTab === "integrations" && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-gray-800">A5: Integration and Sync Manager</h4>
                <p className="text-[11px] text-gray-500">Monitor active API handshakes with AMS, Agresso, and DHIS2 servers.</p>
              </div>

              <div className="space-y-3 text-left">
                {integrationList.map(item => (
                  <div key={item.id} className="border border-gray-250 rounded-lg p-4 bg-white hover:border-gray-350 transition-all">
                    <div className="flex justify-between items-center pb-2 border-b">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-extrabold text-stone-900">{item.name}</span>
                        <span className="text-[9px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono font-bold">{item.type}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.status === "Active" ? "bg-emerald-500" : "bg-red-500"}`} />
                        <span className="text-[10px] font-bold text-gray-600 uppercase">{item.status}</span>
                      </div>
                    </div>

                    <div className="pt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Target Endpoint</span>
                        <p className="font-mono text-gray-600 truncate mt-0.5">{item.endpoint}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Purpose / Map Fields</span>
                        <p className="font-medium text-stone-850 mt-0.5">{item.purpose}</p>
                      </div>

                      <div className="pt-2 md:col-span-2 flex justify-between items-center text-[10px] text-gray-400 font-mono mt-1 border-t">
                        <span>Last sync: {item.lastSync}</span>
                        
                        {item.error ? (
                          <div className="flex items-center space-x-2">
                            <span className="text-red-600 font-bold">{item.error}</span>
                            <button
                              type="button"
                              onClick={() => retryIntegration(item.id)}
                              className="bg-red-50 hover:bg-red-100 text-[#da291c] border border-red-200 px-2 py-0.5 rounded font-bold cursor-pointer"
                            >
                              Sync Now
                            </button>
                          </div>
                        ) : (
                          <span className="text-emerald-700 font-bold flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Connection Secure</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SYSTEM CONFIGURATION */}
          {activeAdminTab === "system" && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-gray-800">A6: System Configuration</h4>
                <p className="text-[11px] text-gray-500">Global defaults, branding settings, security parameters, and maintenance window configurations.</p>
              </div>

              <div className="bg-gray-50 border p-4 rounded-lg space-y-4 text-left text-xs font-medium">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Organization Name</label>
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full bg-white border rounded p-2 text-stone-950 font-bold focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Session Timeout Limit (Minutes)</label>
                    <input
                      type="number"
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(Number(e.target.value))}
                      className="w-full bg-white border rounded p-2 text-stone-950 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Minimum Password Length</label>
                    <input
                      type="number"
                      value={pwdMinLength}
                      onChange={(e) => setPwdMinLength(Number(e.target.value))}
                      className="w-full bg-white border rounded p-2 text-stone-950 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-2 border-t pt-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-gray-800">Mandatory Multi-Factor Authentication</span>
                      <p className="text-[10px] text-gray-400">Require all Approver and Administrator profiles to enroll 2FA.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={mfaMandatory}
                      onChange={(e) => setMfaMandatory(e.target.checked)}
                      className="h-4.5 w-4.5 text-[#da291c] focus:ring-0 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t pt-2.5">
                    <div>
                      <span className="font-bold text-red-700">Scheduled Maintenance Mode</span>
                      <p className="text-[10px] text-red-500">Lock the platform workspace into read-only. Standard users will not be able to write edits.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={maintenanceMode}
                      onChange={(e) => setMaintenanceMode(e.target.checked)}
                      className="h-4.5 w-4.5 text-red-700 focus:ring-0 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AUDIT & COMPLIANCE */}
          {activeAdminTab === "audit" && (
            <div className="space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <h4 className="text-sm font-bold text-gray-800">A7: Audit Logs & GDPR Tracking</h4>
                  <p className="text-[11px] text-gray-500">Immutable chronological actions trail for verification & compliance checks.</p>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    className="pl-8 pr-3 py-1 bg-gray-50 border border-gray-350 text-xs rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-red-400 w-44"
                  />
                </div>
              </div>

              {/* Logs chronological block */}
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {auditList
                  .filter(a => a.action.toLowerCase().includes(auditSearch.toLowerCase()) || a.details.toLowerCase().includes(auditSearch.toLowerCase()) || a.user.toLowerCase().includes(auditSearch.toLowerCase()))
                  .map(a => (
                    <div key={a.id} className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-all text-xs bg-[#fafafa]">
                      <div className="flex justify-between items-center border-b pb-1.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-extrabold text-stone-900">{a.action}</span>
                          <span className="text-[9px] bg-red-50 text-red-700 px-1.5 py-0.2 rounded font-bold font-sans">{a.module}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono">{a.timestamp}</span>
                      </div>

                      <div className="pt-2 flex justify-between items-start text-[11px]">
                        <p className="text-stone-800 leading-snug font-medium max-w-md">{a.details}</p>
                        <span className="text-[10px] text-gray-500 font-mono shrink-0">Operator: {a.user}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* BACKUP & RECOVERY */}
          {activeAdminTab === "backup" && (
            <div className="space-y-4 text-left">
              <div>
                <h4 className="text-sm font-bold text-gray-800">A9: Backup & Disaster Recovery (DR)</h4>
                <p className="text-[11px] text-gray-500">Trigger manual differential backups and audit recovery storage status.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-250 p-4 rounded-lg space-y-3 bg-white">
                  <span className="text-xs font-bold text-stone-900 uppercase tracking-wide block border-b pb-1.5">Backup Settings</span>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Scheduled Frequency</span>
                      <span className="font-bold text-stone-850">Every 6 Hours (Continuous)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Backup Encryption</span>
                      <span className="font-bold text-stone-850">AES-256 Enabled</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Retention Storage Policy</span>
                      <span className="font-bold text-stone-850">7 Years (Compliance)</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={triggerManualBackup}
                    className="w-full bg-[#da291c] hover:bg-red-700 text-white rounded font-bold py-2 px-3 text-xs flex items-center justify-center space-x-1 transition-colors cursor-pointer"
                  >
                    <Database className="w-4 h-4" />
                    <span>Run Manual Server Backup</span>
                  </button>
                </div>

                <div className="border border-gray-250 p-4 rounded-lg space-y-3 bg-white flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-stone-900 uppercase tracking-wide block border-b pb-1.5">Disaster Recovery (DR) status</span>
                    <div className="space-y-2 text-xs mt-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">RPO Status (Goal: &lt;1h)</span>
                        <span className="font-bold text-emerald-700 flex items-center"><Check className="w-3 h-3 mr-0.5" /> 23 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">RTO Status (Goal: &lt;4h)</span>
                        <span className="font-bold text-emerald-700 flex items-center"><Check className="w-3 h-3 mr-0.5" /> 12 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Secondary Storage Point</span>
                        <span className="font-bold text-stone-850 font-mono">azure-gl-secondary-cold</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-150 p-2 rounded text-[10px] font-semibold text-center uppercase tracking-wider mt-2 flex items-center justify-center space-x-1">
                    <CheckSquare className="w-4 h-4" />
                    <span>All System Health Protocols green</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Return to workspace */}
      <div className="flex items-center justify-end pt-4 border-t border-gray-200">
        <button
          onClick={() => onNavigate("dashboard")}
          className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded shadow-sm transition-all cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>

    </div>
  );
}
