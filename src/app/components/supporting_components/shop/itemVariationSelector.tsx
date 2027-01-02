'use client';

import { usePathname, useSearchParams } from "next/navigation";
import { shopContent } from "@/app/data/shopContent";
import { getVariantPriceLabel } from "@/app/lib/itemPrice";
import { getFlavors, getSizeName } from "@/app/lib/variants";
import { itemSizeVariation } from "@/app/typesAndInterfaces/orderTypes";
import OptionPicker from "./optionPicker";

interface ItemVariationSelectorProps {
    variations: itemSizeVariation[];
    selected: itemSizeVariation;
}

const ItemVariationSelector = ({ variations, selected }: ItemVariationSelectorProps) => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const flavors = getFlavors(variations);
    const sizes = variations.filter(({ flavor }) => flavor?.id === selected.flavor?.id);

    // Keeps the choice in the address so it can be shared, without reloading the page
    const selectVariation = (variantId: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("variant", variantId);
        window.history.replaceState(null, "", `${pathname}?${params.toString()}`);
    };

    // Stays on the same size when the new flavor comes in it
    const selectFlavor = (flavorId: string) => {
        const options = variations.filter(({ flavor }) => flavor?.id === flavorId);
        const match = options.find((option) => getSizeName(option) === getSizeName(selected))
            ?? options.find(({ isAvailable }) => isAvailable)
            ?? options[0];
        selectVariation(match.id);
    };

    // Sizes go by name, so "750g" is the same box in every flavor and only its price changes
    const selectSize = (sizeName: string) => {
        const match = sizes.find((size) => getSizeName(size) === sizeName);
        if (match) selectVariation(match.id);
    };

    return (
        <>
            {flavors.length > 1 && (
                <OptionPicker
                    className="mt-9 md:mt-6"
                    title={shopContent.chooseFlavorLabel}
                    highlightId="selected-flavor"
                    selectedId={selected.flavor?.id}
                    onSelect={selectFlavor}
                    options={flavors.map(({ id, name }) => ({ id, label: name }))}
                />
            )}
            {sizes.length > 1 && (
                <OptionPicker
                    className={flavors.length > 1 ? "mt-6 md:mt-5" : "mt-9 md:mt-6"}
                    title={flavors.length > 1 ? shopContent.chooseSizeLabel : shopContent.chooseLabel}
                    highlightId="selected-size"
                    selectedId={getSizeName(selected)}
                    onSelect={selectSize}
                    options={sizes.map((size) => ({
                        id: getSizeName(size),
                        label: getSizeName(size),
                        detail: size.isAvailable === false ? shopContent.soldOutLabel : getVariantPriceLabel(size),
                    }))}
                />
            )}
        </>
    );
};

export default ItemVariationSelector;
