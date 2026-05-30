"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { placeTile, removeTileFromGrid, selectTile, selectGrid, selectSelectedTile, clearGrid } from "@/store/designGridSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import TilePatternSvg from "@/app/components/ui/TilePatternSvg";
import { TilePattern, PALETTE_TILES } from "@/types";

const GRID_SIZE = 6;

export const DesignTool: React.FC = () => {
  const dispatch = useAppDispatch();
  const grid = useAppSelector(selectGrid);
  const selectedTile = useAppSelector(selectSelectedTile);

  const handleCellClick = (row: number, col: number) => {
    if (selectedTile) {
      dispatch(placeTile({ row, col }));
    } else if (grid[row][col]) {
      dispatch(removeTileFromGrid({ row, col }));
    }
  };

  const handleRightClick = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    dispatch(removeTileFromGrid({ row, col }));
  };

  return (
    <div className="flex gap-3 h-full">
      {/* Grid */}
      <div className="flex-1 flex flex-col">
        <div className="text-center mb-2">
          <p className="text-xs font-bold uppercase tracking-wide text-kiln-dark">
            Visualize Your Order:
          </p>
          <p className="text-[10px] text-kiln-dark/60">
            {selectedTile
              ? `Placing: ${PALETTE_TILES.find((t) => t.pattern === selectedTile)?.label}. Click cells to place.`
              : "Select a tile from the palette, then click the grid."}
          </p>
        </div>

        {/* Grid container */}
        <div
          className="flex-1 border-2 border-kiln-dark p-1 bg-kiln-cream relative overflow-hidden"
          style={{ cursor: selectedTile ? "crosshair" : "default" }}
        >
          <div
            className="grid gap-0.5 h-full"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
          >
            {Array.from({ length: GRID_SIZE }).map((_, row) =>
              Array.from({ length: GRID_SIZE }).map((_, col) => {
                const tile = grid[row]?.[col];
                return (
                  <motion.div
                    key={`${row}-${col}`}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCellClick(row, col)}
                    onContextMenu={(e) => handleRightClick(e, row, col)}
                    className="relative border border-kiln-dark/20 bg-kiln-parchment overflow-hidden cursor-pointer"
                  >
                    <AnimatePresence>
                      {tile ? (
                        <motion.div
                          key={tile}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="w-full h-full"
                        >
                          <TilePatternSvg
                            pattern={tile}
                            size={100}
                            className="w-full h-full"
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="empty"
                          className="w-full h-full bg-kiln-parchment/50"
                        />
                      )}
                    </AnimatePresence>

                    {/* Hover highlight */}
                    {selectedTile && !tile && (
                      <div className="absolute inset-0 bg-kiln-teal/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                    )}
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Clear button overlay */}
          <button
            onClick={() => dispatch(clearGrid())}
            className="absolute top-1 right-1 bg-kiln-dark/80 text-white text-[9px] font-bold uppercase px-1.5 py-0.5 hover:bg-kiln-red transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Palette */}
      <div className="w-[88px] flex flex-col">
        <p className="text-[10px] font-black uppercase tracking-wide text-kiln-dark mb-2 text-center">
          Design Palate
        </p>
        <div className="flex-1 overflow-y-auto space-y-1 pr-0.5">
          {PALETTE_TILES.map(({ pattern, label }) => (
            <motion.button
              key={pattern}
              whileHover={{ scale: 1.05, x: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                dispatch(selectTile(selectedTile === pattern ? null : pattern))
              }
              className={`w-full border-2 transition-all overflow-hidden ${
                selectedTile === pattern
                  ? "border-kiln-teal shadow-[0_0_0_2px_#2a7a6a] scale-105"
                  : "border-kiln-dark/40 hover:border-kiln-dark"
              }`}
              title={label}
            >
              <TilePatternSvg pattern={pattern} size={84} className="w-full h-auto" />
            </motion.button>
          ))}
        </div>

        {selectedTile && (
          <motion.button
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => dispatch(selectTile(null))}
            className="mt-2 w-full text-[9px] font-bold uppercase border border-kiln-dark/50 py-1 hover:bg-kiln-cream transition-colors"
          >
            Deselect
          </motion.button>
        )}
      </div>
    </div>
  );
};
