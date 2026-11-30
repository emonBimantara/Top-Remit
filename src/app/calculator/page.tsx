"use client"

import DestinationCountrySelect from "@/components/calculator/destination-country-select";
import AmountField from "@/components/calculator/amount-field";
import MethodOption from "@/components/calculator/method-option";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useState } from "react";
import type { Country } from "@/components/calculator/destination-country-select";

export default function CalculatorPage() {
    const initialCountry: Country = {
        name: "Singapore",
        iso2: "SG",
        currency: "SGD",
        flag: "🇸🇬",
    };

    const [destination, setDestination] = useState<Country>(initialCountry);
    const [sendAmount, setSendAmount] = useState("");
    const [receiveAmount, setReceiveAmount] = useState("");
    const rate = 14163.44;

    function handleSendAmountChange(value: string) {
        setSendAmount(value);

        if (value.trim() === "") {
            setSendAmount("");
            setReceiveAmount("");
            return;
        }
        const numericAmount = Number(value);

        if (!Number.isFinite(numericAmount)) {
            setReceiveAmount("");
            return;
        }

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
            setSendAmount("");
            return;
        }

        const calculatedAmount = numericAmount * rate;
        setSendAmount(calculatedAmount.toFixed(2));
    }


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
                        currency={destination.currency}
                        value={receiveAmount}
                        onChange={handleReceiveAmountChange}
                    />


                    <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
                        1 {destination.currency} = <strong>{rate.toLocaleString("id-ID")} IDR</strong>
                    </p>


                    <MethodOption
                        label="Service"
                        options={["Bank Transfer", "E-Wallet"]} defaultValue={""}
                    />

                    <MethodOption
                        label="Speed"
                        options={["Regular", "Instant"]} defaultValue={""}
                    />

                    <hr className="border-slate-300" />

                    <div className="flex justify-between">
                        <span className="text-slate-600">Transfer fee</span>
                        <span>Rp33.000</span>
                    </div>

                    <div className="flex justify-between text-lg font-black">
                        <span>Total to pay</span>
                        <span>Rp15.000</span>
                    </div>

                    <Button asChild className="mt-2 w-full bg-emerald-800 hover:bg-emerald-900 py-5 font-bold text-white">
                        <Link href="/sending">
                            Continue
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
    );
}