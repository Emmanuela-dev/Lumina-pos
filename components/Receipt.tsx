'use client';

import { Sale } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { X, CheckCircle } from 'lucide-react';

interface ReceiptProps {
  sale: Sale;
  onClose: () => void;
}

export function Receipt({ sale, onClose }: ReceiptProps) {
  const date = new Date(sale.createdAt).toLocaleString('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subtotal = sale.items.reduce((a, i) => a + i.price * i.quantity, 0);
  const vat = sale.total - subtotal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm">
      <div className="relative w-full max-w-[340px] bg-white dark:bg-stone-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-stone-200/50 dark:border-stone-800/50">

        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-orange-500 to-amber-400 shrink-0" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 dark:bg-stone-800 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Success badge */}
        <div className="flex flex-col items-center pt-7 pb-5 px-8 shrink-0">
          <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center mb-3">
            <CheckCircle className="w-7 h-7 text-emerald-500" />
          </div>
          <p className="font-black text-xl text-stone-900 dark:text-white">Payment Received</p>
          <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">{date}</p>
        </div>

        {/* Receipt body */}
        <div className="overflow-y-auto px-8 pb-6 flex-1">
          {/* Store name */}
          <div className="text-center mb-5">
            <p className="font-black text-lg tracking-tight text-stone-900 dark:text-white">LUMINA POS</p>
            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Official Receipt</p>
          </div>

          {/* Dashed divider */}
          <div className="border-t-2 border-dashed border-stone-200 dark:border-stone-800 mb-4" />

          {/* Items */}
          <div className="space-y-3 mb-4">
            {sale.items.map(item => (
              <div key={item.productId} className="flex justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800 dark:text-stone-100 truncate">{item.name}</p>
                  <p className="text-xs text-stone-400 dark:text-stone-500">{item.quantity} × {formatCurrency(item.price)}</p>
                </div>
                <span className="text-sm font-bold text-stone-700 dark:text-stone-200 shrink-0">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Dashed divider */}
          <div className="border-t-2 border-dashed border-stone-200 dark:border-stone-800 mb-4" />

          {/* Totals */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>Subtotal</span>
              <span className="font-semibold">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>VAT (16%)</span>
              <span className="font-semibold">{formatCurrency(vat)}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-stone-200 dark:border-stone-800">
              <span className="font-bold text-stone-800 dark:text-stone-100">Total Paid</span>
              <span className="text-2xl font-black text-orange-500 dark:text-orange-400 leading-none">
                {formatCurrency(sale.total)}
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="bg-stone-50 dark:bg-stone-800/50 rounded-xl p-3 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-stone-400 dark:text-stone-500">Payment</span>
              <span className="font-bold text-stone-700 dark:text-stone-200 uppercase">{sale.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-stone-400 dark:text-stone-500">Ref #</span>
              <span className="font-mono font-bold text-stone-700 dark:text-stone-200 uppercase">{sale.id}</span>
            </div>
          </div>

          <p className="text-center text-xs text-stone-400 dark:text-stone-500 mt-5 font-medium">
            Thank you for your purchase! 🎉
          </p>
        </div>

        {/* Footer CTA */}
        <div className="shrink-0 p-4 border-t border-stone-100 dark:border-stone-800">
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-stone-900 dark:bg-orange-500 hover:bg-stone-800 dark:hover:bg-orange-400 text-white font-black text-sm transition-all active:scale-[0.98] shadow-lg"
          >
            New Sale
          </button>
        </div>
      </div>
    </div>
  );
}
