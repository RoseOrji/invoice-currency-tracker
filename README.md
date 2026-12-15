# Smart Freelance Invoice & Multi-Currency Tracker

A client-side freelance invoice generator and multi-currency tracker built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Designed to streamline billing across currencies while demonstrating clean TypeScript domain modeling, pure calculation utilities, custom hooks, and modular UI components.

## Features

- **Strict TypeScript Domain Models (`src/types/invoice.ts`):** Strongly typed `Invoice`, `LineItem`, `CurrencyCode`, `InvoiceStatus`, and exchange-rate API response interfaces.
- **Pure Calculation & Conversion Utilities (`src/utils/calculation.ts`):** Handles line-item subtotals, pre-tax discounts, tax calculation, input clamping, two-step cross-currency conversion, and `Intl.NumberFormat` currency formatting.
- **Custom Hooks (`src/hooks/`):**
  - `useExchangeRate`: Fetches live USD-based rates with a 6-hour `localStorage` cache and offline fallback rates.
  - `useLocalStorage`: Generic hook syncing saved invoices to `localStorage` safely.
- **Modular UI & Print Support (`src/components/`):** Live invoice editor, multi-currency preview with print/PDF styling, reusable `CurrencySelect`, `StatusBadge`, and `LineItemsEditor` components, and status-filtered invoice history.

## Project Structure

````text
src/
├── components/
│   ├── CurrencySelect.tsx
│   ├── InvoiceForm.tsx
│   ├── InvoiceHistory.tsx
│   ├── InvoicePreview.tsx
│   ├── LineItemsEditor.tsx
│   └── StatusBadge.tsx
├── hooks/
│   ├── useExchangeRate.ts
│   └── useLocalStorage.ts
├── types/
│   └── invoice.ts
├── utils/
│   ├── calculation.ts
│   └── calculation.test.ts
└── App.tsx````
