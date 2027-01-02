import { unstable_noStore as noStore } from "next/cache";
import { z } from "zod";
import { fetchItemsFromDB } from "./fetchItems";
import { isSoldByKg } from "./itemPrice";
import { getQuantityLimits, getVariantName } from "./variants";
import { orderRequest, sendOrder, sendOrderVariations } from "../typesAndInterfaces/orderTypes";

const requestSchema = z.object({
    itemId: z.string(),
    quantities: z.record(z.string(), z.number().int().positive()),
    expectedTotal: z.number(),
});

const toCents = (amount: number) => Math.round(amount * 100);

// Turns what the browser asked for into the real order. Anything sent from a browser can be
// edited, so prices, names and limits all come from the database.
export async function buildOrder(request: orderRequest, needsDelivery: boolean): Promise<sendOrder> {
    const checked = requestSchema.safeParse(request);
    if (!checked.success) throw new Error("Something in this order isn't right. Please refresh the page and try again.");
    const { itemId, quantities, expectedTotal } = checked.data;

    noStore(); // today's prices, never a saved copy
    const item = Object.values(await fetchItemsFromDB()).find(({ id }) => id === itemId);
    if (!item) throw new Error("This item is no longer available.");

    const lines = Object.entries(quantities);
    if (lines.length === 0) throw new Error("Order must contain at least one variation.");

    const variations: sendOrderVariations = {};
    let total = 0;

    for (const [variantId, quantity] of lines) {
        const variant = item.size_variants?.find(({ id }) => id === variantId);
        if (!variant) throw new Error("Part of this order is no longer available. Please refresh the page and try again.");

        const name = getVariantName(variant);
        const unit = isSoldByKg(variant) ? " kg" : "";
        const { minimum, maximum } = getQuantityLimits(variant);
        if (variant.isAvailable === false) throw new Error(`${name} is sold out. Please remove it to continue.`);
        if (quantity < minimum) throw new Error(`The minimum order for ${name} is ${minimum}${unit}.`);
        if (quantity > maximum) throw new Error(`The maximum order for ${name} is ${maximum}${unit}.`);
        if (variant.pickupOnly && needsDelivery) throw new Error(`${name} is only available for pickup.`);

        total += toCents(variant.price) * quantity;
        variations[variant.id] = {
            quantity,
            name, // emails show this, so it has to say which flavor
            flavor: variant.flavor?.name,
            id: variant.id,
            price: variant.price,
            description: variant.description,
            type: variant.type,
            minimumQuantity: variant.minimumQuantity,
            maximumQuantity: variant.maximumQuantity,
            url: variant.url,
            savings: variant.savings,
            bundleSize: variant.bundleSize,
            listOrder: variant.listOrder,
        };
    }

    // Nobody should be charged a different amount from the one they saw
    if (total !== toCents(expectedTotal)) {
        throw new Error("The price has changed since you opened this page. Please refresh it and check your order.");
    }

    const { id, type, name, description, heroImage, listOrder } = item;
    return { id, type, name, description, heroImage, listOrder, variations };
}
