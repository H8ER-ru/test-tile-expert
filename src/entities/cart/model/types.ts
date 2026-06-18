import type { Tile } from '@/shared/types/tile';

export interface CartItem extends Tile {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}
