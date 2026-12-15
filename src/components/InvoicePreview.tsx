import type { CurrencyCode, Invoice } from '../types/invoice';
import {
    calculateInvoiceTotals,
    convertCurrency,
    formatMoney,
} from '../utils/calculation';
import { CurrencySelect } from './CurrencySelect';
import { StatusBadge } from './StatusBadge';

interface InvoicePreviewProps {
    invoice: Invoice;
    displayCurrency: CurrencyCode;
    onDisplayCurrencyChange: (currency: CurrencyCode) => void;
    rates: Record<string, number>;
    lastUpdated: string;
    fxNotice: string | null;
}

export function InvoicePreview({
    invoice,
    displayCurrency,
    onDisplayCurrencyChange,
    rates,
    lastUpdated,
    fxNotice,
}: InvoicePreviewProps) {
    const totals = calculateInvoiceTotals(
        invoice.items,
        invoice.discountRate,
        invoice.taxRate
    );

    const convert = (amount: number) =>
        convertCurrency(amount, invoice.baseCurrency, displayCurrency, rates);

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            {/* Controls hidden when printing */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2">
                    <label
                        htmlFor="display-currency"
                        className="text-xs font-semibold text-slate-700"
                    >
                        View Converted In:
                    </label>
                    <CurrencySelect
                        id="display-currency"
                        value={displayCurrency}
                        onChange={onDisplayCurrencyChange}
                        className="w-28"
                    />
                </div>

                <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                >
                    Print / Save PDF
                </button>
            </div>

            {/* Invoice Header */}
            <div className="flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                        Invoice
                    </p>
                    <h2 className="text-2xl font-bold text-slate-900">
                        {invoice.invoiceNumber || 'INV-001'}
                    </h2>
                    <div className="mt-1">
                        <StatusBadge status={invoice.status} />
                    </div>
                </div>

                <div className="text-sm text-slate-600 sm:text-right space-y-1">
                    <p className="font-semibold text-slate-900">
                        {invoice.clientName || 'Client Name'}
                    </p>
                    {invoice.clientEmail && <p>{invoice.clientEmail}</p>}
                    <p>Issued: {invoice.issueDate || '—'}</p>
                    <p>Due: {invoice.dueDate || '—'}</p>
                </div>
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                            <th className="py-2 pr-3">Description</th>
                            <th className="py-2 px-2 text-right">Qty</th>
                            <th className="py-2 px-2 text-right">Rate ({displayCurrency})</th>
                            <th className="py-2 pl-2 text-right">Amount ({displayCurrency})</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {invoice.items.map((item) => {
                            const lineTotal = item.quantity * item.unitPrice;
                            return (
                                <tr key={item.id}>
                                    <td className="py-2.5 pr-3 font-medium text-slate-800">
                                        {item.description || 'Untitled Item'}
                                    </td>
                                    <td className="py-2.5 px-2 text-right text-slate-600">
                                        {item.quantity}
                                    </td>
                                    <td className="py-2.5 px-2 text-right text-slate-600">
                                        {formatMoney(convert(item.unitPrice), displayCurrency)}
                                    </td>
                                    <td className="py-2.5 pl-2 text-right font-medium text-slate-900">
                                        {formatMoney(convert(lineTotal), displayCurrency)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Totals Breakdown */}
            <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>{formatMoney(convert(totals.subtotal), displayCurrency)}</span>
                </div>

                {invoice.discountRate > 0 && (
                    <div className="flex justify-between text-emerald-700">
                        <span>Discount ({invoice.discountRate}%)</span>
                        <span>
                            -{formatMoney(convert(totals.discountAmount), displayCurrency)}
                        </span>
                    </div>
                )}

                {invoice.taxRate > 0 && (
                    <div className="flex justify-between text-slate-600">
                        <span>Tax ({invoice.taxRate}%)</span>
                        <span>{formatMoney(convert(totals.taxAmount), displayCurrency)}</span>
                    </div>
                )}

                <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Due ({displayCurrency})</span>
                    <span>{formatMoney(convert(totals.total), displayCurrency)}</span>
                </div>

                {displayCurrency !== invoice.baseCurrency && (
                    <p className="text-xs text-slate-500 text-right">
                        Base invoice total: {formatMoney(totals.total, invoice.baseCurrency)}
                    </p>
                )}
            </div>

            {invoice.notes && (
                <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Notes: </span>
                    {invoice.notes}
                </div>
            )}

            <p className="no-print text-[11px] text-slate-400">
                FX rates: {fxNotice ? fxNotice : `Updated ${lastUpdated}`}
            </p>
        </div>
    );
}
