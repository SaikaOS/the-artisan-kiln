# 🏺 The Artisan Kiln — Ceramic Tile Order Form

An interactive, pixel-perfect ceramic tile ordering application built with Next.js, TypeScript, Tailwind CSS, and Redux Toolkit.

## 🖥 Live Demo

> Deploy to Vercel: `vercel --prod` from the project root.

## ✨ Features

- **Responsive Design**: Full desktop (3-column) and mobile (single-column) layouts matching provided mockups
- **Shopping Cart**: Live quantity editing, item removal, and dynamic totals
- **Design Tool** (Desktop only): Interactive 6×6 tile grid for visualizing patterns — click palette tiles to select, click grid cells to place
- **Order Checkout**: Customer info form with real-time validation (email, card number, CVV, expiry)
- **Payment Methods**: Credit/Debit Card, PayPal, Apple Pay, Bank Transfer with animated panel switching
- **Business Logic**: Free shipping on orders > $500, otherwise $25
- **Animations**: Framer Motion for cart item add/remove, tile placement, payment panel transitions
- **Unit Tests**: 17 Jest tests covering cart calculations and checkout validation

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + CSS custom properties |
| State | Redux Toolkit |
| Animations | Framer Motion |
| Testing | Jest + ts-jest |
| Fonts | Black Han Sans · Libre Baskerville · Space Mono |

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

## 🧪 Running Tests

```bash
npm test
```

Output:
```
PASS __tests__/cart.test.ts
  Cart Reducer (8 tests)
  Cart Calculations (5 tests)
  Checkout Validation (4 tests)

Tests: 17 passed, 17 total
```

## 📁 Project Structure

```
artisan-kiln/
├── app/
│   ├── components/
│   │   ├── cart/         CartTable.tsx
│   │   ├── checkout/     CheckoutForm.tsx
│   │   ├── design-tool/  DesignTool.tsx
│   │   ├── layout/       Header.tsx, Footer.tsx
│   │   └── ui/           TilePatternSvg.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── store/
│   ├── cartSlice.ts      Cart state + selectors
│   ├── checkoutSlice.ts  Form state + validation
│   ├── designGridSlice.ts Grid state
│   ├── hooks.ts          Typed dispatch/selector hooks
│   └── index.ts          Store configuration
├── types/
│   └── index.ts          TypeScript interfaces
└── __tests__/
    └── cart.test.ts      Unit tests
```

## 💼 Business Logic

| Rule | Value |
|------|-------|
| Subtotal | Σ (quantity × unit price) for all cart items |
| Shipping | Free if Subtotal > $500, otherwise $25.00 |
| Grand Total | Subtotal + Shipping |

## 🎨 Design Tokens

Defined in `app/globals.css` under `@theme inline`:

| Token | Color |
|-------|-------|
| `kiln-cream` | `#f5edd8` — page background |
| `kiln-dark` | `#2a2318` — borders, text |
| `kiln-teal` | `#2a7a6a` — primary accent |
| `kiln-red` | `#c4622d` — destructive / terracotta |
| `kiln-blue` | `#2a4fa8` — CTA button |
| `kiln-gold` | `#d4a017` — star / highlight |

## 📦 Build for Production

```bash
npm run build
npm start
```
