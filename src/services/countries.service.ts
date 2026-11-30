import type { Country, ApiCountry } from "@/types/country";

export async function getCountries(): Promise<Country[]> {
    const resp = await fetch("https://countries.trevorblades.com/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: "{ countries { name code currency emoji } }",
        }),
    });

    if (!resp.ok) {
        throw new Error("Failed to fetch countries");
    }

    const respData: { data?: { countries?: ApiCountry[] } } = await resp.json();

    if (!respData.data?.countries) {
        throw new Error("Invalid countries response");
    }

    return respData.data.countries.map((country) => ({
        name: country.name,
        iso2: country.code,
        currency: country.currency?.split(",")[0] ?? "",
        flag: country.emoji,
    }));
}