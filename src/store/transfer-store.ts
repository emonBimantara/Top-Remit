import { create } from "zustand";
import type { Country } from "@/types/country";
import type { RecipientFormValues } from "@/lib/schemas/recipient";
import { createJSONStorage, persist } from "zustand/middleware";

export interface TransferRecord {
    reference: string;
    recipient: string;
    destination: string;
    payFrom: string;
    paid: number;
    status: "Processing";
    date: string;
    destinationBank: string;
}

interface TransferStore {
    destination: Country | null;
    sendAmount: string;
    receiveAmount: string;
    recipient: RecipientFormValues | null;
    service: string;
    speed: string;
    fee: number;
    promoCode: string;
    transactions: TransferRecord[];
    paymentMethod: string,
    setDestination: (destination: Country) => void;
    setSendAmount: (amount: string) => void;
    setReceiveAmount: (amount: string) => void;
    setRecipient: (recipient: RecipientFormValues) => void;
    setService: (service: string) => void;
    setSpeed: (speed: string) => void;
    setFee: (fee: number) => void;
    setPromoCode: (promoCode: string) => void;
    addTransaction: (transaction: TransferRecord) => void;
    setPaymentMethod: (paymentMethod: string) => void;
}

export const useTransferStore = create<TransferStore>()(
    persist(
        (set) => ({
            destination: null,
            sendAmount: "",
            receiveAmount: "",
            recipient: null,
            service: "Bank Transfer",
            speed: "Regular",
            fee: 33000,
            promoCode: "",
            transactions: [],
            paymentMethod: "BNI",
            setDestination: (destination) => set({ destination }),
            setSendAmount: (sendAmount) => set({ sendAmount }),
            setReceiveAmount: (receiveAmount) => set({ receiveAmount }),
            setRecipient: (recipient) => set({ recipient }),
            setService: (service) => set({ service }),
            setSpeed: (speed) => set({ speed }),
            setFee: (fee) => set({ fee }),
            setPromoCode: (promoCode) => set({ promoCode }),
            addTransaction: (transaction) => set((state) => ({
                transactions: [...state.transactions, transaction],
            })),
            setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
        }),
        {
            name: "top-remit-transactions",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ transactions: state.transactions }),
        }
    )
);
