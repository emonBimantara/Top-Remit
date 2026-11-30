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

const purposes = [
    { name: "Family Support" },
    { name: "Education" },
    { name: "Medical Expenses" },
    { name: "Living Expenses" },
    { name: "Business Payment" },
    { name: "Travel Expenses" },
    { name: "Personal Transfer" },
    { name: "Other" },
];

interface TransferPurposeSelectProps {
    value: string;
    onChange: (purpose: string) => void;
}


export default function TransferPurposeSelect({
    value,
    onChange,
}: TransferPurposeSelectProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full">
            <label className="mb-3 block text-sm font-bold">
                Transfer Purpose
            </label>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        role="combobox"
                        aria-expanded={open}
                        className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
                    >
                        <span>{value || "Select transfer purpose"}</span>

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
                        <CommandInput placeholder="Search transfer purpose..." />

                        <CommandList>
                            <CommandEmpty>
                                No transfer purpose found
                            </CommandEmpty>

                            <CommandGroup>
                                {purposes.map((item) => (
                                    <CommandItem
                                        key={item.name}
                                        value={item.name}
                                        onSelect={() => {
                                            onChange(item.name);
                                            setOpen(false);
                                        }}
                                    >
                                        <span className="flex-1">
                                            {item.name}
                                        </span>

                                        <Check
                                            className={cn(
                                                "h-4 w-4",
                                                value === item.name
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
