"use client";
import React from "react";
import TilePatternSvg from "@/app/components/ui/TilePatternSvg";

export const MobileFooter: React.FC = () => (
  <footer className="relative mt-6 overflow-hidden">
    {/* Decorative bottom strip from mobile design */}
    <div className="relative h-32 flex items-end">
      {/* Botanical decorations */}
      <div className="absolute bottom-0 left-0 flex gap-1 opacity-70">
        <TilePatternSvg pattern="ocean-wave" size={44} />
        <TilePatternSvg pattern="terracotta-dot" size={44} />
      </div>

      {/* Floating tile shards - bottom left */}
      <div className="absolute bottom-2 left-12 opacity-50">
        <div className="w-8 h-8 border border-kiln-dark/30 rotate-12 overflow-hidden">
          <TilePatternSvg pattern="yellow-star" size={32} />
        </div>
      </div>

      {/* Hand holding tile — bottom right */}
      <div className="absolute bottom-0 right-0 w-24 h-28 opacity-80">
        <svg viewBox="0 0 100 120" className="w-full h-full">
          {/* Tile */}
          <rect x="35" y="5" width="50" height="50" rx="4" fill="#d4a017" opacity="0.85" transform="rotate(-10 60 30)" />
          <rect x="40" y="10" width="40" height="40" rx="3" fill="none" stroke="#b8860b" strokeWidth="1.5" transform="rotate(-10 60 30)" />
          {/* Simplified hand */}
          <path d="M20 90 Q30 70 45 60 Q55 55 65 65 Q75 75 70 90 Q65 105 50 115 Q35 120 20 110 Z" fill="#f0d0b0" />
          <path d="M45 60 Q50 45 55 40" stroke="#d4b090" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M55 65 Q62 52 65 46" stroke="#d4b090" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M62 72 Q72 62 74 56" stroke="#d4b090" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Center content */}
      <div className="w-full text-center pb-3 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-1.5">
          <a href="#" className="text-[10px] font-black uppercase tracking-wide text-kiln-dark">
            Terms
          </a>
          <a href="#" className="text-[10px] font-black uppercase tracking-wide text-kiln-dark">
            Contact
          </a>
        </div>

        {/* Botanical dots */}
        <div className="flex items-center justify-center gap-2 opacity-60">
          <div className="w-1.5 h-1.5 rounded-full bg-kiln-red" />
          <div className="w-2 h-2 rounded-full bg-kiln-sage" />
          <div className="w-1 h-1 rounded-full bg-kiln-gold" />
        </div>
      </div>
    </div>
  </footer>
);
