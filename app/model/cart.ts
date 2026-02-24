import { Istock } from "./stock";

type CartItem = Istock & { qty: number };

export interface ICart {
  cart: CartItem[];
  addToCart: (item: Istock) => void;
  removeFromCart: (productId: number) => void
  decreaseQty: (productId: number) => void;
  clearCart: () => void;
  checkoutCart: (cart: CartItem[]) => void;
}