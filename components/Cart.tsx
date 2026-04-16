'use client';

import { useCartStore } from '@/store/useCartStore';
import { formatCurrency } from '@/lib/utils';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { Product } from '@/types';

const PRODUCTS: Product[] = [
  { id: "1", name: "iPhone 13 Pro Max", price: 120000, stock: 10 },
  { id: "2", name: "AirPods Pro (2nd Gen)", price: 32000, stock: 15 },
  { id: "3", name: "MacBook Pro M3", price: 250000, stock: 5 },
  { id: "4", name: "Apple Watch Ultra 2", price: 130000, stock: 0 },
  { id: "5", name: 'iPad Pro 12.9"', price: 180000, stock: 8 },
  { id: "6", name: "Magic Keyboard", price: 45000, stock: 12 },
  { id: "7", name: "HomePod Mini", price: 15000, stock: 20 },
  { id: "8", name: "AirTag 4-Pack", price: 14000, stock: 6 },
];

export function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCartStore();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 text-stone-400 dark:text-stone-600 px-6">
        <div className="w-14 h-14 rounded-2xl bg-stone-100 dark:bg-stone-800/60 flex items-center justify-center">
          <ShoppingCart className="w-7 h-7 opacity-50" />
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-stone-500 dark:text-stone-400">Cart is empty</p>
          <p className="text-xs mt-0.5 text-stone-400 dark:text-stone-500">Select products to add them here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-5 py-3.5 border-b border-stone-200/80 dark:border-stone-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-4 h-4 text-orange-500" />
          <span className="font-bold text-sm text-stone-800 dark:text-stone-100">Current Order</span>
        </div>
        <span className="text-xs font-bold bg-orange-100 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 px-2.5 py-1 rounded-full">
          {cart.reduce((a, i) => a + i.quantity, 0)} items
        </span>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5">
        {cart.map((item) => {
          const stock = PRODUCTS.find(p => p.id === item.productId)?.stock ?? 0;
          return (
            <div
              key={item.productId}
              className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors group"
            >
              {/* Name + unit price */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-stone-800 dark:text-stone-100 truncate leading-tight">
                  {item.name}
                </p>
                <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">
                  {formatCurrency(item.price)} each
                </p>
              </div>

              {/* Qty controls */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1, stock)}
                  className="w-6 h-6 rounded-md bg-stone-100 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-orange-500/20 text-stone-500 hover:text-orange-600 dark:hover:text-orange-400 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-sm font-bold text-stone-800 dark:text-stone-100 select-none">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 1, stock)}
                  disabled={item.quantity >= stock}
                  className="w-6 h-6 rounded-md bg-stone-100 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-orange-500/20 text-stone-500 hover:text-orange-600 dark:hover:text-orange-400 flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              {/* Line total */}
              <span className="text-sm font-bold text-stone-700 dark:text-stone-200 w-20 text-right shrink-0">
                {formatCurrency(item.price * item.quantity)}
              </span>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.productId)}
                className="opacity-0 group-hover:opacity-100 w-6 h-6 flex items-center justify-center rounded-md text-stone-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
