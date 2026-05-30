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

const ADD_TILE_OPTIONS: { id: string; name: string; price: number; pattern: TilePattern; color: string; accentColor: string }[] = [
  { id: "blue-cross", name: "Blue Cross", price: 27, pattern: "blue-cross", color: "#1e5fa0", accentColor: "#dce8f5" },
  { id: "red-flower", name: "Red Flower", price: 32, pattern: "red-flower", color: "#c0392b", accentColor: "#fce8e0" },
  { id: "teal-bird", name: "Teal Bird", price: 35, pattern: "teal-bird", color: "#1a8080", accentColor: "#e0f0ec" },
  { id: "gold-diamond", name: "Gold Diamond", price: 38, pattern: "gold-diamond", color: "#b8860b", accentColor: "#faf0dc" },
];

export const CartTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectItems);
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="w-full">
      <h2 className="text-xl font-black uppercase tracking-wider mb-3 font-display text-kiln-dark">
        Shopping Cart &amp; Design Tool
      </h2>

      {/* Table */}
      <div className="border-2 border-kiln-dark overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1fr_1fr_auto_auto_auto] bg-kiln-cream border-b-2 border-kiln-dark text-[10px] md:text-[11px] font-black uppercase tracking-wide">
          <div className="p-2 border-r-2 border-kiln-dark">Tile Collection</div>
          <div className="p-2 border-r-2 border-kiln-dark">Item</div>
          <div className="p-2 border-r-2 border-kiln-dark text-center whitespace-nowrap">
            Quantity<br/>(sq. ft.)
          </div>
          <div className="p-2 border-r-2 border-kiln-dark text-center whitespace-nowrap">
            Unit Price<br/>($)
          </div>
          <div className="p-2 text-center">Actions</div>
        </div>

        {/* Rows */}
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-[1fr_1fr_auto_auto_auto] border-b border-kiln-dark/30 bg-white hover:bg-kiln-cream/40 transition-colors"
            >
              {/* Tile Collection */}
              <div className="p-2 border-r border-kiln-dark/30 flex flex-col items-center justify-center gap-1">
                <TilePatternSvg pattern={item.pattern} size={44} />
                <span className="text-[9px] font-bold uppercase tracking-wide text-center text-kiln-dark leading-tight">
                  {item.name}
                </span>
              </div>

              {/* Item (larger preview) */}
              <div className="p-2 border-r border-kiln-dark/30 flex items-center justify-center">
                <TilePatternSvg pattern={item.pattern} size={54} />
              </div>

              {/* Quantity */}
              <div className="p-2 border-r border-kiln-dark/30 flex items-center justify-center">
                <div className="flex items-center border-2 border-kiln-dark font-mono text-sm font-bold px-1">
                  <span className="text-kiln-dark/50 mr-1">[</span>
                  <span className="min-w-[28px] text-center">{item.quantity}</span>
                  <span className="text-kiln-dark/50 ml-1">]</span>
                </div>
              </div>

              {/* Price */}
              <div className="p-2 border-r border-kiln-dark/30 flex items-center justify-center">
                <div className="flex items-center border-2 border-kiln-dark font-mono text-sm font-bold px-1">
                  <span className="text-kiln-dark/50 mr-1">[</span>
                  <span>${item.price.toFixed(2)}</span>
                  <span className="text-kiln-dark/50 ml-1">]</span>
                </div>
              </div>

              {/* Actions */}
              <div className="p-2 flex flex-col gap-1 items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => dispatch(incrementQuantity(item.id))}
                  className="w-7 h-7 bg-kiln-teal text-white rounded flex items-center justify-center text-sm font-bold hover:bg-kiln-teal/80 transition-colors"
                  title="Add"
                >
                  +
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => dispatch(removeItem(item.id))}
                  className="w-7 h-7 bg-kiln-red text-white rounded flex items-center justify-center text-sm font-bold hover:bg-kiln-red/80 transition-colors"
                  title="Remove"
                >
                  🗑
                </motion.button>
                <div className="flex gap-1 text-[8px] font-bold uppercase text-kiln-dark/60">
                  <span>Add</span>
                  <span>Remove</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Subtotals row */}
        <div className="bg-kiln-cream/70 p-2 border-t-2 border-kiln-dark">
          <div className="flex justify-between items-start">
            {/* Add new tile button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1 border-2 border-kiln-dark bg-white px-2 py-1.5 text-[10px] font-black uppercase tracking-wide hover:bg-kiln-cream transition-colors"
            >
              <span className="text-kiln-teal font-black text-sm">+</span>
              <TilePatternSvg pattern="terracotta-dot" size={20} />
              <span>Add New Tile<br/>to Cart</span>
            </motion.button>

            {/* Totals */}
            <div className="text-right space-y-0.5 text-[11px] font-bold uppercase">
              <div className="flex gap-3 items-center justify-end">
                <span>Subtotal:</span>
                <span className="border-2 border-kiln-dark px-1.5 py-0.5 font-mono min-w-[80px] text-center">
                  [ ${subtotal.toFixed(2)} ]
                </span>
              </div>
              <div className="flex gap-3 items-center justify-end">
                <span>Shipping:</span>
                <span className="border-2 border-kiln-dark px-1.5 py-0.5 font-mono min-w-[80px] text-center">
                  [ {shipping === 0 ? "$0.00" : `$${shipping.toFixed(2)}`} ]
                </span>
              </div>
              <div className="flex gap-3 items-center justify-end">
                <span>Grand Total:</span>
                <span className="border-2 border-kiln-dark px-1.5 py-0.5 font-mono min-w-[80px] text-center font-black">
                  [ ${grandTotal.toFixed(2)} ]
                </span>
              </div>
            </div>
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
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-kiln-cream border-2 border-kiln-dark p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-black uppercase text-lg mb-4 font-display">Add New Tile</h3>
              <div className="grid grid-cols-2 gap-3">
                {ADD_TILE_OPTIONS.map((opt) => (
                  <motion.button
                    key={opt.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      dispatch(addNewTile({ ...opt, quantity: 10 }));
                      setShowAddModal(false);
                    }}
                    className="border-2 border-kiln-dark p-2 flex flex-col items-center gap-1 bg-white hover:bg-kiln-cream/50 transition-colors"
                  >
                    <TilePatternSvg pattern={opt.pattern} size={48} />
                    <span className="text-[10px] font-bold uppercase">{opt.name}</span>
                    <span className="text-[10px] font-mono">${opt.price}/sq.ft</span>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="mt-4 w-full border-2 border-kiln-dark py-2 text-sm font-bold uppercase hover:bg-white transition-colors"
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
