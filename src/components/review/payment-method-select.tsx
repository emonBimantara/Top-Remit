import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useTransferStore } from "@/store/transfer-store";

const paymentMethods = [
    { name: "BNI" },
    { name: "BCA" },
    { name: "BRI" },
    { name: "Mandiri" },
];

export default function PaymentMethodSelect() {
    const paymentMethod = useTransferStore((state) => state.paymentMethod);
    const setPaymentMethod = useTransferStore((state) => state.setPaymentMethod);

    return (
        <div className="w-full">
            <label className="mb-3 block text-base font-bold">
                Pay from
            </label>

            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className="!h-14 w-full border-slate-200 bg-white text-base shadow-none transition-colors hover:border-slate-300 focus:ring-2 focus:ring-emerald-200 focus:ring-offset-0">
                    <SelectValue placeholder="Select payment method" />
                </SelectTrigger>

                <SelectContent className="bg-white">
                    {paymentMethods.map((method) => (
                        <SelectItem
                            key={method.name}
                            value={method.name}
                        >
                            {method.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
