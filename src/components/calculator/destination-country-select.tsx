"use client";

import { useState } from "react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

const countries: Country[] = [
    { name: "Singapore", iso2: "SG", currency: "SGD", flag: "🇸🇬" },
    { name: "Malaysia", iso2: "MY", currency: "MYR", flag: "🇲🇾" },
    { name: "United States", iso2: "US", currency: "USD", flag: "🇺🇸" },
    { name: "Japan", iso2: "JP", currency: "JPY", flag: "🇯🇵" },
    { name: "Australia", iso2: "AU", currency: "AUD", flag: "🇦🇺" },
    { name: "United Kingdom", iso2: "GB", currency: "GBP", flag: "🇬🇧" },
];

interface DestinationCountrySelectProps {
    value: Country | null;
    onChange: (country: Country) => void
}

export interface Country {
    name: string;
    iso2: string;
    currency: string;
    flag: string;
}

export default function DestinationCountrySelect({
    value,
    onChange
}: DestinationCountrySelectProps) {
    const [open, setOpen] = useState(false)

    return (
        <div className="w-full">
            <label className="mb-3 block text-sm font-bold">
                DESTINATION COUNTRY
            </label>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        role="combobox"
                        aria-expanded={open}
                        className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-sm hover:bg-slate-50"
                    >
                        <span className="flex items-center gap-2">
                            {value ? (
                                <>
                                    <span>{value.flag}</span>
                                    <span>{value.name}</span>
                                    <span className="text-slate-400">({value.currency})</span>
                                </>
                            ) : (
                                <span className="text-slate-400">Select a country</span>
                            )}

                        </span>

                        <ChevronsUpDown className="h-4 w-4 text-slate-400" />
                    </button>
                </PopoverTrigger>

                <PopoverContent
                    align="start"
                    side="bottom"
                    sideOffset={4}
                    avoidCollisions={false}
                    className="w-[var(--radix-popover-trigger-width)] border border-slate-200 bg-white p-0 shadow-lg"
                >
                    <Command>
                        <CommandInput placeholder="Search country..." />

                        <CommandList>
                            <CommandEmpty>No country found</CommandEmpty>
                            <CommandGroup>
                                {countries.map((country) => (
                                    <CommandItem
                                        key={country.iso2}
                                        value={`${country.name} ${country.currency}`}
                                        onSelect={() => {
                                            onChange(country);
                                            setOpen(false);
                                        }}
                                    >
                                        <span className="mr-2">{country.flag}</span>
                                        <span className="flex-1">{country.name}</span>
                                        <span className="mr-2 text-xs text-slate-400">
                                            {country.currency}
                                        </span>

                                        <Check
                                            className={cn(
                                                "h-4 w-4",
                                                value?.iso2 === country.iso2
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            )}
                                        />
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}