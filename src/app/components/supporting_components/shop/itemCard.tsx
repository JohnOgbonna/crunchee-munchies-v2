import Link from "next/link";
import { shopContent } from "@/app/data/shopContent";
import { getCheapestVariant, getPriceLabel, isPickupOnly, isSoldOut } from "@/app/lib/itemPrice";
import { getFlavors } from "@/app/lib/variants";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import ItemImage from "./itemImage";

const ItemCard = ({ item }: { item: item }) => {
    const cheapestVariant = getCheapestVariant(item);
    const optionCount = item.size_variants?.length ?? 0;
    const flavorCount = getFlavors(item.size_variants).length;

    const details = [
        isSoldOut(item) && shopContent.soldOutLabel,
        flavorCount > 1 && shopContent.flavorsLabel(flavorCount),
        optionCount > 1 && shopContent.optionsLabel(optionCount),
        isPickupOnly(item) && shopContent.pickupOnlyLabel,
    ].filter(Boolean).join(" · ");

    // The set height and shortened description keep every card the same size
    return (
        <Link
            href={`/shop/${item.id}${cheapestVariant ? `?variant=${cheapestVariant.id}` : ""}`}
            className="group h-[228px] lg:h-[258px] flex items-center gap-4 lg:gap-8 p-4 lg:p-6 rounded-2xl bg-sand hover:bg-peach transition-colors"
        >
            <ItemImage
                item={item}
                sizes="(min-width: 1024px) 200px, 112px"
                className="flex-none w-28 [@media(max-width:359px)]:w-20 h-36 lg:w-[200px] lg:h-[210px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="min-w-0">
                <h3 className="text-xl lg:text-2xl font-bold text-navy leading-snug">{item.name}</h3>
                <p className="mt-1.5 text-[.95rem] lg:text-base leading-relaxed line-clamp-3">{item.description}</p>
                <p className="mt-2 lg:mt-3 text-base lg:text-lg font-bold text-navy">{getPriceLabel(item)}</p>
                {details && <p className="text-sm text-toast font-semibold">{details}</p>}
            </div>
        </Link>
    );
};

export default ItemCard;
