import React, { useState } from "react";
import { Image as ImageIcon, Plus, Trash2, Eye, FileUp, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { HRC, SupportingImage, UserRole } from "../types";

interface SupportingImagesViewProps {
  activeHrc: HRC | null;
  images: Record<string, SupportingImage[]>;
  onAddImage: (hrcId: string, image: SupportingImage) => void;
  onDeleteImage: (hrcId: string, imageId: string) => void;
  onNavigate: (view: string) => void;
  role: UserRole;
}

// Preset simulated image assets that the user can instantly "attach" for demonstration
const SIMULATED_PHOTOS = [
  {
    name: "Mobile_Health_Team_Herat.jpg",
    caption: "Mobile Health Team clinicians treating families near earthquake central settlements.",
    color: "from-blue-400 to-indigo-600"
  },
  {
    name: "Education_Kit_Dispatches.jpg",
    caption: "Staff arranging 'school-in-a-box' distribution bags for temporary learning centers.",
    color: "from-sky-400 to-emerald-600"
  },
  {
    name: "WASH_WaterTruck_Arrival.jpg",
    caption: "WASH water trucking tank distributing fresh supply to winter encampments.",
    color: "from-teal-400 to-cyan-600"
  },
  {
    name: "Food_Vouchers_Herat.jpg",
    caption: "Mothers receiving emergency cash vouchers for winter sustenance.",
    color: "from-amber-400 to-orange-650"
  }
];

export function SupportingImagesView({
  activeHrc,
  images,
  onAddImage,
  onDeleteImage,
  onNavigate,
  role
}: SupportingImagesViewProps) {
  const isEditable = role === UserRole.Editor;
  const activeList = activeHrc ? (images[activeHrc.id] || []) : [];

  // Local state for attaching a photo template
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customCaption, setCustomCaption] = useState("");
  const [viewingImage, setViewingImage] = useState<SupportingImage | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);

  const handleAttachSimulated = () => {
    if (!activeHrc || !isEditable) return;
    if (!consentGiven) {
      alert("Verification Error: Please check the Parental/Guardian GDPR Consent flag checkbox before uploading/attaching a photograph identifying individuals.");
      return;
    }
    const preset = SIMULATED_PHOTOS[selectedPresetIndex];
    if (!preset) return;

    const newImage: SupportingImage = {
      id: "img-" + Math.random().toString(36).substr(2, 9),
      hrcId: activeHrc.id,
      name: preset.name,
      // Create a gradient colored thumbnail canvas
      dataUrl: preset.color,
      caption: customCaption.trim() || preset.caption,
      uploadedBy: "CurrentUser",
      uploadedAt: new Date().toISOString().split('T')[0],
      hasConsent: true
    };

    onAddImage(activeHrc.id, newImage);
    setCustomCaption("");
    setConsentGiven(false);
    // Automatically view the newly attached image
    setViewingImage(newImage);
  };

  if (!activeHrc) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded p-6 text-center text-xs font-sans">
        * No active Humanitarian Response selected. Click pre-set HRCs in the main Dashboard.
      </div>
    );
  }

  // Set default view image if list has items and none is currently selected
  const activeViewing = viewingImage || (activeList.length > 0 ? activeList[activeList.length - 1] : null);

  return (
    <div className="space-y-6 font-sans p-2 select-none">
      
      {/* View Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-5 h-5 text-[#da291c]" />
          <h3 className="text-sm font-extrabold text-[#2d2d2d] uppercase">Response Supporting Images</h3>
        </div>

        <span className="text-xs bg-slate-100 text-stone-500 border px-2 py-0.5 rounded font-bold font-mono">
          Attached: {activeList.length} Files
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: File list and Upload panel */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Uploader simulator */}
          {isEditable && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-4">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-tight flex items-center space-x-1">
                <FileUp className="w-4 h-4 text-[#da291c]" />
                <span>Upload Response Images</span>
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                    Select Response Image Template
                  </label>
                  <select
                    value={selectedPresetIndex}
                    onChange={(e) => setSelectedPresetIndex(Number(e.target.value))}
                    className="w-full bg-white border border-gray-300 rounded px-2.5 py-1.5 text-xs text-stone-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#da291c]"
                  >
                    {SIMULATED_PHOTOS.map((p, idx) => (
                      <option key={p.name} value={idx}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                    Custom Photo Caption / Description
                  </label>
                  <textarea
                    value={customCaption}
                    onChange={(e) => setCustomCaption(e.target.value)}
                    placeholder="Enter context, date, and community representation details for this image..."
                    className="w-full bg-white border border-gray-300 rounded p-2.5 text-xs text-stone-955 focus:outline-none focus:ring-1 focus:ring-[#da291c] h-14"
                  />
                </div>

                {/* GDPR Consent Flag Checkbox (Required) */}
                <div className="flex items-start space-x-2 bg-red-50/40 p-2.5 border border-red-150 rounded">
                  <input
                    type="checkbox"
                    id="consentCheckbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="h-4 w-4 text-[#da291c] border-gray-300 rounded focus:ring-[#da291c] mt-0.5 cursor-pointer"
                  />
                  <label htmlFor="consentCheckbox" className="text-[10px] font-bold text-red-950 select-none cursor-pointer leading-tight">
                    I confirm Parental/Guardian GDPR consent has been obtained for identifying individuals in this image. ⚠️
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleAttachSimulated}
                  className="w-full bg-[#da291c] hover:bg-red-700 text-white rounded font-bold py-2 px-3 text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Attach Simulated Photo File</span>
                </button>
              </div>
            </div>
          )}

          {/* Uploaded List (matches mockup Page 6 left bottom) */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-xs p-5 space-y-3">
            <h4 className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Uploaded Images List
            </h4>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {activeList.length > 0 ? (
                activeList.map((img) => {
                  const isViewing = activeViewing?.id === img.id;
                  return (
                    <div
                      key={img.id}
                      onClick={() => setViewingImage(img)}
                      className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer transition-all ${
                        isViewing 
                          ? "bg-red-50/55 border-red-350 shadow-xs" 
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <div className={`w-8 h-8 rounded bg-gradient-to-tr ${img.dataUrl} shrink-0 opacity-80`} />
                        <div className="truncate text-left">
                          <p className="text-xs font-bold text-stone-900 truncate font-mono">{img.name}</p>
                          <p className="text-[9px] text-[#da291c] uppercase font-bold">{img.uploadedAt}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1.5 shrink-0">
                        <button
                          type="button"
                          className="p-1 hover:text-[#da291c] text-gray-400 rounded-full"
                          title="View Image"
                          onClick={(e) => { e.stopPropagation(); setViewingImage(img); }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {isEditable && (
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); onDeleteImage(activeHrc.id, img.id); }}
                            className="p-1 hover:text-stone-900 text-gray-400 rounded-full"
                            title="Delete Image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-xs text-gray-400 border border-dashed border-gray-200 rounded">
                  There is nothing attached.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Visual Canvas Viewer (matches Page 6 right exactly when empty) */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-gray-200 shadow-xs p-5 flex flex-col justify-between min-h-[300px]">
          {activeViewing ? (
            <div className="space-y-4 text-left flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-black text-[#da291c] tracking-widest block uppercase">PREVIEWING COMPONENT</span>
                <h4 className="text-xs font-bold text-gray-800 mt-0.5 font-mono truncate">{activeViewing.name}</h4>
              </div>

              {/* Big Photo display */}
              <div className={`w-full h-56 rounded-lg bg-gradient-to-tr ${activeViewing.dataUrl} shadow-inner flex flex-col items-center justify-center relative p-5`}>
                <ImageIcon className="w-14 h-14 text-white/50 mb-2 drop-shadow-sm" />
                <span className="text-white text-xs font-bold bg-black/45 tracking-wider px-3 py-1 rounded">
                  {activeViewing.name}
                </span>

                <div className="absolute top-3 right-3 flex flex-col items-end space-y-1">
                  <span className="text-[10px] text-white bg-red-650 font-bold px-2 py-0.5 rounded uppercase shadow-sm">
                    VERIFIED ATTACHMENT
                  </span>
                  {activeViewing.hasConsent && (
                    <span className="text-[8px] text-emerald-800 bg-emerald-100 font-extrabold px-1.5 py-0.5 rounded uppercase border border-emerald-250 shadow-sm flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>GDPR Consent Secured ✓</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Caption details */}
              <div className="bg-slate-50 border border-gray-200 rounded-md p-3.5">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Image Caption / Context Notes</p>
                <p className="text-xs font-medium text-stone-900 leading-relaxed mt-1 font-serif">
                  "{activeViewing.caption}"
                </p>
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mt-3 pt-2 border-t border-gray-150">
                  <span>Author: {activeViewing.uploadedBy}</span>
                  <span>Date: {activeViewing.uploadedAt}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-400 font-sans my-auto">
              <ImageIcon className="w-14 h-14 text-gray-250 mb-3" />
              <p className="text-xs text-gray-500 font-bold max-w-sm leading-relaxed">
                No response images have been uploaded yet. Add photos from this reporting period to view them here.
              </p>
              <p className="text-[10px] text-gray-400 mt-1 max-w-xs block">
                Ensure all uploaded images comply with Save the Children safeguarding, consent, and data protection policies.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white p-4 rounded-lg shadow-xs">
        <button
          onClick={() => onNavigate("cluster_coordination")}
          className="text-xs bg-gray-100 hover:bg-gray-250 text-stone-750 font-bold px-4 py-2.5 rounded border border-gray-350 transition-all cursor-pointer"
        >
          Previous Unit
        </button>

        <button
          onClick={() => onNavigate("focal_points")}
          className="flex items-center space-x-1 bg-[#da291c] hover:bg-red-700 text-white px-5 py-2.5 rounded text-xs font-bold transition-all duration-150 shadow-sm cursor-pointer"
        >
          <span>Continue to Focal Points</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

    </div>
  );
}
