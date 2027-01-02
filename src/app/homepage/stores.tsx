import Link from "next/link";
import Reveal from "../components/supporting_components/reveal";
import { homeContent } from "../data/homeContent";
import { whereToFindUsContent } from "../data/whereToFindUsContent";

const { title, description, link } = homeContent.stores;
const { premiumSellers, supplyTo } = whereToFindUsContent;
const stores = [...premiumSellers.sellers, ...supplyTo.sellers];

export default function StoresHome() {
    return (
        <section className="bg-navy text-white overflow-hidden">
            <div className="px-5 py-14 md:px-8 md:py-20 grid md:grid-cols-[2fr_3fr] gap-8 md:gap-14 max-w-[1200px] mx-auto">
                <Reveal y={30}>
                    <h2 className="font-extrabold tracking-tight text-3xl md:text-4xl">{title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-cream">{description}</p>
                    <Link href={link.href} className="inline-block mt-6 px-7 py-3.5 font-bold rounded-full text-navy bg-apricot hover:bg-cream transition-colors">
                        {link.label}
                    </Link>
                </Reveal>
                <ul className="divide-y divide-white/20">
                    {stores.map((store, index) => (
                        <Reveal as="li" x={50} order={index} key={store.title} className="py-5 first:pt-0 last:pb-0">
                            <h3 className="text-xl font-bold">{store.title}</h3>
                            {store.locations.map(({ address, googleMapsLink }) => (
                                <a key={address} href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="block w-fit mt-1.5 py-0.5 text-cream underline underline-offset-4 hover:text-white">
                                    {address}
                                </a>
                            ))}
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
