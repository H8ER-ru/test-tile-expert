import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import gridReducer, { selectTile, placeTile, clearCell, clearGrid, makeEmptyGrid } from './gridSlice';
import type { GridState } from './types';

const makeStore = (override?: Partial<GridState>) =>
  configureStore({
    reducer: { grid: gridReducer },
    preloadedState: {
      grid: { cells: makeEmptyGrid(), selectedTileId: null, ...override },
    },
  });

describe('gridSlice reducers', () => {
  it('initial state is 7×7 empty grid with no selection', () => {
    const store = makeStore();
    const { cells, selectedTileId } = store.getState().grid;
    expect(cells).toHaveLength(7);
    expect(cells[0]).toHaveLength(7);
    cells.forEach(row => row.forEach(cell => expect(cell).toBeNull()));
    expect(selectedTileId).toBeNull();
  });

  it('selectTile sets selectedTileId', () => {
    const store = makeStore();
    store.dispatch(selectTile('ocean-wave'));
    expect(store.getState().grid.selectedTileId).toBe('ocean-wave');
  });

  it('selectTile(null) clears selection', () => {
    const store = makeStore({ selectedTileId: 'ocean-wave' });
    store.dispatch(selectTile(null));
    expect(store.getState().grid.selectedTileId).toBeNull();
  });

  it('selectTile replaces previous selection', () => {
    const store = makeStore({ selectedTileId: 'ocean-wave' });
    store.dispatch(selectTile('forest-fern'));
    expect(store.getState().grid.selectedTileId).toBe('forest-fern');
  });

  it('placeTile places selectedTileId at given cell', () => {
    const store = makeStore({ selectedTileId: 'forest-fern' });
    store.dispatch(placeTile({ row: 2, col: 3 }));
    expect(store.getState().grid.cells[2][3]).toBe('forest-fern');
  });

  it('placeTile does not affect other cells', () => {
    const store = makeStore({ selectedTileId: 'yellow-star' });
    store.dispatch(placeTile({ row: 0, col: 0 }));
    expect(store.getState().grid.cells[0][1]).toBeNull();
    expect(store.getState().grid.cells[1][0]).toBeNull();
  });

  it('placeTile with null selectedTileId clears the cell', () => {
    const cells = makeEmptyGrid();
    cells[1][1] = 'ocean-wave';
    const store = makeStore({ cells, selectedTileId: null });
    store.dispatch(placeTile({ row: 1, col: 1 }));
    expect(store.getState().grid.cells[1][1]).toBeNull();
  });

  it('placeTile replaces existing tile in cell', () => {
    const cells = makeEmptyGrid();
    cells[0][0] = 'ocean-wave';
    const store = makeStore({ cells, selectedTileId: 'yellow-star' });
    store.dispatch(placeTile({ row: 0, col: 0 }));
    expect(store.getState().grid.cells[0][0]).toBe('yellow-star');
  });

  it('clearCell sets cell to null', () => {
    const cells = makeEmptyGrid();
    cells[3][4] = 'terracotta-dot';
    const store = makeStore({ cells });
    store.dispatch(clearCell({ row: 3, col: 4 }));
    expect(store.getState().grid.cells[3][4]).toBeNull();
  });

  it('clearCell on already-empty cell stays null', () => {
    const store = makeStore();
    store.dispatch(clearCell({ row: 0, col: 0 }));
    expect(store.getState().grid.cells[0][0]).toBeNull();
  });

  it('clearGrid resets all cells to null', () => {
    const cells = makeEmptyGrid();
    cells[0][0] = 'ocean-wave';
    cells[6][6] = 'yellow-star';
    cells[3][3] = 'forest-fern';
    const store = makeStore({ cells, selectedTileId: 'ocean-wave' });
    store.dispatch(clearGrid());
    store.getState().grid.cells.forEach(row =>
      row.forEach(cell => expect(cell).toBeNull())
    );
  });

  it('clearGrid preserves selectedTileId', () => {
    const store = makeStore({ selectedTileId: 'forest-fern' });
    store.dispatch(clearGrid());
    expect(store.getState().grid.selectedTileId).toBe('forest-fern');
  });

  it('can fill all 49 cells', () => {
    const store = makeStore({ selectedTileId: 'ocean-wave' });
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        store.dispatch(placeTile({ row: r, col: c }));
      }
    }
    store.getState().grid.cells.forEach(row =>
      row.forEach(cell => expect(cell).toBe('ocean-wave'))
    );
  });

  it('placeTile at corner cells works correctly', () => {
    const store = makeStore({ selectedTileId: 'terracotta-dot' });
    store.dispatch(placeTile({ row: 0, col: 0 }));
    store.dispatch(placeTile({ row: 0, col: 6 }));
    store.dispatch(placeTile({ row: 6, col: 0 }));
    store.dispatch(placeTile({ row: 6, col: 6 }));
    const { cells } = store.getState().grid;
    expect(cells[0][0]).toBe('terracotta-dot');
    expect(cells[0][6]).toBe('terracotta-dot');
    expect(cells[6][0]).toBe('terracotta-dot');
    expect(cells[6][6]).toBe('terracotta-dot');
  });
});
