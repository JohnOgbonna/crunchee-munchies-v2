'use client';

import React from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { itemId, itemSizeVariation } from "@/app/typesAndInterfaces/orderTypes";

interface ItemVariationSelectorProps {
    itemId: itemId;
    variations: itemSizeVariation[];
    selectedVariantId: string;
}

const ItemVariationSelector: React.FC<ItemVariationSelectorProps> = ({ variations, selectedVariantId }) => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const handleSelectVariation = (variantId: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("variant", variantId);
        router.replace(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="flex justify-center md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-auto md:overflow-visible p-2 md:w-[150px]">
            {variations && variations.map((variation) => (
                <button
                    key={variation.id}
                    className={`px-4 py-2 border rounded-lg text-[1rem] ${selectedVariantId === variation.id ? 'bg-slate-700 border-slate-700 text-white' : 'bg-[#f5e3c5] border-slate-300 hover:border-slate-700'}`}
                    onClick={() => handleSelectVariation(variation.id)}
                >
                    {variation.name}
                </button>
            ))}
        </div>
    );
};

export default ItemVariationSelector;
