"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PaymentMethodSelect from "@/components/review/payment-method-select";
import ContinueConfirmDialog from "@/components/review/continue-confirm-dialog";
import { useTransferStore } from "@/store/transfer-store";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ReviewPage() {
    const router = useRouter();

    const [validationMessage, setValidationMessage] = useState("");
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [promoInput, setPromoInput] = useState("");
    const [promoMessage, setPromoMessage] = useState("");

    const setPromoCode = useTransferStore((state) => state.setPromoCode);

    function handleContinue() {
        if (
            !destination ||
            Number(sendAmount) <= 0 ||
            !recipient?.bank.trim() ||
            !recipient.accountNumber.trim() ||
            !recipient.fullName.trim() ||
            !recipient.purpose
        ) {
            setValidationMessage(
                "Please complete the transfer and recipient details before continuing."
            );
            return;
        }

        setValidationMessage("");
        setIsConfirmOpen(true);
    }

    function handleApplyPromo() {
        const code = promoInput.trim().toUpperCase();

        if (code !== "HEMAT10" && code !== "FIRSTFREE") {
            setPromoMessage("Invalid promo code.");
            return;
        }

        setPromoCode(code);
        setPromoMessage(`Promo code ${code} applied.`);
    }

    const recipient = useTransferStore((state) => state.recipient);
    const recipientDetails = [
        { label: "Name", value: recipient?.fullName ?? "—" },
        { label: "Bank", value: recipient?.bank ?? "—" },
        { label: "Account", value: recipient?.accountNumber ?? "—" },
        { label: "Note", value: recipient?.note || "—" },
    ];

    const service = useTransferStore((state) => state.service);
    const speed = useTransferStore((state) => state.speed);
    const destination = useTransferStore((state) => state.destination);
    const sendAmount = useTransferStore((state) => state.sendAmount);
    const receiveAmount = useTransferStore((state) => state.receiveAmount);
    const fee = useTransferStore((state) => state.fee);
    const promoCode = useTransferStore((state) => state.promoCode);

    useEffect(() => {
        if (!destination || !recipient || Number(sendAmount) <= 0) {
            router.replace("/calculator");
        }
    }, [destination, recipient, sendAmount, router]);


    const formattedSendAmount = Number(sendAmount).toLocaleString("id-ID");
    const destinationCurrency = destination?.currency ?? "—";
    const formattedFee = fee.toLocaleString("id-ID");
    const discount =
        promoCode === "HEMAT10"
            ? 10000
            : promoCode === "FIRSTFREE"
                ? fee
                : 0;

    const totalToPay = Math.max(0, Number(sendAmount) + fee - discount);
    const formattedTotalToPay = totalToPay.toLocaleString("id-ID");

    const transferDetails = [
        { label: "Service", value: service },
        { label: "Speed", value: speed },
        { label: "You send", value: `Rp${formattedSendAmount}` },
        { label: "Recipient receives", value: `${receiveAmount} ${destinationCurrency}` },
        { label: "Transfer fee", value: `Rp${formattedFee}` },
        { label: "Total to pay", value: `Rp${formattedTotalToPay}` },
        ...(discount > 0
            ? [{ label: "Discount", value: `−Rp${discount.toLocaleString("id-ID")}` }]
            : []),
    ];

    return (
        <main className="min-h-screen bg-[#f7f7f0] px-4 py-10 text-slate-900">
            <div className="mx-auto max-w-3xl">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        Check before you send
                    </h1>
                </div>

                <div className="mt-5 flex flex-col gap-6 rounded-xl bg-white p-5 shadow-md">
                    <section className="rounded-xl bg-slate-50 p-5">
                        <h2 className="mb-4 text-xl font-bold">
                            Transfer
                        </h2>

                        <div className="space-y-3">
                            {transferDetails.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between gap-4 text-sm sm:text-base"
                                >
                                    <span className="text-slate-600">
                                        {item.label}
                                    </span>

                                    <span className="text-right font-semibold">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl bg-slate-50 p-5">
                        <h2 className="mb-4 text-xl font-bold">
                            Recipient
                        </h2>

                        <div className="space-y-3">
                            {recipientDetails.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between gap-4 text-sm sm:text-base"
                                >
                                    <span className="text-slate-600">
                                        {item.label}
                                    </span>

                                    <span className="text-right font-semibold">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <label
                            htmlFor="promo-code"
                            className="mb-3 block text-base font-bold"
                        >
                            Promo code
                        </label>

                        <div className="flex gap-2">
                            <Input
                                id="promo-code"
                                type="text"
                                placeholder="HEMAT10 or FIRSTFREE"
                                className="h-14 min-w-0 border-slate-200 text-base shadow-none transition-colors hover:border-slate-300 focus-visible:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-0"
                                value={promoInput}
                                onChange={(event) => setPromoInput(event.target.value)}
                            />

                            <Button
                                type="button"
                                variant="default"
                                className="h-14 rounded-xl bg-emerald-800 px-5 font-semibold text-white shadow-none hover:bg-emerald-700 cursor-pointer"
                                onClick={handleApplyPromo}
                            >
                                Apply
                            </Button>
                        </div>
                        {promoMessage && (
                            <p
                                role="status"
                                className={`mt-2 text-sm ${promoMessage.startsWith("Invalid")
                                    ? "text-red-600"
                                    : "text-emerald-700"
                                    }`}
                            >
                                {promoMessage}
                            </p>
                        )}
                    </section>

                    <PaymentMethodSelect />

                    <hr className="border-slate-300" />

                    <div className="flex items-center justify-between gap-4 text-xl font-black">
                        <span>Total to pay</span>
                        <span>Rp{formattedTotalToPay}</span>
                    </div>

                    {validationMessage && (
                        <p role="alert" className="text-sm text-red-600">
                            {validationMessage}
                        </p>
                    )}

                    <Button
                        type="button"
                        onClick={handleContinue}
                        className="!h-11 !w-full !cursor-pointer !bg-emerald-800 !font-bold !text-white hover:!bg-emerald-900"
                    >
                        Continue
                    </Button>

                    <ContinueConfirmDialog
                        open={isConfirmOpen}
                        onOpenChange={setIsConfirmOpen}
                    />

                </div>
            </div>
        </main>
    );
}
