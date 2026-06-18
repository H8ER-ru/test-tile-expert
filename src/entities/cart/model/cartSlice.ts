import { createSlice, createSelector, type PayloadAction } from '@reduxjs/toolkit';
import type { Tile } from '@/shared/types/tile';
import type { CartItem, CartState } from './types';

const INITIAL_TILES: CartItem[] = [
  { id: 'ocean-wave',     name: 'Ocean Wave',     image: '/tiles/ocean-wave.svg',     price: 28, quantity: 150 },
  { id: 'forest-fern',    name: 'Forest Fern',    image: '/tiles/forest-fern.svg',    price: 30, quantity: 75  },
  { id: 'terracotta-dot', name: 'Terracotta Dot', image: '/tiles/terracotta-dot.svg', price: 26, quantity: 200 },
  { id: 'yellow-star',    name: 'Yellow Star',    image: '/tiles/yellow-star.svg',    price: 29, quantity: 50  },
];

const initialState: CartState = { items: INITIAL_TILES };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Tile>) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

const selectItems = (state: { cart: CartState }) => state.cart.items;

export const selectSubtotal = createSelector(selectItems, items =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectShipping = createSelector(selectSubtotal, subtotal =>
  subtotal > 500 ? 0 : 25
);

export const selectGrandTotal = createSelector(
  selectSubtotal,
  selectShipping,
  (subtotal, shipping) => subtotal + shipping
);

export const selectCartItems = selectItems;

export default cartSlice.reducer;
