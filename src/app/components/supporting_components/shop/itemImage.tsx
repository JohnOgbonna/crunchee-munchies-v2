'use client'
import { useState } from "react";
import Image from "next/image";
import { item } from "@/app/typesAndInterfaces/orderTypes";

interface ItemImageProps {
    item: item;
    className?: string;
    sizes?: string; // how wide it's shown, so small pictures download small files
}

// Shows the item's main picture. If it can't be loaded, tries the item's other photos.
const ItemImage = ({ item, className, sizes = "100vw" }: ItemImageProps) => {
    const [failedCount, setFailedCount] = useState(0);

    const sources = [item.heroImage, ...(item.size_variants ?? []).map(({ url }) => url)]
        .filter((url, index, all): url is string => !!url && all.indexOf(url) === index);
    const src = sources[failedCount];

    // Keep the space so the card's layout doesn't shift
    if (!src) return <div className={className} aria-hidden="true" />;

    return (
        <Image
            key={src}
            src={src}
            alt={item.name}
            className={className}
            width={0}
            height={0}
            sizes={sizes}
            onError={() => setFailedCount((count) => count + 1)}
        />
    );
};

export default ItemImage;
