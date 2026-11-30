import TransactionDetailsDialog from "@/components/history/transaction-details-dialog";

export default function HistoryPage() {
    return (
        <main className="min-h-screen px-4 py-10 text-slate-900">
            <div className="mx-auto lg:w-[40%]">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">
                        Your Past Transfer
                    </h1>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                    <TransactionDetailsDialog
                        reference="TRX-1795972172920"
                        recipient="Shelmond Eugene Bimantara"
                        destination="Singapore"
                        paid="Rp48.000"
                        status="Processing"
                        date="30/11/2026"
                    />

                    <TransactionDetailsDialog
                        reference="TRX-1795972172921"
                        recipient="John Doe"
                        destination="Malaysia"
                        paid="Rp125.000"
                        status="Completed"
                        date="29/11/2026"
                    />
                </div>
            </div>
        </main>
    );
}
