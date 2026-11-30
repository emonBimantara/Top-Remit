"use client";

import { useState } from "react";

interface MethodOptionProps {
    label: string;
    options: string[];
    defaultValue: string;
}

export default function MethodOption({
    label,
    options,
    defaultValue,
}: MethodOptionProps) {
    const [selected, setSelected] = useState(defaultValue);

    return (
        <div>
            <label className="text-sm font-bold">{label}</label>

            <div className="mt-2 flex gap-2">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => setSelected(option)}
                        className={`flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${selected === option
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