import { describe, expect, it } from 'vitest';
import type { LineItem } from '../types/invoice';
import {
    calculateInvoiceTotals,
    convertCurrency,
    formatMoney,
} from './calculation';

describe('calculateInvoiceTotals', () => {
    it('calculates subtotal, discount before tax, tax, and total accurately', () => {
        const items: LineItem[] = [
            { id: '1', description: 'Frontend Build', quantity: 2, unitPrice: 500 },
            { id: '2', description: 'UI Audit', quantity: 1, unitPrice: 200 },
        ];

        const result = calculateInvoiceTotals(items, 10, 5);

        expect(result.subtotal).toBe(1200);
        expect(result.discountAmount).toBe(120);
        expect(result.taxAmount).toBe(54);
        expect(result.total).toBe(1134);
    });

    it('clamps negative discount and tax rates to 0', () => {
        const items: LineItem[] = [
            { id: '1', description: 'Consulting', quantity: 1, unitPrice: 300 },
        ];

        const result = calculateInvoiceTotals(items, -15, -10);

        expect(result.discountAmount).toBe(0);
        expect(result.taxAmount).toBe(0);
        expect(result.total).toBe(300);
    });
});

describe('convertCurrency', () => {
    const rates = {
        USD: 1,
        NGN: 1550,
        EUR: 0.92,
        GBP: 0.79,
    };

    it('returns the original amount when source and target currencies match', () => {
        expect(convertCurrency(250, 'NGN', 'NGN', rates)).toBe(250);
    });

    it('converts across two non-USD currencies via USD', () => {
        // 1550 NGN -> 1 USD -> 0.92 EUR
        const converted = convertCurrency(1550, 'NGN', 'EUR', rates);
        expect(converted).toBeCloseTo(0.92, 5);
    });
});

describe('formatMoney', () => {
    it('formats numbers with currency symbol and two decimals', () => {
        expect(formatMoney(1200, 'USD')).toContain('1,200.00');
        expect(formatMoney(155000, 'NGN')).toContain('155,000.00');
    });
});
