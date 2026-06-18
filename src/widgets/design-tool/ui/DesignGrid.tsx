import { useAppSelector } from '@/app/store';
import { GRID_SIZE } from '@/entities/grid';
import GridCell from './GridCell';

export default function DesignGrid() {
  const selectedTileId = useAppSelector(state => state.grid.selectedTileId);

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-[10px] text-brown italic text-center">
        {selectedTileId
          ? 'Click a cell to place tile · Right-click to clear'
          : 'Select a tile from the palette, then click cells'}
      </p>
      <div
        className="grid gap-0.5 border-2 border-border bg-border p-0.5 rounded"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE }, (_, rIdx) =>
          Array.from({ length: GRID_SIZE }, (_, cIdx) => (
            <GridCell key={`${rIdx}-${cIdx}`} row={rIdx} col={cIdx} />
          ))
        )}
      </div>
    </div>
  );
}
