import { AnimatePresence } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/app/store';
import { selectCartItems, addItem } from '@/entities/cart';
import { TILE_CATALOG } from '@/entities/tile';
import CartRow from './CartRow';
import CartSummary from './CartSummary';

export default function ShoppingCart() {
  const items = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();

  const availableToAdd = TILE_CATALOG.filter(t => !items.some(i => i.id === t.id));

  return (
    <div className="border-2 border-border rounded bg-cream p-3">
      <h2
        className="text-sm font-bold tracking-widest uppercase text-brown-dark mb-3 border-b-2 border-gold pb-1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Shopping Cart &amp; Design Tool
      </h2>

      <table className="w-full text-xs">
        <thead>
          <tr className="text-[10px] font-bold uppercase tracking-wider text-brown border-b border-border">
            <th className="pb-1 text-left">Tile Collection</th>
            <th className="pb-1 text-center">Qty (sq.ft.)</th>
            <th className="pb-1 text-center">Price</th>
            <th className="pb-1 text-center">Del</th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {items.map(item => (
              <CartRow key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </tbody>
      </table>

      {availableToAdd.length > 0 && (
        <div className="mt-3 pt-2 border-t border-border flex flex-wrap gap-2">
          {availableToAdd.map(tile => (
            <button
              key={tile.id}
              onClick={() => dispatch(addItem(tile))}
              className="text-[10px] px-2 py-1 border border-olive text-olive rounded hover:bg-olive hover:text-white transition-colors flex items-center gap-1"
            >
              <span>+</span>
              <span>ADD {tile.name.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}

      <CartSummary />
    </div>
  );
}
