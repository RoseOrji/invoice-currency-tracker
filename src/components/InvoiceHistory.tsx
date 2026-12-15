import { useState } from 'react';
import type { Invoice, InvoiceStatus } from '../types/invoice';
import { calculateInvoiceTotals, formatMoney } from '../utils/calculation';
import { StatusBadge } from './StatusBadge';

interface InvoiceHistoryProps {
    invoices: Invoice[];
    activeInvoiceId: string;
    onSelectInvoice: (invoice: Invoice) => void;
    onDeleteInvoice: (id: string) => void;
}

type StatusFilter = 'All' | InvoiceStatus;

const FILTERS: StatusFilter[] = ['All', 'Draft', 'Sent', 'Paid', 'Overdue'];

export function InvoiceHistory({
    invoices,
    activeInvoiceId,
    onSelectInvoice,
    onDeleteInvoice,
}: InvoiceHistoryProps) {
    const [filter, setFilter] = useState<StatusFilter>('All');

    const filtered =
        filter === 'All'
            ? invoices
            : invoices.filter((inv) => inv.status === filter);

    return (
        <div className="no-print bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-slate-900">
                    Saved Invoices ({invoices.length})
                </h2>

                <div className="flex flex-wrap gap-1.5">
                    {FILTERS.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${filter === tab
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {filtered.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                    No invoices match "{filter}". Fill out the form and click Save Invoice.
                </p>
            ) : (
                <div className="divide-y divide-slate-100">
                    {filtered.map((inv) => {
                        const totals = calculateInvoiceTotals(
                            inv.items,
                            inv.discountRate,
                            inv.taxRate
                        );
                        const isSelected = inv.id === activeInvoiceId;

                        return (
                            <div
                                key={inv.id}
                                className={`py-3 px-3 rounded-lg flex flex-wrap items-center justify-between gap-3 ${isSelected ? 'bg-indigo-50/60' : 'hover:bg-slate-50'
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => onSelectInvoice(inv)}
                                    className="text-left flex-1 min-w-[180px] cursor-pointer"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-sm text-slate-900">
                                            {inv.invoiceNumber || 'INV-001'}
                                        </span>
                                        <StatusBadge status={inv.status} />
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {inv.clientName || 'Unnamed Client'} · Due {inv.dueDate || '—'}
                                    </p>
                                </button>

                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-slate-900">
                                        {formatMoney(totals.total, inv.baseCurrency)}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => onDeleteInvoice(inv.id)}
                                        className="text-xs text-rose-600 hover:text-rose-800 cursor-pointer"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
