"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  incrementQuantity,
  decrementQuantity,
  removeItem,
  selectItems,
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
  addNewTile,
} from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import TilePatternSvg from "@/app/components/ui/TilePatternSvg";
import { TileItem, TilePattern } from "@/types";

const ADD_TILE_OPTIONS: TileItem[] = [
  { id: "blue-cross", name: "Blue Cross", price: 27, quantity: 10, pattern: "blue-cross", color: "#1e5fa0", accentColor: "#dce8f5" },
  { id: "red-flower", name: "Red Flower", price: 32, quantity: 10, pattern: "red-flower", color: "#c0392b", accentColor: "#fce8e0" },
  { id: "teal-bird", name: "Teal Bird", price: 35, quantity: 10, pattern: "teal-bird", color: "#1a8080", accentColor: "#e0f0ec" },
  { id: "gold-diamond", name: "Gold Diamond", price: 38, quantity: 10, pattern: "gold-diamond", color: "#b8860b", accentColor: "#faf0dc" },
];

export const MobileCartTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectItems);
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="w-full">
      {/* Table with full border */}
      <div className="border-2 border-kiln-dark overflow-hidden">

        {/* Header row */}
        <div
          className="grid bg-kiln-cream border-b-2 border-kiln-dark"
          style={{ gridTemplateColumns: "2fr 2fr 1fr 1.2fr 1.4fr" }}
        >
          {[
            { label: "Tile\nCollection", br: true },
            { label: "Item", br: true },
            { label: "Quantity\n(sq. ft.)", br: true },
            { label: "Unit Price\n($)", br: true },
            { label: "Actions", br: false },
          ].map(({ label, br }, i) => (
            <div
              key={i}
              className={`px-1.5 py-2 text-center text-[9px] font-black uppercase leading-tight tracking-wide text-kiln-dark ${
                br ? "border-r-2 border-kiln-dark" : ""
              }`}
            >
              {label.split("\n").map((line, li) => (
                <div key={li}>{line}</div>
              ))}
            </div>
          ))}
        </div>

        {/* Item rows */}
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, height: 0, overflow: "hidden" }}
              transition={{ duration: 0.2 }}
              className="grid border-b border-kiln-dark/25 bg-white"
              style={{ gridTemplateColumns: "2fr 2fr 1fr 1.2fr 1.4fr" }}
            >
              {/* Tile Collection: small icon + name */}
              <div className="border-r-2 border-kiln-dark p-1.5 flex flex-col items-center justify-center gap-1">
                <TilePatternSvg pattern={item.pattern} size={40} />
                <span className="text-[8px] font-black uppercase text-center leading-tight text-kiln-dark">
                  {item.name}
                </span>
              </div>

              {/* Item: larger pattern preview */}
              <div className="border-r-2 border-kiln-dark flex items-center justify-center p-1">
                <TilePatternSvg pattern={item.pattern} size={52} />
              </div>

              {/* Quantity */}
              <div className="border-r-2 border-kiln-dark flex items-center justify-center p-1">
                <div className="flex items-center font-mono text-xs font-bold">
                  <span className="text-kiln-dark/40">[</span>
                  <span className="mx-0.5 min-w-[22px] text-center">{item.quantity}</span>
                  <span className="text-kiln-dark/40">]</span>
                </div>
              </div>

              {/* Unit Price */}
              <div className="border-r-2 border-kiln-dark flex items-center justify-center p-1">
                <div className="flex items-center font-mono text-xs font-bold">
                  <span className="text-kiln-dark/40">[</span>
                  <span className="mx-0.5 text-[10px]">${item.price}</span>
                  <span className="text-kiln-dark/40">]</span>
                </div>
              </div>

              {/* Actions: + and trash stacked */}
              <div className="flex flex-col items-center justify-center gap-1 py-2 px-1">
                <div className="flex gap-1">
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => dispatch(incrementQuantity(item.id))}
                    className="w-6 h-6 bg-kiln-teal text-white rounded flex items-center justify-center text-xs font-black hover:bg-kiln-teal/80"
                  >
                    +
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => dispatch(removeItem(item.id))}
                    className="w-6 h-6 bg-kiln-red text-white rounded flex items-center justify-center text-xs hover:bg-kiln-red/80"
                  >
                    🗑
                  </motion.button>
                </div>
                <div className="flex gap-1.5 text-[7px] font-bold uppercase text-kiln-dark/50">
                  <span>Add</span>
                  <span>Remove</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Bottom row: Add button + Totals */}
        <div className="bg-kiln-cream/80 border-t-2 border-kiln-dark p-2 flex items-start justify-between gap-2">
          {/* Left: hand + add button */}
          <div className="flex items-center gap-1">
            {/* Decorative hand holding tile */}
            <div className="w-10 h-10 shrink-0 opacity-70">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <rect x="10" y="5" width="20" height="20" rx="2" fill="#c4622d" opacity="0.7" transform="rotate(-15 20 15)" />
                <path d="M8 28 Q15 20 20 30 Q25 38 32 32" stroke="#2a2318" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAddModal(true)}
              className="border-2 border-kiln-dark bg-white px-2 py-1.5 text-[9px] font-black uppercase tracking-wide flex items-center gap-1 hover:bg-kiln-cream transition-colors"
            >
              <span className="text-kiln-teal font-black text-sm">+</span>
              <TilePatternSvg pattern="terracotta-dot" size={16} />
              <span className="leading-tight">Add New Tile<br />to Cart</span>
            </motion.button>
          </div>

          {/* Right: Subtotal / Shipping / Grand Total */}
          <div className="text-right space-y-0.5 text-[10px] font-bold uppercase shrink-0">
            {[
              { label: "Subtotal:", value: `$${subtotal.toFixed(2)}` },
              { label: "Shipping:", value: shipping === 0 ? "$0.00" : `$${shipping.toFixed(2)}` },
              { label: "Grand Total:", value: `$${grandTotal.toFixed(2)}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center gap-2 justify-end">
                <span className="text-kiln-dark">{label}</span>
                <span className="border-2 border-kiln-dark px-1 py-0.5 font-mono min-w-[70px] text-center text-[10px]">
                  [ {value} ]
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Tile Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="bg-kiln-cream border-2 border-kiln-dark p-5 max-w-xs w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-black uppercase text-base mb-3 font-display text-kiln-dark">
                Add New Tile
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {ADD_TILE_OPTIONS.map((opt) => (
                  <motion.button
                    key={opt.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      dispatch(addNewTile(opt));
                      setShowAddModal(false);
                    }}
                    className="border-2 border-kiln-dark p-2 flex flex-col items-center gap-1 bg-white hover:bg-kiln-cream/50"
                  >
                    <TilePatternSvg pattern={opt.pattern} size={44} />
                    <span className="text-[9px] font-bold uppercase">{opt.name}</span>
                    <span className="text-[9px] font-mono">${opt.price}/sq.ft</span>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="mt-3 w-full border-2 border-kiln-dark py-2 text-xs font-bold uppercase hover:bg-white"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
