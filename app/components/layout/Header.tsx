"use client";
import React from "react";
import TilePatternSvg from "@/app/components/ui/TilePatternSvg";

export const Header: React.FC = () => {
  return (
    <header className="w-full">
      {/* Nav bar */}
      <nav className="bg-kiln-cream border-b border-kiln-dark/20 px-4 py-2 flex items-center justify-between">
        {/* Desktop nav items */}
        <div className="hidden md:flex items-center gap-6">
          {["HOME", "SHOP", "COLLECTIONS", "ABOUT US", "FAQ", "GALLERY", "BLOG"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs font-black uppercase tracking-wide text-kiln-dark hover:text-kiln-teal transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        {/* Mobile nav items */}
        <div className="flex md:hidden items-center gap-4">
          {["SHOP", "COLLECTIONS", "ABOUT US"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs font-black uppercase tracking-wide text-kiln-dark"
            >
              {item}
            </a>
          ))}
        </div>
        {/* Right side */}
        <div className="flex items-center gap-3">
          <button className="relative">
            <span className="text-xl">🛒</span>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-kiln-dark text-white text-[9px] font-black rounded-full flex items-center justify-center">
              3
            </span>
          </button>
          <button className="text-xl">👤</button>
          <button className="hidden md:block bg-kiln-dark text-white text-xs font-black uppercase px-3 py-1.5 tracking-wide">
            A. Smith
          </button>
          <button className="md:hidden bg-kiln-blue text-white text-xs font-black uppercase px-3 py-1.5 rounded">
            Log In
          </button>
        </div>
      </nav>

      {/* Title section */}
      <div className="bg-kiln-cream px-4 py-4 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Decorative tiles - desktop */}
        <div className="absolute left-4 top-2 hidden lg:flex gap-1">
          <TilePatternSvg pattern="ocean-wave" size={48} />
          <TilePatternSvg pattern="terracotta-dot" size={48} />
        </div>
        <div className="absolute right-4 top-2 hidden lg:flex gap-1">
          <TilePatternSvg pattern="yellow-star" size={48} />
          <TilePatternSvg pattern="forest-fern" size={48} />
        </div>

        {/* Title */}
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-wider font-display text-kiln-dark">
            Ceramic Tile Order Form
          </h1>
        </div>

        {/* Subtitle with mini tiles */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {(["ocean-wave", "terracotta-dot", "forest-fern"] as const).map((p) => (
              <TilePatternSvg key={p} pattern={p} size={20} />
            ))}
          </div>
          <p className="text-sm sm:text-base font-black uppercase tracking-widest text-kiln-dark">
            The Artisan Kiln
          </p>
          <div className="flex gap-0.5">
            {(["yellow-star", "blue-cross", "gold-diamond"] as const).map((p) => (
              <TilePatternSvg key={p} pattern={p} size={20} />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
