"use client";

interface MethodOptionProps {
    label: string;
    options: string[];
    value: string;
    onChange: (value: string) => void;
}

export default function MethodOption({
    label,
    options,
    value,
    onChange,
}: MethodOptionProps) {
    return (
        <div>
            <label className="text-sm font-bold">{label}</label>

            <div className="mt-2 flex gap-2">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onChange(option)}
                        className={`flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${value === option
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}