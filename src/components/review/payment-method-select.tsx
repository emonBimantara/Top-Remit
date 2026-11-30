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
import { useTransferStore } from "@/store/transfer-store";

const paymentMethods = ["BNI", "BCA", "BRI", "Mandiri"];

export default function PaymentMethodSelect() {
    const [open, setOpen] = useState(false);
    const paymentMethod = useTransferStore((state) => state.paymentMethod);
    const setPaymentMethod = useTransferStore((state) => state.setPaymentMethod);

    return (
        <div className="w-full">
            <label className="mb-3 block text-sm font-bold">
                Pay from
            </label>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        role="combobox"
                        aria-expanded={open}
                        className="flex h-12 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 text-sm hover:bg-slate-50"
                    >
                        <span>{paymentMethod || "Select a bank"}</span>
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
                                {paymentMethods.map((method) => (
                                    <CommandItem
                                        key={method}
                                        value={method}
                                        onSelect={() => {
                                            setPaymentMethod(method);
                                            setOpen(false);
                                        }}
                                    >
                                        <span className="flex-1">{method}</span>
                                        <Check
                                            className={cn(
                                                "h-4 w-4",
                                                paymentMethod === method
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