import {
    Card,
    CardContent,
} from "@/components/ui/card";

interface TransactionCardProps {
    recipient: string;
    date: string;
    amount: string;
    status: "Processing" | "Completed" | "Failed";
}

export default function TransactionCard({
    recipient,
    date,
    amount,
    status,
}: TransactionCardProps) {
    const statusStyles = {
        Processing: "bg-amber-100 text-amber-700",
        Completed: "bg-emerald-100 text-emerald-700",
        Failed: "bg-red-100 text-red-700",
    };

    return (
        <Card className="rounded-[22px] border border-slate-200 bg-white shadow-sm">
            <CardContent className="px-5 py-2">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-foreground">
                            {recipient}
                        </h3>

                        <p className="mt-1 text-base text-muted-foreground">
                            {date}
                        </p>
                    </div>

                    <span
                        className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold ${statusStyles[status]}`}
                    >
                        {status}
                    </span>
                </div>

                <p className="mt-6 text-xl font-extrabold text-foreground">
                    {amount}
                </p>
            </CardContent>
        </Card>
    );
}
