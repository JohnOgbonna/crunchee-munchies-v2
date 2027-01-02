import { item, itemSizeVariation } from "../typesAndInterfaces/orderTypes";

// Options whose quantity is a weight in kg rather than a number of packs, in any flavor
// (e.g. "ch-by-kg" and "ch-by-kg-coconut")
export const isSoldByKg = ({ id }: itemSizeVariation) => id.startsWith("ch-by-kg");

export const isSoldOut = ({ size_variants }: item) =>
    !!size_variants?.length && size_variants.every(({ isAvailable }) => isAvailable === false);

// What can be bought now, or everything if it's all sold out
const getVariantsToPrice = (item: item) =>
    item.size_variants?.filter(({ isAvailable }) => isAvailable !== false || isSoldOut(item));

// e.g. "$24.99" or "$20.00/kg"
export const getVariantPriceLabel = (variant: itemSizeVariation) =>
    `$${variant.price.toFixed(2)}${isSoldByKg(variant) ? "/kg" : ""}`;

export function getCheapestVariant(item: item): itemSizeVariation | undefined {
    return getVariantsToPrice(item)?.reduce<itemSizeVariation | undefined>(
        (cheapest, variant) => (!cheapest || variant.price < cheapest.price ? variant : cheapest),
        undefined
    );
}

// e.g. "From $24.99", "$4.99 (min. 20)" or "$20.00/kg (min. 50 kg)"
export function getPriceLabel(item: item): string | null {
    const cheapest = getCheapestVariant(item);
    if (!cheapest) return null;

    const hasOtherPrices = getVariantsToPrice(item)?.some(({ price }) => price !== cheapest.price);
    const minimum = cheapest.minimumQuantity ?? 0;
    return `${hasOtherPrices ? "From " : ""}${getVariantPriceLabel(cheapest)}${minimum > 1 ? ` (min.\u00a0${minimum}${isSoldByKg(cheapest) ? "\u00a0kg" : ""})` : ""}`;
}

// True when none of an item's options can be delivered
export function isPickupOnly({ size_variants }: item): boolean {
    return !!size_variants?.length && size_variants.every(({ pickupOnly }) => pickupOnly);
}
