"use client";

import { useRouter } from "next/navigation";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { useTransferStore } from "@/store/transfer-store";

interface ContinueConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function ContinueConfirmDialog({
    open,
    onOpenChange,
}: ContinueConfirmDialogProps) {
    const router = useRouter();
    const addTransaction = useTransferStore((state) => state.addTransaction);
    const recipient = useTransferStore((state) => state.recipient);
    const destination = useTransferStore((state) => state.destination);
    const sendAmount = useTransferStore((state) => state.sendAmount);
    const fee = useTransferStore((state) => state.fee);
    const promoCode = useTransferStore((state) => state.promoCode);
    const paymentMethod = useTransferStore((state) => state.paymentMethod);

    const handleConfirm = () => {
        const discount =
            promoCode === "HEMAT10" ? 10000 : promoCode === "FIRSTFREE" ? fee : 0;
        const paid = Math.max(0, Number(sendAmount) + fee - discount);

        if (!recipient || !destination) return;

        addTransaction({
            reference: `TRX-${Date.now()}`,
            recipient: recipient.fullName,
            destination: destination.name,
            destinationBank: recipient.bank,
            payFrom: paymentMethod,
            paid,
            status: "Processing",
            date: new Date().toLocaleDateString("id-ID"),
        });

        router.replace("/success");
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="rounded-2xl">
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Confirm your transfer?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        Please make sure all transfer details are correct.
                        Once confirmed, you can proceed with your payment.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogFooter>
                        <AlertDialogCancel
                            className="!cursor-pointer !rounded-xl !border-emerald-800 hover:!border-emerald-700 hover:!text-emerald-800"
                        >
                            Review Again
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={handleConfirm}
                            className="!cursor-pointer !rounded-xl !bg-emerald-800 !text-white hover:!bg-emerald-900"
                        >
                            Yes, Continue
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
