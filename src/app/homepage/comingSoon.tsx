import Image from "next/image";
import { buns1, possibleFlavors, worldWideShipping } from "../data/images";

const plans = [
    {
        name: "Crunchee Munchies Buns",
        description: "Our original creation! Crispy on the outside, soft on the inside.",
        image: buns1,
    },
    {
        name: "New Chin-Chin Flavors",
        description: "Our original, timeless recipe, with more flavors to choose from.",
        image: possibleFlavors,
    },
    {
        name: "Worldwide Shipping",
        description: "We ship within Canada today. Many more countries are next.",
        image: worldWideShipping,
    },
];

export default function ComingSoon() {
    return (
        <section className="px-5 pt-14 pb-4 md:px-8 md:pt-20 md:pb-8 max-w-[1200px] mx-auto">
            <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">Coming soon</h2>
            <ul className="mt-6 md:mt-8 grid md:grid-cols-3 gap-6">
                {plans.map(({ name, description, image }) => (
                    <li key={name} className="flex md:block items-center gap-4">
                        <div className="relative flex-none w-28 h-28 md:w-full md:h-auto md:aspect-[3/2] rounded-2xl overflow-hidden">
                            <Image src={image} alt="" fill sizes="(min-width: 768px) 33vw, 112px" className="object-cover" />
                        </div>
                        <div>
                            <h3 className="md:mt-4 text-lg md:text-xl font-bold text-navy leading-snug">{name}</h3>
                            <p className="mt-1 leading-relaxed">{description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
