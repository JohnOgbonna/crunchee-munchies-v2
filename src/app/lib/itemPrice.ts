import { item, itemSizeVariation } from "../typesAndInterfaces/orderTypes";

export function getCheapestVariant({ size_variants }: item): itemSizeVariation | undefined {
    return size_variants?.reduce<itemSizeVariation | undefined>(
        (cheapest, variant) => (!cheapest || variant.price < cheapest.price ? variant : cheapest),
        undefined
    );
}

// e.g. "From $24.99", or "$20.00 (min. 50)"
export function getPriceLabel(item: item): string | null {
    const cheapest = getCheapestVariant(item);
    if (!cheapest) return null;

    const hasOtherPrices = item.size_variants?.some(({ price }) => price !== cheapest.price);
    const minimum = cheapest.minimumQuantity ?? 0;
    return `${hasOtherPrices ? "From " : ""}$${cheapest.price.toFixed(2)}${minimum > 1 ? ` (min. ${minimum})` : ""}`;
}
