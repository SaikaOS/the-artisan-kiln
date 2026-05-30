"use client";
import React from "react";

export const Footer: React.FC = () => (
  <footer className="bg-kiln-cream border-t-2 border-kiln-dark/20 py-4 mt-6">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-4 flex-wrap mb-2">
        {["TERMS OF SERVICE", "PRIVACY POLICY", "SHIPPING INFO", "CONTACT US"].map((item, i) => (
          <React.Fragment key={item}>
            <a href="#" className="text-[10px] font-black uppercase tracking-wide text-kiln-dark hover:text-kiln-teal transition-colors">
              {item}
            </a>
            {i < 3 && <span className="text-kiln-dark/40 text-[10px]">|</span>}
          </React.Fragment>
        ))}
      </div>
      <p className="text-[10px] font-bold uppercase tracking-wide text-kiln-dark/60">
        © 2026 The Artisan Kiln. All Rights Reserved.
      </p>
    </div>
  </footer>
);
