'use client';

import { useState, useEffect } from 'react';
import { useSalesStore } from '@/store/useSalesStore';
import { formatCurrency } from '@/lib/utils';
import { ReceiptText, Trash2 } from 'lucide-react';

const METHOD_COLORS: Record<string, string> = {
  cash:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  mpesa: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  card:  'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400',
};

export function SalesHistory() {
  const { sales, clearSales } = useSalesStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const totalRevenue = sales.reduce((a, s) => a + s.total, 0);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-5 py-4 border-b border-stone-200/80 dark:border-stone-800/80 bg-white/40 dark:bg-stone-950/40 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-orange-500" />
            <h2 className="font-bold text-sm text-stone-800 dark:text-stone-100">Sales History</h2>
          </div>
          {mounted && sales.length > 0 && (
            <button
              onClick={clearSales}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
              title="Clear history"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-stone-100 dark:bg-stone-800/60 rounded-xl px-3 py-2.5">
            <p className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Transactions</p>
            <p className="text-xl font-black text-stone-800 dark:text-stone-100 leading-tight mt-0.5">
              {mounted ? sales.length : '—'}
            </p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-500/10 rounded-xl px-3 py-2.5">
            <p className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">Revenue</p>
            <p className="text-sm font-black text-orange-600 dark:text-orange-400 leading-tight mt-0.5 truncate">
              {mounted ? formatCurrency(totalRevenue) : '—'}
            </p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {!mounted ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-stone-100 dark:bg-stone-800/40 animate-pulse" />
          ))
        ) : sales.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-stone-400 dark:text-stone-600 gap-2">
            <ReceiptText className="w-8 h-8 opacity-30" />
            <p className="text-xs font-semibold">No transactions yet</p>
          </div>
        ) : (
          [...sales].reverse().map((sale) => {
            const d = new Date(sale.createdAt);
            const time = d.toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' });
            const date = d.toLocaleDateString('en-KE', { month: 'short', day: 'numeric' });

            return (
              <div
                key={sale.id}
                className="p-3.5 rounded-xl border border-stone-200/80 dark:border-stone-800/60 bg-white dark:bg-stone-900/60 hover:border-orange-200 dark:hover:border-orange-500/30 hover:shadow-sm transition-all"
              >
                {/* Top row */}
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-semibold text-stone-400 dark:text-stone-500">
                    {date} · {time}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${METHOD_COLORS[sale.paymentMethod] ?? 'bg-stone-100 text-stone-500'}`}>
                    {sale.paymentMethod}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-1 mb-2.5">
                  {sale.items.map(item => (
                    <div key={item.productId} className="flex justify-between text-xs">
                      <span className="text-stone-500 dark:text-stone-400 truncate pr-2">
                        <span className="font-bold text-stone-600 dark:text-stone-300">{item.quantity}×</span> {item.name}
                      </span>
                      <span className="font-semibold text-stone-600 dark:text-stone-300 shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-2 border-t border-stone-100 dark:border-stone-800/60">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Total</span>
                  <span className="text-sm font-black text-orange-500 dark:text-orange-400">
                    {formatCurrency(sale.total)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
