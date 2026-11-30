"use client"

import DestinationBankSelect from "@/components/sending/destination-bank-select";
import TransferPurposeSelect from "@/components/sending/transfer-purpose-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    recipientSchema,
    transferPurposes,
    type RecipientFormValues,
} from "@/lib/schemas/recipient";
import { useTransferStore } from "@/store/transfer-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SendingPage() {
    const router = useRouter();
    const setRecipient = useTransferStore((state) => state.setRecipient);
    const recipient = useTransferStore((state) => state.recipient);
    const destination = useTransferStore((state) => state.destination);
    const sendAmount = useTransferStore((state) => state.sendAmount);

    useEffect(() => {
        if (!destination || !Number.isFinite(Number(sendAmount)) || Number(sendAmount) <= 0) {
            router.replace("/calculator");
        }
    }, [destination, sendAmount, router]);

    const form = useForm<RecipientFormValues>({
        resolver: zodResolver(recipientSchema),
        defaultValues: {
            bank: "",
            accountNumber: "",
            fullName: "",
            purpose: "Family Support",
            email: "",
            note: "",
        },
    });

    useEffect(() => {
        if (recipient) {
            form.reset(recipient);
        }
    }, [recipient, form]);

    function onSubmit(values: RecipientFormValues) {
        setRecipient(values);
        router.replace("/review");
        console.log(values);
    }

    return (
        <main className="min-h-screen bg-[#f7f7f0] px-4 py-10 text-slate-900">
            <div className="mx-auto lg:w-[40%]">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        Who are you sending to?
                    </h1>
                </div>

                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    onChange={() => setRecipient(form.getValues())}
                    className="mt-5 mx-auto flex flex-col gap-3 rounded-xl bg-white p-5 shadow-md"
                >
                    <Controller
                        control={form.control}
                        name="bank"
                        render={({ field }) => (
                            <DestinationBankSelect
                                value={field.value}
                                onChange={(value) => {
                                    field.onChange(value);
                                    setRecipient({ ...form.getValues(), bank: value });
                                }}
                            />
                        )}
                    />

                    {form.formState.errors.bank && (
                        <p className="text-sm text-red-600">
                            {form.formState.errors.bank.message}
                        </p>
                    )}

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Account Number
                        </label>
                        <Input
                            {...form.register("accountNumber")}
                            type="text"
                            placeholder="Enter account number"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />

                        {form.formState.errors.accountNumber && (
                            <p className="mt-1 text-sm text-red-600">
                                {form.formState.errors.accountNumber.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Full Name
                        </label>
                        <Input
                            {...form.register("fullName")}
                            type="text"
                            placeholder="Enter recipient's full name"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />

                        {form.formState.errors.fullName && (
                            <p className="mt-1 text-sm text-red-600">
                                {form.formState.errors.fullName.message}
                            </p>
                        )}
                    </div>

                    <Controller
                        control={form.control}
                        name="purpose"
                        render={({ field }) => (
                            <TransferPurposeSelect
                                value={field.value}
                                onChange={(value) => {
                                    field.onChange(value);
                                    setRecipient({
                                        ...form.getValues(),
                                        purpose: value as RecipientFormValues["purpose"],
                                    });
                                }}
                            />
                        )}
                    />


                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Email (optional)
                        </label>
                        <Input
                            {...form.register("email")}
                            type="email"
                            placeholder="Enter email address"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />

                        {form.formState.errors.email && (
                            <p className="mt-1 text-sm text-red-600">
                                {form.formState.errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Note (optional)
                        </label>
                        <Textarea
                            {...form.register("note")}
                            placeholder="Add a note..."
                            className="min-h-24 resize-none border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                            maxLength={255}
                        />

                        <p className="mt-1 text-right text-xs text-slate-500">
                            {form.watch("note").length}/255
                        </p>
                    </div>

                    <Button
                        type="submit"
                        className="mt-2 w-full bg-emerald-800 py-5 font-bold text-white hover:bg-emerald-900"
                    >
                        Continue
                    </Button>

                </form>
            </div>
        </main >
    )
}