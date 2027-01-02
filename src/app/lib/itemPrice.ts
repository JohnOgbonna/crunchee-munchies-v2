import { item, itemSizeVariation } from "../typesAndInterfaces/orderTypes";

// Variants whose quantity is a weight in kg rather than a number of packs
const SOLD_BY_KG = ["ch-by-kg"];

export function getCheapestVariant({ size_variants }: item): itemSizeVariation | undefined {
    return size_variants?.reduce<itemSizeVariation | undefined>(
        (cheapest, variant) => (!cheapest || variant.price < cheapest.price ? variant : cheapest),
        undefined
    );
}

// e.g. "From $24.99", "$4.99 (min. 20)" or "$20.00/kg (min. 50 kg)"
export function getPriceLabel(item: item): string | null {
    const cheapest = getCheapestVariant(item);
    if (!cheapest) return null;

    const hasOtherPrices = item.size_variants?.some(({ price }) => price !== cheapest.price);
    const minimum = cheapest.minimumQuantity ?? 0;
    const byKg = SOLD_BY_KG.includes(cheapest.id);
    return `${hasOtherPrices ? "From " : ""}$${cheapest.price.toFixed(2)}${byKg ? "/kg" : ""}${minimum > 1 ? ` (min. ${minimum}${byKg ? "\u00a0kg" : ""})` : ""}`;
}
