import { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { placeTile, clearCell } from '@/entities/grid';
import { TILE_CATALOG } from '@/entities/tile';

interface Props {
  row: number;
  col: number;
}

const GridCell = memo(function GridCell({ row, col }: Props) {
  const dispatch = useAppDispatch();
  const cellId = useAppSelector(state => state.grid.cells[row][col]);
  const selectedTileId = useAppSelector(state => state.grid.selectedTileId);

  const tile = cellId ? TILE_CATALOG.find(t => t.id === cellId) ?? null : null;
  const isHighlighted = selectedTileId !== null;

  const [imgError, setImgError] = useState(false);
  useEffect(() => { setImgError(false); }, [cellId]);

  const handleClick = () => {
    if (selectedTileId) {
      dispatch(placeTile({ row, col }));
    } else {
      dispatch(clearCell({ row, col }));
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(clearCell({ row, col }));
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      className={[
        'w-10 h-10 rounded-sm cursor-pointer overflow-hidden',
        tile ? '' : 'bg-cream-dark',
        isHighlighted && !tile ? 'ring-1 ring-gold ring-inset' : '',
      ].join(' ')}
      title={tile ? tile.name : 'Empty'}
    >
      {tile && (
        imgError
          ? <div className="w-full h-full bg-gold" />
          : <img
              src={tile.image}
              alt={tile.name}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
      )}
    </motion.div>
  );
});

export default GridCell;
