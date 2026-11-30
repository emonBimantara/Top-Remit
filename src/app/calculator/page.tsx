"use client"

import DestinationCountrySelect from "@/components/calculator/destination-country-select";
import AmountField from "@/components/calculator/amount-field";
import MethodOption from "@/components/calculator/method-option";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTransferStore } from "@/store/transfer-store";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
import { useEffect } from "react";

export default function CalculatorPage() {
    const destination = useTransferStore((state) => state.destination);
    const setDestination = useTransferStore((state) => state.setDestination);
    const destinationCurrency = destination?.currency ?? "";

    const sendAmount = useTransferStore((state) => state.sendAmount);
    const setSendAmount = useTransferStore((state) => state.setSendAmount);

    const receiveAmount = useTransferStore((state) => state.receiveAmount);
    const setReceiveAmount = useTransferStore((state) => state.setReceiveAmount);

    const service = useTransferStore((state) => state.service);
    const setService = useTransferStore((state) => state.setService);

    const speed = useTransferStore((state) => state.speed);
    const setSpeed = useTransferStore((state) => state.setSpeed);

    const fee = useTransferStore((state) => state.fee);
    const setFee = useTransferStore((state) => state.setFee);

    const totalToPay = (Number(sendAmount) || 0) + fee;

    const { data: rate, isLoading, error } = useExchangeRate(destinationCurrency);

    useEffect(() => {
        if (sendAmount.trim() === "") {
            setReceiveAmount("");
            return;
        }

        const amount = Number(sendAmount);

        if (rate && Number.isFinite(amount)) {
            setReceiveAmount((amount / rate).toFixed(2));
        }
    }, [rate, sendAmount, setReceiveAmount]);


    function handleSendAmountChange(value: string) {
        setSendAmount(value);

        if (value.trim() === "") {
            setSendAmount("");
            setReceiveAmount("");
            return;
        }
        const numericAmount = Number(value);

        if (!Number.isFinite(numericAmount)) {
            setSendAmount(value);
            setReceiveAmount("");
            return;
        }

        if (!rate) return;

        const calculatedAmount = numericAmount / rate;
        setReceiveAmount(calculatedAmount.toFixed(2));
    }

    function handleReceiveAmountChange(value: string) {
        setReceiveAmount(value);

        if (value.trim() === "") {
            setSendAmount("");
            setReceiveAmount("");
            return;
        }
        const numericAmount = Number(value);

        if (!Number.isFinite(numericAmount)) {
            setReceiveAmount(value);
            setSendAmount("");
            return;
        }

        if (!rate) return;

        const calculatedAmount = numericAmount * rate;
        setSendAmount(calculatedAmount.toFixed(2));
    }

    function getTransferFee(service: string, speed: string) {
        if (service === "Bank Transfer") {
            return speed === "Instant" ? 50000 : 33000;
        }

        return speed === "Instant" ? 25000 : 15000;
    }

    function handleServiceChange(value: string) {
        setService(value);
        setFee(getTransferFee(value, speed));
    }

    function handleSpeedChange(value: string) {
        setSpeed(value);
        setFee(getTransferFee(service, value));
    }

    const parsedSendAmount = Number(sendAmount);
    const isSendAmountValid =
        sendAmount.trim() !== "" &&
        Number.isFinite(parsedSendAmount) &&
        parsedSendAmount > 0;

    return (
        <main className="min-h-screen bg-[#f7f7f0] px-4 py-10 text-slate-900">
            <div className="mx-auto lg:w-[40%]">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        How much are you sending?
                    </h1>

                    <p className="mt-2 text-slate-600">
                        Set up your transfer and see the cost before you continue
                    </p>
                </div>

                <div className="mt-5 mx-auto flex flex-col gap-3 rounded-xl bg-white p-5 shadow-md">
                    <DestinationCountrySelect
                        value={destination}
                        onChange={setDestination}
                    />

                    <AmountField
                        label="YOU SEND"
                        currency="IDR"
                        value={sendAmount}
                        onChange={handleSendAmountChange}
                    />

                    <AmountField
                        label="RECIPIENT RECEIVES"
                        currency={destinationCurrency}
                        value={receiveAmount}
                        onChange={handleReceiveAmountChange}
                    />


                    <p className={`rounded-xl p-3 text-sm ${error
                        ? "bg-red-50 text-red-700"
                        : "bg-emerald-50 text-emerald-900"
                        }`}
                    >
                        {isLoading
                            ? "Loading exchange rate..."
                            : error
                                ? "Could not load exchange rate."
                                : rate
                                    ? `1 ${destinationCurrency} = ${rate.toLocaleString("id-ID")} IDR`
                                    : "Select a destination country"}
                    </p>


                    <MethodOption
                        label="Service"
                        options={["Bank Transfer", "E-Wallet"]}
                        value={service}
                        onChange={handleServiceChange}
                    />

                    <MethodOption
                        label="Speed"
                        options={["Regular", "Instant"]}
                        value={speed}
                        onChange={handleSpeedChange}
                    />

                    <hr className="border-slate-300" />

                    <div className="flex justify-between">
                        <span className="text-slate-600">Transfer fee</span>
                        <span>
                            Rp{fee.toLocaleString("id-ID")}
                        </span>

                    </div>

                    <div className="flex justify-between text-lg font-black">
                        <span>Total to pay</span>
                        <span>Rp{totalToPay.toLocaleString("id-ID")}</span>
                    </div>

                    <Button
                        asChild
                        aria-disabled={!destination || !rate || !isSendAmountValid}
                        className={`mt-2 w-full py-5 font-bold text-white ${!destination || !rate || !isSendAmountValid
                            ? "pointer-events-none bg-slate-400"
                            : "bg-emerald-800 hover:bg-emerald-900"
                            }`}
                    >
                        <Link href="/sending">
                            Continue
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
    );
}