"use client"

import TransactionDetailsDialog from "@/components/history/transaction-details-dialog";
import { useTransferStore } from "@/store/transfer-store";

export default function HistoryPage() {
    const transactions = useTransferStore((state) => state.transactions);

    return (
        <main className="min-h-screen px-4 py-10 text-slate-900">
            <div className="mx-auto lg:w-[40%]">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        Your Past Transfer
                    </h1>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                    {transactions.length === 0 ? (
                        <p className="text-muted-foreground">No transfers yet.</p>
                    ) : (
                        transactions.map((transaction) => (
                            <TransactionDetailsDialog
                                key={transaction.reference}
                                reference={transaction.reference}
                                recipient={transaction.recipient}
                                destination={transaction.destination}
                                paid={`Rp${transaction.paid.toLocaleString("id-ID")}`}
                                status={transaction.status}
                                date={transaction.date}
                                payFrom={transaction.payFrom}
                                destinationBank={transaction.destinationBank}
                            />
                        ))
                    )}
                </div>
            </div>
        </main>
    );
}
