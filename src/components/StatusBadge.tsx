import type { InvoiceStatus } from '../types/invoice';

interface StatusBadgeProps {
    status: InvoiceStatus;
}

const STATUS_STYLES: Record<InvoiceStatus, string> = {
    Draft: 'bg-slate-100 text-slate-700',
    Sent: 'bg-indigo-50 text-indigo-700',
    Paid: 'bg-emerald-50 text-emerald-700',
    Overdue: 'bg-rose-50 text-rose-700',
};

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span
            className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${STATUS_STYLES[status]}`}
        >
            {status}
        </span>
    );
}
