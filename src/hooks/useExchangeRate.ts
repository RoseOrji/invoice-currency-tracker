import { useEffect, useState } from 'react';
import type { ExchangeRatesResponse } from '../types/invoice';

const CACHE_KEY = 'invoice_tracker_fx_cache';
const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

const FALLBACK_RATES: Record<string, number> = {
    USD: 1,
    NGN: 1550,
    EUR: 0.92,
    GBP: 0.79,
};

export function useExchangeRate() {
    const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
    const [lastUpdated, setLastUpdated] = useState<string>('Fallback rates');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadRates() {
            try {
                const cachedRaw = localStorage.getItem(CACHE_KEY);
                if (cachedRaw) {
                    const cached = JSON.parse(cachedRaw) as {
                        timestamp: number;
                        data: ExchangeRatesResponse;
                    };
                    if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
                        if (isMounted) {
                            setRates(cached.data.rates);
                            setLastUpdated(cached.data.time_last_update_utc);
                            setLoading(false);
                        }
                        return;
                    }
                }

                const response = await fetch('https://open.er-api.com/v6/latest/USD');
                if (!response.ok) throw new Error('Failed to fetch exchange rates');

                const data: ExchangeRatesResponse = await response.json();
                if (data.result !== 'success') throw new Error('Invalid API response');

                localStorage.setItem(
                    CACHE_KEY,
                    JSON.stringify({ timestamp: Date.now(), data })
                );

                if (isMounted) {
                    setRates(data.rates);
                    setLastUpdated(data.time_last_update_utc);
                    setError(null);
                }
            } catch (err) {
                console.warn('Exchange rate fetch failed:', err)
                if (isMounted) {
                    setError('Using offline fallback exchange rates');
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        loadRates();
        return () => {
            isMounted = false;
        };
    }, []);

    return { rates, lastUpdated, loading, error };
}
