import DestinationBankSelect from "@/components/sending/destination-bank-select";
import TransferPurposeSelect from "@/components/sending/transfer-purpose-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

export default function SendingPage() {
    return (
        <main className="min-h-screen bg-[#f7f7f0] px-4 py-10 text-slate-900">
            <div className="mx-auto lg:w-[40%]">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        Who are you sending to?
                    </h1>
                </div>

                <div className="mt-5 mx-auto flex flex-col gap-3 rounded-xl bg-white p-5 shadow-md">
                    <DestinationBankSelect />

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Account Number
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter account number"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Full Name
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter recipient's full name"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />
                    </div>

                    <TransferPurposeSelect />

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Email (optional)
                        </label>
                        <Input
                            type="email"
                            placeholder="Enter email address"
                            className="h-12 border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Note (optional)
                        </label>
                        <Textarea
                            placeholder="Add a note..."
                            className="min-h-24 resize-none border-slate-200 shadow-none transition-colors focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-100 focus-visible:ring-offset-0"
                            maxLength={225}
                        />
                    </div>

                    <Button asChild className="mt-2 w-full bg-emerald-800 hover:bg-emerald-900 py-5 font-bold text-white">
                        <Link href="/review">
                            Continue
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
    )
}