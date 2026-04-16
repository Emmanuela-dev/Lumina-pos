'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';
import { cn, formatCurrency } from '@/lib/utils';
import { Search, Plus, Minus } from 'lucide-react';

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

const ICONS: Record<string, string> = {
  "1": "📱", "2": "🎧", "3": "💻", "4": "⌚",
  "5": "📲", "6": "⌨️", "7": "🔊", "8": "🏷️",
};

export function ProductList() {
  const [query, setQuery] = useState('');
  const addToCart = useCartStore((s) => s.addToCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cart = useCartStore((s) => s.cart);

  const filtered = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="shrink-0 px-5 py-4 border-b border-stone-200/80 dark:border-stone-800/80 bg-white/40 dark:bg-stone-950/40 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-stone-800 dark:text-stone-100 text-base">Product Catalog</h2>
          <span className="text-xs font-semibold text-stone-400 dark:text-stone-500 bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-full">
            {PRODUCTS.length} items
          </span>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700/60 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400 transition-all"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-5">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-stone-400 dark:text-stone-500">
            <p className="text-sm font-semibold">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {filtered.map((product) => {
              const cartItem = cart.find(i => i.productId === product.id);
              const qty = cartItem?.quantity ?? 0;
              const availableStock = product.stock - qty;
              const isOutOfStock = product.stock === 0;
              const isMaxed = availableStock <= 0 && !isOutOfStock;

              return (
                <div
                  key={product.id}
                  className={cn(
                    "relative flex flex-col rounded-2xl border p-4 transition-all duration-200 bg-white dark:bg-stone-900",
                    isOutOfStock
                      ? "border-stone-200 dark:border-stone-800 opacity-50"
                      : "border-stone-200 dark:border-stone-800 hover:border-orange-300 dark:hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/8 hover:-translate-y-0.5"
                  )}
                >
                  {/* Stock badge */}
                  <span className={cn(
                    "absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full",
                    isOutOfStock
                      ? "bg-red-100 text-red-500 dark:bg-red-500/15 dark:text-red-400"
                      : availableStock <= 3
                        ? "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                        : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                  )}>
                    {isOutOfStock ? "Out of stock" : `${availableStock} left`}
                  </span>

                  {/* Icon */}
                  <div className="text-3xl mb-3 leading-none">{ICONS[product.id] ?? "📦"}</div>

                  {/* Name */}
                  <p className="text-sm font-bold text-stone-800 dark:text-stone-100 leading-snug mb-1 pr-10">
                    {product.name}
                  </p>

                  {/* Price */}
                  <p className="text-base font-black text-orange-500 dark:text-orange-400 mb-4">
                    {formatCurrency(product.price)}
                  </p>

                  {/* Action */}
                  {qty > 0 ? (
                    <div className="flex items-center justify-between mt-auto bg-orange-50 dark:bg-orange-500/10 rounded-xl px-1 py-1 border border-orange-200 dark:border-orange-500/30">
                      <button
                        onClick={() => updateQuantity(product.id, qty - 1, product.stock)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-black text-orange-600 dark:text-orange-400 min-w-[20px] text-center">
                        {qty}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={isMaxed}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      disabled={isOutOfStock}
                      className={cn(
                        "mt-auto w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95",
                        isOutOfStock
                          ? "bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed"
                          : "bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/25"
                      )}
                    >
                      <Plus className="w-4 h-4" />
                      Add to Cart
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
