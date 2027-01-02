import { shopContent } from "@/app/data/shopContent";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import Reveal from "../reveal";
import ProductCard from "./productCard";

const SuggestedItems = ({ items }: { items: item[] }) => items.length > 0 && (
    <section className="px-5 pt-16 md:px-8 md:pt-24 max-w-[1200px] mx-auto">
        <Reveal y={24}>
            <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{shopContent.suggestedTitle}</h2>
        </Reveal>
        <div className="mt-6 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {items.map((item, index) => (
                <Reveal key={item.id} y={40} order={index} lift>
                    <ProductCard item={item} />
                </Reveal>
            ))}
        </div>
    </section>
);

export default SuggestedItems;
