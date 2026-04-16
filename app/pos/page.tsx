import { ProductList } from '@/components/ProductList';
import { Cart } from '@/components/Cart';
import { Checkout } from '@/components/Checkout';
import { SalesHistory } from '@/components/SalesHistory';
import { Zap } from 'lucide-react';

export default function POSPage() {
  return (
    <div className="bg-app min-h-screen text-stone-900 dark:text-stone-100 flex flex-col font-sans">
      {/* Header */}
      <header className="shrink-0 h-14 px-6 flex items-center justify-between border-b border-stone-200/80 dark:border-stone-800/80 bg-white/60 dark:bg-stone-950/60 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-md shadow-orange-500/30">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-black text-lg tracking-tight text-stone-900 dark:text-white">
            Lumina <span className="text-orange-500">POS</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </div>
      </header>

      {/* Main 3-column layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] xl:grid-cols-[300px_1fr_360px] gap-0 overflow-hidden h-[calc(100vh-56px)]">

        {/* Col 1 — Sales History */}
        <aside className="hidden lg:flex flex-col border-r border-stone-200/80 dark:border-stone-800/80 overflow-hidden">
          <SalesHistory />
        </aside>

        {/* Col 2 — Product Catalog */}
        <main className="flex flex-col overflow-hidden border-r border-stone-200/80 dark:border-stone-800/80">
          <ProductList />
        </main>

        {/* Col 3 — Cart + Checkout */}
        <aside className="flex flex-col overflow-hidden bg-white/50 dark:bg-stone-950/50">
          <div className="flex-1 overflow-hidden flex flex-col">
            <Cart />
          </div>
          <div className="shrink-0">
            <Checkout />
          </div>
        </aside>

      </div>
    </div>
  );
}
