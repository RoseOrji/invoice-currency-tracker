import type { CurrencyCode, LineItem } from '../types/invoice';

export interface InvoiceTotals {
    subtotal: number;
    discountAmount: number;
    taxAmount: number;
    total: number;
}

export function calculateInvoiceTotals(
    items: LineItem[],
    discountRate: number,
    taxRate: number
): InvoiceTotals {
    const subtotal = items.reduce(
        (sum, item) => sum + item.quantity * item.unitPrice,
        0
    );

    const discountAmount = subtotal * (Math.max(0, discountRate) / 100);
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableAmount * (Math.max(0, taxRate) / 100);
    const total = taxableAmount + taxAmount;

    return {
        subtotal,
        discountAmount,
        taxAmount,
        total,
    };
}

export function convertCurrency(
    amount: number,
    fromCurrency: CurrencyCode,
    toCurrency: CurrencyCode,
    ratesFromUSD: Record<string, number>
): number {
    if (fromCurrency === toCurrency) return amount;

    const fromRate = ratesFromUSD[fromCurrency];
    const toRate = ratesFromUSD[toCurrency];

    if (!fromRate || !toRate) return amount;

    const amountInUSD = amount / fromRate;
    return amountInUSD * toRate;
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}
