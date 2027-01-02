import Link from "next/link";
import Reveal from "../components/supporting_components/reveal";
import ProductCard from "../components/supporting_components/shop/productCard";
import { homeContent } from "../data/homeContent";
import { getCachedItems } from "../lib/fetchItems";
import { item } from "../typesAndInterfaces/orderTypes";

const { title, link } = homeContent.products;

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
