"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";

import TransactionCard from "./transaction-card";
import { X } from "lucide-react";

interface TransactionDetailsDialogProps {
    reference: string;
    recipient: string;
    destination: string;
    payFrom: string;
    paid: string;
    status: "Processing" | "Completed" | "Failed";
    date: string;
    destinationBank: string;
}

export default function TransactionDetailsDialog({
    reference,
    recipient,
    destination,
    destinationBank,
    payFrom,
    paid,
    status,
    date,
}: TransactionDetailsDialogProps) {
    const details = [
        { label: "Reference", value: reference },
        { label: "Recipient", value: recipient },
        { label: "Destination", value: destination },
        { label: "Paid", value: paid },
        { label: "Status", value: status },
        { label: "Pay from", value: payFrom },
        { label: "Destination bank", value: destinationBank },
    ];

    return (
        <Dialog>
            <DialogTrigger asChild>
                <button type="button" className="w-full text-left">
                    <TransactionCard
                        recipient={recipient}
                        date={date}
                        amount={paid}
                        status={status}
                    />
                </button>
            </DialogTrigger>

            <DialogContent className="w-[500px] rounded-[22px] border-0 bg-white p-7 shadow-xl [&>button:last-child]:hidden">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-extrabold">
                        Transfer details
                    </DialogTitle>
                </DialogHeader>

                <DialogClose asChild>
                    <button
                        type="button"
                        className="absolute right-5 top-5 rounded-md p-1 hover:bg-slate-100"
                        aria-label="Close dialog"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </DialogClose>

                <div className="mt-3 space-y-5">
                    {details.map((item) => (
                        <div
                            key={item.label}
                            className="flex items-start justify-between gap-5"
                        >
                            <span className="text-base text-muted-foreground">
                                {item.label}
                            </span>

                            <span className="text-right text-base font-bold">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
}
