import { itemFlavor, itemSizeVariation } from "../typesAndInterfaces/orderTypes";

// Turns a row of the item_variations table into the shape the site uses
export function formatVariant(row: any, flavors: Record<string, itemFlavor>): itemSizeVariation {
    return {
        parentId: row.parent_id,
        id: row.id,
        name: row.name,
        // If the flavor's own row can't be read, its id ("coconut") still makes a usable name
        flavor: row.flavor_id
            ? flavors[row.flavor_id] ?? { id: row.flavor_id, name: row.flavor_id.charAt(0).toUpperCase() + row.flavor_id.slice(1) }
            : undefined,
        price: row.price,
        description: row.description,
        type: row.type,
        url: row.url,
        maximumQuantity: row.maximum_quantity || undefined,
        minimumQuantity: row.minimum_quantity || undefined,
        savings: row.savings || undefined,
        bundleSize: row.bundle_size || undefined,
        listOrder: row.list_order || undefined,
        pickupOnly: row.pickup_only,
        isAvailable: row.is_available ?? true,
        allowDelete: row.allow_delete,
    };
}

// Anything without a list order goes last
const byListOrder = (a?: { listOrder?: number }, b?: { listOrder?: number }) =>
    (a?.listOrder ?? Infinity) - (b?.listOrder ?? Infinity) || 0;

// Flavor by flavor, and smallest to biggest within each one
export const compareVariants = (a: itemSizeVariation, b: itemSizeVariation) =>
    byListOrder(a.flavor, b.flavor) || byListOrder(a, b);

// Just the size. Coconut's sizes are stored as "Coconut 750g", so they're clear anywhere that
// doesn't know about flavors; beside a flavor that would say it twice.
export const getSizeName = ({ name, flavor }: { name: string; flavor?: itemFlavor }) =>
    flavor && name.startsWith(`${flavor.name} `) ? name.slice(flavor.name.length + 1) : name;

// e.g. "Coconut, 750g", or just "Meat Pie, 12 Pieces" for something without flavors.
// Use this wherever an option is shown away from its product page.
export const getVariantName = (variant: { name: string; flavor?: itemFlavor }) =>
    variant.flavor ? `${variant.flavor.name}, ${getSizeName(variant)}` : variant.name;

// Each flavor the options come in, once, in order
export function getFlavors(variants: itemSizeVariation[] = []): itemFlavor[] {
    const flavors = new Map<string, itemFlavor>();
    variants.forEach(({ flavor }) => flavor && flavors.set(flavor.id, flavor));
    return Array.from(flavors.values());
}

const DEFAULT_MAXIMUM = 300;

export const getQuantityLimits = ({ minimumQuantity, maximumQuantity }: itemSizeVariation) => ({
    minimum: Math.max(minimumQuantity ?? 1, 1),
    maximum: maximumQuantity ?? DEFAULT_MAXIMUM,
});
