'use client';

import { useState, useMemo } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useSalesStore } from '@/store/useSalesStore';
import { formatCurrency, cn } from '@/lib/utils';
import { PaymentMethod, Sale } from '@/types';
import { Receipt } from './Receipt';

const VAT_RATE = 0.16;

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; emoji: string }[] = [
  { value: 'cash', label: 'Cash', emoji: '💵' },
  { value: 'mpesa', label: 'M-Pesa', emoji: '📲' },
  { value: 'card', label: 'Card', emoji: '💳' },
];

export function Checkout() {
  const { cart, clearCart } = useCartStore();
  const addSale = useSalesStore((s) => s.addSale);
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [latestSale, setLatestSale] = useState<Sale | null>(null);

  const { subtotal, vat, total } = useMemo(() => {
    const sub = cart.reduce((a, i) => a + i.price * i.quantity, 0);
    const tax = sub * VAT_RATE;
    return { subtotal: sub, vat: tax, total: sub + tax };
  }, [cart]);

  const handleCompleteSale = () => {
    if (!cart.length) return;
    const sale: Sale = {
      id: Math.random().toString(36).substring(2, 11),
      items: [...cart],
      total,
      paymentMethod: method,
      createdAt: new Date().toISOString(),
    };
    addSale(sale);
    setLatestSale(sale);
    clearCart();
  };

  return (
    <>
      <div className="border-t border-stone-200/80 dark:border-stone-800/80 bg-white/70 dark:bg-stone-950/70 backdrop-blur-sm px-5 py-4 space-y-4">

        {/* Totals */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
            <span>Subtotal</span>
            <span className="font-semibold text-stone-700 dark:text-stone-300">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
            <span>VAT (16%)</span>
            <span className="font-semibold text-stone-700 dark:text-stone-300">{formatCurrency(vat)}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-stone-200/60 dark:border-stone-800/60">
            <span className="text-sm font-bold text-stone-700 dark:text-stone-200">Total</span>
            <span className="text-2xl font-black text-orange-500 dark:text-orange-400 leading-none">
              {formatCurrency(total)}
            </span>
          </div>
        </div>

        {/* Payment method */}
        <div>
          <p className="text-xs font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-2">
            Payment Method
          </p>
          <div className="flex gap-2">
            {PAYMENT_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setMethod(opt.value)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200",
                  method === opt.value
                    ? "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/25"
                    : "bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700/60 text-stone-500 dark:text-stone-400 hover:border-orange-300 dark:hover:border-orange-500/40"
                )}
              >
                <span className="text-base leading-none">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleCompleteSale}
          disabled={!cart.length}
          className={cn(
            "w-full py-4 rounded-2xl font-black text-base transition-all duration-200 active:scale-[0.98]",
            cart.length
              ? "bg-stone-900 dark:bg-orange-500 hover:bg-stone-800 dark:hover:bg-orange-400 text-white shadow-xl shadow-stone-900/20 dark:shadow-orange-500/25"
              : "bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed"
          )}
        >
          {cart.length ? `Charge ${formatCurrency(total)}` : 'No items in cart'}
        </button>
      </div>

      {latestSale && <Receipt sale={latestSale} onClose={() => setLatestSale(null)} />}
    </>
  );
}
