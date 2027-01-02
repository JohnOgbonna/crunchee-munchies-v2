import Image from "next/image";
import Reveal from "../components/supporting_components/reveal";
import { homeContent } from "../data/homeContent";

const { title, items } = homeContent.comingSoon;

export default function ComingSoon() {
    return (
        <section className="px-5 pt-14 pb-4 md:px-8 md:pt-20 md:pb-8 max-w-[1200px] mx-auto">
            <Reveal y={24}>
                <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{title}</h2>
            </Reveal>
            <ul className="mt-6 md:mt-8 grid md:grid-cols-3 gap-6">
                {items.map((item, index) => (
                    <Reveal as="li" y={50} order={index} key={item.title} className="flex md:block items-center gap-4">
                        <div className="relative flex-none w-28 h-28 md:w-full md:h-auto md:aspect-[3/2] rounded-2xl overflow-hidden">
                            <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 112px" className="object-cover" />
                        </div>
                        <div>
                            <h3 className="md:mt-4 text-lg md:text-xl font-bold text-navy leading-snug">{item.title}</h3>
                            <p className="mt-1 leading-relaxed">{item.description}</p>
                        </div>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
