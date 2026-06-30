import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  theme?: "red" | "white";
}

export function Logo({ size = "md", theme = "red" }: LogoProps) {
  const containerClass = "flex items-center space-x-2";
  
  const circleSizes = {
    sm: "w-6 h-6",
    md: "w-9 h-9",
    lg: "w-14 h-14"
  };

  const textSizes = {
    sm: "text-xs font-bold leading-tight",
    md: "text-sm font-bold tracking-tight leading-none",
    lg: "text-xl font-extrabold tracking-tight"
  };

  const sloganSizes = {
    sm: "text-[6px]",
    md: "text-[8px] tracking-wider",
    lg: "text-[10px] tracking-widest"
  };

  const isRed = theme === "red";

  return (
    <div className={containerClass}>
      {/* Save the Children Icon Shape */}
      <div 
        className={`${circleSizes[size]} rounded-full ${isRed ? "bg-[#da291c]" : "bg-white"} flex items-center justify-center shadow-sm relative shrink-0`}
      >
        {/* Simple stylized vector of the Child with open arms in the circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Head */}
          <div className={`w-1.5 h-1.5 rounded-full ${isRed ? "bg-white" : "bg-[#da291c]"} mb-0.5`} />
          {/* Arms (upside-down crescent/curved line) */}
          <div className={`w-3.5 h-[3px] rounded-full ${isRed ? "bg-white" : "bg-[#da291c]"} mb-0.5`} />
          {/* Body/Legs */}
          <div className={`w-1 h-2 rounded-full ${isRed ? "bg-white" : "bg-[#da291c]"}`} />
        </div>
      </div>
      
      {/* Wordmark */}
      <div className="flex flex-col">
        <span 
          className={`${textSizes[size]} font-sans ${isRed ? "text-[#2d2d2d]" : "text-white"}`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {size === "lg" ? "Save the Children" : "Save the Children"}
        </span>
        {size === "lg" && (
          <span className={`text-[9px] uppercase font-semibold select-none ${isRed ? "text-[#da291c]" : "text-red-200"}`}>
            International humanitarian
          </span>
        )}
      </div>
    </div>
  );
}
