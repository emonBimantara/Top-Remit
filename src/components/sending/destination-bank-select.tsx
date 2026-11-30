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

const banks = [
    { name: "DBS Bank" },
    { name: "OCBC Bank" },
    { name: "UOB Bank" },
    { name: "Standard Chartered" },
    { name: "HSBC Singapore" },
    { name: "Citibank Singapore" },
];

interface DestinationBankSelectProps {
    value: string;
    onChange: (bank: string) => void;
}


export default function DestinationBankSelect({
    value,
    onChange,
}: DestinationBankSelectProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full">
            <label className="mb-3 block text-sm font-bold">
                Destination Bank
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
                            <span>{value || "Select a bank"}</span>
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
                        <CommandInput placeholder="Search bank..." />

                        <CommandList>
                            <CommandEmpty>No bank found</CommandEmpty>

                            <CommandGroup>
                                {banks.map((bank) => (
                                    <CommandItem
                                        key={bank.name}
                                        value={bank.name}
                                        onSelect={() => {
                                            onChange(bank.name);
                                            setOpen(false);
                                        }}
                                    >
                                        <span className="flex-1">{bank.name}</span>

                                        <Check
                                            className={cn(
                                                "h-4 w-4",
                                                value === bank.name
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
