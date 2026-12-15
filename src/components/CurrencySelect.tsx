import type { CurrencyCode } from '../types/invoice';

interface CurrencySelectProps {
    id?: string;
    label?: string;
    value: CurrencyCode;
    onChange: (currency: CurrencyCode) => void;
    className?: string;
}

const CURRENCIES: CurrencyCode[] = ['USD', 'NGN', 'EUR', 'GBP'];

export function CurrencySelect({
    id,
    label,
    value,
    onChange,
    className = '',
}: CurrencySelectProps) {
    return (
        <div className={className}>
            {label && (
                <label
                    htmlFor={id}
                    className="block text-xs font-medium text-slate-600 mb-1"
                >
                    {label}
                </label>
            )}
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value as CurrencyCode)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
                {CURRENCIES.map((code) => (
                    <option key={code} value={code}>
                        {code}
                    </option>
                ))}
            </select>
        </div>
    );
}
