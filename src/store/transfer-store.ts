import { create } from "zustand";
import type { Country } from "@/components/calculator/destination-country-select";
import type { RecipientFormValues } from "@/lib/schemas/recipient";

interface TransferStore {
    destination: Country | null;
    sendAmount: string;
    receiveAmount: string;
    recipient: RecipientFormValues | null;
    service: string;
    speed: string;
    fee: number;
    promoCode: string;
    setDestination: (destination: Country) => void;
    setSendAmount: (amount: string) => void;
    setReceiveAmount: (amount: string) => void;
    setRecipient: (recipient: RecipientFormValues) => void;
    setService: (service: string) => void;
    setSpeed: (speed: string) => void;
    setFee: (fee: number) => void;
    setPromoCode: (promoCode: string) => void;
}

export const useTransferStore = create<TransferStore>((set) => ({
    destination: null,
    sendAmount: "",
    receiveAmount: "",
    recipient: null,
    service: "Bank Transfer",
    speed: "Regular",
    fee: 33000,
    promoCode: "",
    setDestination: (destination) => set({ destination }),
    setSendAmount: (sendAmount) => set({ sendAmount }),
    setReceiveAmount: (receiveAmount) => set({ receiveAmount }),
    setRecipient: (recipient) => set({ recipient }),
    setService: (service) => set({ service }),
    setSpeed: (speed) => set({ speed }),
    setFee: (fee) => set({ fee }),
    setPromoCode: (promoCode) => set({ promoCode }),
}));
