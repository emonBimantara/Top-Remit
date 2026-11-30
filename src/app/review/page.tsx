import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PaymentMethodSelect from "@/components/review/payment-method-select";
import ContinueConfirmDialog from "@/components/review/continue-confirm-dialog";

const transferDetails = [
    { label: "You send", value: "Rp15.000" },
    { label: "Recipient receives", value: "S$1.05 SGD" },
    { label: "Rate", value: "1 IDR = 0.000070 SGD" },
    { label: "Transfer fee", value: "Rp33.000" },
];

const recipientDetails = [
    { label: "Name", value: "Shelmond Eugene Bimantara" },
    { label: "Bank", value: "DBS" },
    { label: "Account", value: "1234567890" },
];

export default function ReviewPage() {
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
                            />

                            <Button
                                type="button"
                                variant="default"
                                className="h-14 rounded-xl bg-emerald-800 px-5 font-semibold text-white shadow-none hover:bg-emerald-700 cursor-pointer"
                            >
                                Apply
                            </Button>
                        </div>
                    </section>

                    <PaymentMethodSelect />

                    <hr className="border-slate-300" />

                    <div className="flex items-center justify-between gap-4 text-xl font-black">
                        <span>Total to pay</span>
                        <span>Rp48.000</span>
                    </div>

                    <ContinueConfirmDialog />
                </div>
            </div>
        </main>
    );
}
