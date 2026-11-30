import ExperienceRating from "@/components/success/experience-rating";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
    const transaction = {
        reference: "TRX-1795972172920",
        paid: "Rp48.000",
        received: "$1.05 SGD",
        recipient: "Shelmond Eugene Bimantara",
    };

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
                    Money's on the way
                </h2>

                <p className="mt-3 text-base text-slate-600">
                    Your transfer to Shelmond Eugene Bimantara is processing.
                </p>

                <div className="mt-9 w-full max-w-xl rounded-[26px] border border-slate-200 bg-white p-7 text-left shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-slate-700">Reference</span>
                        <span className="font-bold text-slate-900">
                            TRX-1795972172920
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-slate-700">You paid</span>
                        <span className="font-bold text-slate-900">
                            Rp48.000
                        </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-slate-700">Recipient gets</span>
                        <span className="font-bold text-slate-900">
                            $1.05 SGD
                        </span>
                    </div>
                </div>

                <ExperienceRating />
            </section>
        </main>
    );
}
