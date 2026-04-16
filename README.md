# POS System (Standalone)

A modern, fast, and standalone Point of Sale (POS) system built as an evaluation task. This system requires no backend and relies on robust state management and browser-based persistence.

## Technologies Used
- Next.js (App Router) v15
- TypeScript
- Tailwind CSS v4
- Zustand for Global State Management
- Lucide React for modern SVG icons

## Setup Steps

1. **Clone the repository** (or download the source code).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Access the application**: Open [http://localhost:3000](http://localhost:3000) in your browser. You will be automatically redirected to `/pos`.

## Key Technical Decisions

- **State Management Separation**: State is cleanly separated between `useCartStore` (for active transaction data) and `useSalesStore` (for historical transaction logs). This isolates responsibilities and enhances performance since rapid Cart updates do not trigger cross-renders with the Sales History.
- **Local Persistence via Zustand**: Rather than manually writing to `localStorage` via effects, Zustand's built-in `persist` middleware is used on the `useSalesStore`. This provides reliable hydration, type safety, and automatically syncing the local cache with the state.
- **Tailwind v4 Setup**: Uses the native Next.js 15+ PostCSS methodology with `@tailwindcss/postcss` for lightning-fast HMR and minimal configuration boilerplate.
- **Strict Typing**: Full strict-mode TypeScript is utilized to define standard models matching the assignment expectations (`Product`, `CartItem`, `Sale`, `PaymentMethod`).
- **Clean UI Architecture**: The application employs a unified, 3-column desktop layout that efficiently utilizes screen real-estate—an essential feature for actual POS usability that prevents the operator from constantly needing to scroll or switch context.
