import { useQuery } from "@tanstack/react-query"
import { getExchangeRate } from "@/services/exchange-rate.service"

export function useExchangeRate(currency: string){
    return useQuery({
        queryKey: ["exchangeRates", currency],
        queryFn: () => getExchangeRate(currency),
        enabled: Boolean(currency),
        staleTime: 1000 * 60 * 60
    })
}