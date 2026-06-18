import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { selectTile, clearGrid } from '@/entities/grid';
import { TILE_CATALOG } from '@/entities/tile';

export default function DesignPalette() {
  const dispatch = useAppDispatch();
  const selectedTileId = useAppSelector(state => state.grid.selectedTileId);

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-[10px] font-bold tracking-widest uppercase text-brown-dark border-b border-border pb-1">
        Design Palette
      </h3>
      <div className="flex flex-col gap-2">
        {TILE_CATALOG.map(tile => (
          <motion.button
            key={tile.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => dispatch(selectTile(selectedTileId === tile.id ? null : tile.id))}
            className={[
              'flex items-center gap-2 p-1.5 rounded border-2 transition-all text-left relative',
              selectedTileId === tile.id
                ? 'border-gold bg-gold/20 ring-2 ring-gold/40 shadow-md'
                : 'border-border bg-cream-dark hover:border-brown-light',
            ].join(' ')}
          >
            {selectedTileId === tile.id && (
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-gold shadow-sm" />
            )}
            <img
              src={tile.image}
              alt={tile.name}
              className="w-10 h-10 rounded object-cover shrink-0"
              onError={e => {
                const el = e.target as HTMLImageElement;
                el.style.display = 'none';
              }}
            />
            <div>
              <p className="text-[10px] font-bold text-brown-dark leading-tight">{tile.name}</p>
              <p className="text-[10px] text-brown">${tile.price.toFixed(2)}/sq.ft</p>
            </div>
          </motion.button>
        ))}
      </div>
      <button
        onClick={() => dispatch(clearGrid())}
        className="mt-1 text-[10px] text-brown hover:text-terracotta underline text-center transition-colors"
      >
        Clear Grid
      </button>
    </div>
  );
}
