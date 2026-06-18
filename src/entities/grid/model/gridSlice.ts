import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { GridState } from './types';

export const GRID_SIZE = 7;

export const makeEmptyGrid = (): (string | null)[][] =>
  Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

const initialState: GridState = {
  cells: makeEmptyGrid(),
  selectedTileId: null,
};

const gridSlice = createSlice({
  name: 'grid',
  initialState,
  reducers: {
    selectTile(state, action: PayloadAction<string | null>) {
      state.selectedTileId = action.payload;
    },
    placeTile(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      state.cells[row][col] = state.selectedTileId;
    },
    clearCell(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      state.cells[row][col] = null;
    },
    clearGrid(state) {
      state.cells = makeEmptyGrid();
    },
  },
});

export const { selectTile, placeTile, clearCell, clearGrid } = gridSlice.actions;
export default gridSlice.reducer;
