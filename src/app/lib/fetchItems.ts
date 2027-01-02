// app/lib/fetchItems.ts
"use server";
import { supabase } from "@/utils/supabase";
import { revalidateTag } from "next/cache"; // Enables revalidation

import { item, itemSizeVariation } from "../typesAndInterfaces/orderTypes";
import { cache } from "react";
import { getCachedFlavors } from "./fetchFlavors";
import { compareVariants, formatVariant } from "./variants";

// Function to fetch and format item data
export async function fetchItemsFromDB(): Promise<Record<string, item>> {
    const [{ data, error }, flavors] = await Promise.all([
        supabase.from("items").select("*, item_variations(*)"), // Join variations
        getCachedFlavors(),
    ]);

    if (error) throw new Error(error.message);

    // Transform the DB structure to match items.ts format
    const formattedItems: Record<string, item> = {};

    data.forEach((dbItem) => {
        const sizeVariants: itemSizeVariation[] = dbItem.item_variations.map((row: any) => formatVariant(row, flavors));
        sizeVariants.sort(compareVariants);
        formattedItems[dbItem.id] = {
            id: dbItem.id,
            type: dbItem.type,
            name: dbItem.name,
            description: dbItem.description,
            size_variants: sizeVariants,
            heroImage: dbItem.hero_image,
            listOrder: dbItem.list_order || undefined,
            typeId: dbItem.type_id
        };
    });

    return formattedItems;
    
}

// Revalidate cache every X minutes
export async function revalidateItems() {
    revalidateTag("items"); // This tag is tied to cached data
}

export const getCachedItems = cache(async () => {
    return fetchItemsFromDB();
});