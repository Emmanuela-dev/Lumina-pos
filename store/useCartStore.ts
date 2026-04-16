import { create } from 'zustand';
import { CartItem, Product } from '../types';

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number, stock: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find((item) => item.productId === product.id);

    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        return {
          cart: state.cart.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return state; // Do nothing if attempting to exceed stock
    }

    if (product.stock > 0) {
      return {
        cart: [...state.cart, {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        }]
      };
    }
    return state;
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((item) => item.productId !== productId),
  })),

  updateQuantity: (productId, quantity, stock) => set((state) => {
    if (quantity <= 0) {
      return { cart: state.cart.filter(item => item.productId !== productId) };
    }
    if (quantity > stock) {
      return state; // Prevent exceeding stock
    }
    return {
      cart: state.cart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      ),
    };
  }),

  clearCart: () => set({ cart: [] }),
}));
