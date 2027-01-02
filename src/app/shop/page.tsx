import ItemCard from "../components/supporting_components/shop/itemCard";
import Reveal, { MotionSettings } from "../components/supporting_components/reveal";
import { shopContent } from "../data/shopContent";
import { getCachedItems } from "../lib/fetchItems";
import { getCachedItemTypes } from "../lib/fetchItemTypes";

// Refresh products and prices every 5 minutes
export const revalidate = 300;

const byListOrder = (a: { listOrder?: number }, b: { listOrder?: number }) =>
    (a.listOrder ?? Infinity) - (b.listOrder ?? Infinity);

export default async function Shop() {
    const [itemTypes, items] = await Promise.all([getCachedItemTypes(), getCachedItems()]);
    const sortedItems = Object.values(items).sort(byListOrder);

    const categories = Object.values(itemTypes)
        .sort(byListOrder)
        .map((category) => ({ ...category, items: sortedItems.filter(({ type }) => type === category.type) }))
        .filter((category) => category.items.length > 0);

    return (
        <div className="text-slate-700">
            <MotionSettings>
                <section className="bg-sand">
                    <div className="px-5 py-10 md:px-8 md:py-14 max-w-[1200px] mx-auto">
                        <Reveal y={24}>
                            <p className="text-sm font-semibold text-toast">{shopContent.eyebrow}</p>
                            <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">{shopContent.title}</h1>
                            <p className="mt-4 text-lg leading-relaxed">{shopContent.description}</p>
                        </Reveal>
                    </div>
                </section>

                {categories.map((category) => (
                    <section key={category.type} className="px-5 pt-12 md:px-8 md:pt-16 max-w-[1200px] mx-auto">
                        <Reveal y={24}>
                            <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl capitalize">{category.name}</h2>
                            {category.description && <p className="mt-2 text-lg max-w-[600px]">{category.description}</p>}
                        </Reveal>
                        <div className="mt-6 md:mt-8 grid md:grid-cols-2 gap-3 md:gap-5">
                            {category.items.map((item, index) => (
                                <Reveal key={item.id} y={40} order={index % 2} lift>
                                    <ItemCard item={item} />
                                </Reveal>
                            ))}
                        </div>
                    </section>
                ))}
            </MotionSettings>
        </div>
    );
}
