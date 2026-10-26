import { MenuItem } from '../data/restaurantData';

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  portion?: 'Half' | 'Full';
  unitPrice: number;
  quantity: number;
}
