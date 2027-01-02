import Link from "next/link";
import { shopContent } from "@/app/data/shopContent";
import { getCheapestVariant, getPriceLabel, isPickupOnly } from "@/app/lib/itemPrice";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import ItemImage from "./itemImage";

const ProductCard = ({ item, large = false }: { item: item; large?: boolean }) => {
    const variant = getCheapestVariant(item);

    return (
        <Link
            href={`/shop/${item.id}${variant ? `?variant=${variant.id}` : ""}`}
            className={`group h-full flex flex-col rounded-2xl overflow-hidden transition-colors ${large ? "bg-apricot md:flex-row md:items-center" : "bg-sand hover:bg-peach"}`}
        >
            <div className={`p-4 md:p-6 ${large ? "md:w-1/2 md:order-2" : ""}`}>
                <ItemImage
                    item={item}
                    className={`w-full object-contain transition-transform duration-300 group-hover:scale-105 ${large ? "h-[220px] md:h-[300px]" : "h-[120px] md:h-[190px]"}`}
                />
            </div>
            <div className={`flex flex-col flex-1 px-4 pb-5 md:px-6 md:pb-6 ${large ? "md:w-1/2 md:pt-6" : ""}`}>
                <h3 className={`font-bold text-navy leading-snug ${large ? "text-2xl md:text-3xl" : "text-base md:text-xl"}`}>{item.name}</h3>
                {large && <p className="mt-2 leading-relaxed">{item.description}</p>}
                <p className={`font-semibold mt-auto pt-2 ${large ? "text-lg" : "text-sm md:text-base"}`}>{getPriceLabel(item)}</p>
                {isPickupOnly(item) && <p className="text-sm text-toast font-semibold">{shopContent.pickupOnlyLabel}</p>}
            </div>
        </Link>
    );
};

export default ProductCard;
