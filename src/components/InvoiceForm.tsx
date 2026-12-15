import type { Invoice, InvoiceStatus } from '../types/invoice';
import { calculateInvoiceTotals, formatMoney } from '../utils/calculation';
import { CurrencySelect } from './CurrencySelect';
import { LineItemsEditor } from './LineItemsEditor';

interface InvoiceFormProps {
    invoice: Invoice;
    onChange: (updated: Invoice) => void;
    onSave: () => void;
    onNewInvoice: () => void;
}

const STATUSES: InvoiceStatus[] = ['Draft', 'Sent', 'Paid', 'Overdue'];

export function InvoiceForm({
    invoice,
    onChange,
    onSave,
    onNewInvoice,
}: InvoiceFormProps) {
    const totals = calculateInvoiceTotals(
        invoice.items,
        invoice.discountRate,
        invoice.taxRate
    );

    const updateField = <K extends keyof Invoice>(field: K, value: Invoice[K]) => {
        onChange({ ...invoice, [field]: value });
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-semibold text-slate-900">Invoice Details</h2>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={onNewInvoice}
                        className="px-3 py-1.5 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                        New Blank
                    </button>
                    <button
                        type="button"
                        onClick={onSave}
                        className="px-4 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
                    >
                        Save Invoice
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Invoice #
                    </label>
                    <input
                        type="text"
                        value={invoice.invoiceNumber}
                        onChange={(e) => updateField('invoiceNumber', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>

                <CurrencySelect
                    label="Base Currency"
                    value={invoice.baseCurrency}
                    onChange={(code) => updateField('baseCurrency', code)}
                />

                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Status
                    </label>
                    <select
                        value={invoice.status}
                        onChange={(e) =>
                            updateField('status', e.target.value as InvoiceStatus)
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                    >
                        {STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Client Name
                    </label>
                    <input
                        type="text"
                        placeholder="Acme Studio"
                        value={invoice.clientName}
                        onChange={(e) => updateField('clientName', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Client Email
                    </label>
                    <input
                        type="email"
                        placeholder="billing@acmestudio.com"
                        value={invoice.clientEmail}
                        onChange={(e) => updateField('clientEmail', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Issue Date
                    </label>
                    <input
                        type="date"
                        value={invoice.issueDate}
                        onChange={(e) => updateField('issueDate', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Due Date
                    </label>
                    <input
                        type="date"
                        value={invoice.dueDate}
                        onChange={(e) => updateField('dueDate', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
            </div>

            <LineItemsEditor
                items={invoice.items}
                onChange={(items) => updateField('items', items)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Discount (%)
                    </label>
                    <input
                        type="number"
                        min={0}
                        max={100}
                        step="0.1"
                        value={invoice.discountRate}
                        onChange={(e) =>
                            updateField('discountRate', Math.max(0, Number(e.target.value)))
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Tax / VAT (%)
                    </label>
                    <input
                        type="number"
                        min={0}
                        max={100}
                        step="0.1"
                        value={invoice.taxRate}
                        onChange={(e) =>
                            updateField('taxRate', Math.max(0, Number(e.target.value)))
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                    Payment Notes (Optional)
                </label>
                <textarea
                    rows={2}
                    placeholder="Bank transfer details, payment terms, or thank-you note..."
                    value={invoice.notes ?? ''}
                    onChange={(e) => updateField('notes', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-sm">
                <span className="text-slate-600">Current Total ({invoice.baseCurrency}):</span>
                <span className="text-base font-bold text-slate-900">
                    {formatMoney(totals.total, invoice.baseCurrency)}
                </span>
            </div>
        </div>
    );
}
