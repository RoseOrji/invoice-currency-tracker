import { useState } from 'react';
import type { CurrencyCode, Invoice } from './types/invoice';
import { useExchangeRate } from './hooks/useExchangeRate';
import { useLocalStorage } from './hooks/useLocalStorage';
import { InvoiceForm } from './components/InvoiceForm';
import { InvoicePreview } from './components/InvoicePreview';
import { InvoiceHistory } from './components/InvoiceHistory';

function createBlankInvoice(index = 1): Invoice {
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  return {
    id: crypto.randomUUID(),
    invoiceNumber: `INV-${String(index).padStart(3, '0')}`,
    clientName: '',
    clientEmail: '',
    issueDate: today,
    dueDate: due,
    baseCurrency: 'USD',
    status: 'Draft',
    taxRate: 0,
    discountRate: 0,
    items: [
      {
        id: crypto.randomUUID(),
        description: '',
        quantity: 1,
        unitPrice: 0,
      },
    ],
    notes: '',
  };
}

export function App() {
  const [savedInvoices, setSavedInvoices] = useLocalStorage<Invoice[]>(
    'smart_invoices_v1',
    []
  );
  const [currentInvoice, setCurrentInvoice] = useState<Invoice>(() =>
    createBlankInvoice(1)
  );
  const [displayCurrency, setDisplayCurrency] =
    useState<CurrencyCode>('USD');
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const { rates, lastUpdated, error: fxError } = useExchangeRate();

  const handleSaveInvoice = () => {
    setSavedInvoices((prev) => {
      const exists = prev.some((item) => item.id === currentInvoice.id);
      if (exists) {
        return prev.map((item) =>
          item.id === currentInvoice.id ? currentInvoice : item
        );
      }
      return [currentInvoice, ...prev];
    });
    setDisplayCurrency(currentInvoice.baseCurrency);
    setSavedBanner(`Saved ${currentInvoice.invoiceNumber}`);
    setTimeout(() => setSavedBanner(null), 2500);
  };

  const handleNewInvoice = () => {
    setCurrentInvoice(createBlankInvoice(savedInvoices.length + 1));
  };

  const handleDeleteInvoice = (id: string) => {
    setSavedInvoices((prev) => prev.filter((item) => item.id !== id));
    if (currentInvoice.id === id) {
      handleNewInvoice();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Smart Freelance Invoice & Multi-Currency Tracker
            </h1>
            <p className="text-sm text-slate-600">
              Create invoices, convert across currencies, and track payment statuses.
            </p>
          </div>
          {savedBanner && (
            <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold">
              {savedBanner}
            </span>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="no-print">
            <InvoiceForm
              invoice={currentInvoice}
              onChange={setCurrentInvoice}
              onSave={handleSaveInvoice}
              onNewInvoice={handleNewInvoice}
            />
          </div>

          <InvoicePreview
            invoice={currentInvoice}
            displayCurrency={displayCurrency}
            onDisplayCurrencyChange={setDisplayCurrency}
            rates={rates}
            lastUpdated={lastUpdated}
            fxNotice={fxError}
          />
        </div>

        <InvoiceHistory
          invoices={savedInvoices}
          activeInvoiceId={currentInvoice.id}
          onSelectInvoice={(inv) => {
            setCurrentInvoice(inv);
            setDisplayCurrency(inv.baseCurrency);
          }}
          onDeleteInvoice={handleDeleteInvoice}
        />
      </div>
    </div>
  );
}

export default App;
