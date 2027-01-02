import Link from "next/link";
import Reveal from "../components/supporting_components/reveal";
import ItemImage from "../components/supporting_components/shop/itemImage";
import { homeContent } from "../data/homeContent";
import { getCachedItems } from "../lib/fetchItems";
import { getCheapestVariant, getPriceLabel } from "../lib/itemPrice";
import { item } from "../typesAndInterfaces/orderTypes";

const { title, link, pickupOnlyLabel } = homeContent.products;

const ProductCard = ({ item, large }: { item: item; large: boolean }) => {
    const variant = getCheapestVariant(item);
    const pickupOnly = !!item.size_variants?.length && item.size_variants.every((v) => v.pickupOnly);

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
                {pickupOnly && <p className="text-sm text-toast font-semibold">{pickupOnlyLabel}</p>}
            </div>
        </Link>
    );
};

export default async function Featured() {
    let items: item[] = [];
    try {
        items = Object.values(await getCachedItems())
            .sort((a, b) => (a.listOrder ?? Infinity) - (b.listOrder ?? Infinity));
    } catch (error) {
        // The rest of the home page should still show if products can't be loaded
        console.error("Failed to load products for the home page:", error);
    }
    if (items.length === 0) return null;

    return (
        <section className="px-5 py-14 md:px-8 md:py-20 max-w-[1200px] mx-auto">
            <Reveal y={24} className="flex items-baseline justify-between gap-4 mb-6 md:mb-8">
                <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{title}</h2>
                <Link href={link.href} className="flex-none font-semibold text-navy underline underline-offset-4 hover:text-toast">{link.label}</Link>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {items.map((item, index) => (
                    <Reveal key={item.id} y={50} order={index} lift className={index === 0 ? "col-span-2" : ""}>
                        <ProductCard item={item} large={index === 0} />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
