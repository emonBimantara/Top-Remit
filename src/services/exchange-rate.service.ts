import type { ExchangeRateResponse } from "@/types/exchange-rate";

export async function getExchangeRate(currency: string): Promise<number> {
    const resp = await fetch(
        `https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=IDR`
    );

    if (!resp.ok) {
        throw new Error("Failed to fetch exchange rate");
    }

    const respData: ExchangeRateResponse = await resp.json();
    const rate = respData.rates.IDR;

    if (typeof rate !== "number") {
        throw new Error(`IDR rate not available for ${currency}`);
    }

    return rate;
}
