export type CurrencyCode = 'USD' | 'NGN' | 'EUR' | 'GBP';

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';

export interface LineItem {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    clientName: string;
    clientEmail: string;
    issueDate: string;
    dueDate: string;
    baseCurrency: CurrencyCode;
    status: InvoiceStatus;
    taxRate: number;
    discountRate: number;
    items: LineItem[];
    notes?: string;
}

export interface ExchangeRatesResponse {
    result: string;
    base_code: CurrencyCode;
    rates: Record<string, number>;
    time_last_update_utc: string;
}
