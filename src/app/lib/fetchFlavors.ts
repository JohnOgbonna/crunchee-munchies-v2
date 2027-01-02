"use server";
import { cache } from "react";
import { supabase } from "@/utils/supabase";
import { itemFlavor } from "../typesAndInterfaces/orderTypes";

// Every flavor by its id. The shop still works without them, so a problem here is logged, not thrown.
export const getCachedFlavors = cache(async (): Promise<Record<string, itemFlavor>> => {
    const { data, error } = await supabase.from("flavors").select("*");
    if (error) {
        console.error("Flavors could not be loaded:", error.message);
        return {};
    }
    return Object.fromEntries(
        data.map(({ id, name, list_order }) => [id, { id, name, listOrder: list_order ?? undefined }])
    );
});
