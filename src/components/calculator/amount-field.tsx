"use client";

interface AmountFieldProps {
    label: string;
    currency: string;
    value: string;
    onChange: (value: string) => void;
}

export default function AmountField({
    label,
    currency,
    value,
    onChange,
}: AmountFieldProps) {
    function handleChange(input: string) {
        const normalized = input
            .replace(/\./g, "")
            .replace(",", ".");

        onChange(normalized);
    }

    const displayValue =
        value === "" || !Number.isFinite(Number(value))
            ? value
            : Number(value).toLocaleString("id-ID", {
                maximumFractionDigits: 2,
            });

    return (
        <label className="block rounded-2xl border border-slate-300 p-4">
            <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                {label}
            </span>

            <div className="mt-1 flex items-center gap-2">
                <input
                    inputMode="decimal"
                    placeholder="0"
                    value={displayValue}
                    onChange={(e) => handleChange(e.target.value)}
                    className="min-w-0 flex-1 text-xl font-black outline-none"
                />

                <span className="text-sm font-bold">
                    {currency}
                </span>
            </div>
        </label>
    );
}
