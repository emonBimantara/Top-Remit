"use client";

import ExperienceRating from "@/components/success/experience-rating";
import { CheckCircle2 } from "lucide-react";
import { useTransferStore } from "@/store/transfer-store";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
    const router = useRouter();

    const recipient = useTransferStore((state) => state.recipient);
    const sendAmount = useTransferStore((state) => state.sendAmount);
    const receiveAmount = useTransferStore((state) => state.receiveAmount);
    const fee = useTransferStore((state) => state.fee);
    const promoCode = useTransferStore((state) => state.promoCode);
    const destination = useTransferStore((state) => state.destination);
    const transactions = useTransferStore((state) => state.transactions);
    const discount = promoCode === "HEMAT10" ? 10000 : promoCode === "FIRSTFREE" ? fee : 0;
    const totalPaid = Math.max(0, Number(sendAmount) + fee - discount);
    const latestTransaction = transactions[transactions.length - 1];

    useEffect(() => {
        if (!latestTransaction) {
            router.replace("/calculator");
        }
    }, [latestTransaction, router]);

    return (
        <main className="min-h-screen bg-[#f7f7f0] px-4 py-10 text-slate-900">
            <section className="mx-auto flex max-w-2xl flex-col items-center px-6 pb-16 pt-14 text-center">
                <CheckCircle2
                    className="mb-6 h-16 w-16 text-emerald-600"
                    strokeWidth={2}
                />

                <p className="mb-2 text-sm font-bold tracking-widest text-emerald-700">
                    TRANSFER SUBMITTED
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                    Money&apos;s on the way
                </h2>

                <p className="mt-3 text-base text-slate-600">
                    Your transfer to {recipient?.fullName ?? "your recipient"}
                    is processing.
                </p>

                <div className="mt-9 w-full max-w-xl rounded-[26px] border border-slate-200 bg-white p-7 text-left shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-slate-700">Reference</span>
                        <span className="font-bold text-slate-900">
                            {latestTransaction?.reference ?? "—"}
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-slate-700">You paid</span>
                        <span className="font-bold text-slate-900">
                            Rp{totalPaid.toLocaleString("id-ID")}
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-slate-700">Recipient gets</span>
                        <span className="font-bold text-slate-900">
                            {Number(receiveAmount).toLocaleString("id-ID")} {destination?.currency ?? ""}
                        </span>
                    </div>
                </div>

                <ExperienceRating />
            </section>
        </main>
    );
}
