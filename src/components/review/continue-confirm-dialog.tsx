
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
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

export default function ContinueConfirmDialog() {
    const router = useRouter();

    const handleConfirm = () => {
        router.push("/success");
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    type="button"
                    className="!h-11 !w-full !cursor-pointer !bg-emerald-800 !font-bold !text-white hover:!bg-emerald-900"
                >
                    Continue
                </Button>
            </AlertDialogTrigger>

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
