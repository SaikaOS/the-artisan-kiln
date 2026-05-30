import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DesignGridState, TilePattern } from "@/types";

const GRID_SIZE = 6;

function createEmptyGrid(): (TilePattern | null)[][] {
  return Array(GRID_SIZE)
    .fill(null)
    .map(() => Array(GRID_SIZE).fill(null));
}

const initialState: DesignGridState = {
  grid: createEmptyGrid(),
  selectedTile: null,
};

export const designGridSlice = createSlice({
  name: "designGrid",
  initialState,
  reducers: {
    selectTile(state, action: PayloadAction<TilePattern | null>) {
      state.selectedTile = action.payload;
    },
    placeTile(
      state,
      action: PayloadAction<{ row: number; col: number }>
    ) {
      const { row, col } = action.payload;
      if (state.selectedTile) {
        state.grid[row][col] = state.selectedTile;
      }
    },
    removeTileFromGrid(
      state,
      action: PayloadAction<{ row: number; col: number }>
    ) {
      const { row, col } = action.payload;
      state.grid[row][col] = null;
    },
    clearGrid(state) {
      state.grid = createEmptyGrid();
    },
  },
});

export const { selectTile, placeTile, removeTileFromGrid, clearGrid } =
  designGridSlice.actions;

export default designGridSlice.reducer;

export const selectGrid = (state: { designGrid: DesignGridState }) =>
  state.designGrid.grid;
export const selectSelectedTile = (state: { designGrid: DesignGridState }) =>
  state.designGrid.selectedTile;
