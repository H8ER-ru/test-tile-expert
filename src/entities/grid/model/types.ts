export type GridCell = string | null;

export interface GridState {
  cells: GridCell[][];
  selectedTileId: string | null;
}
