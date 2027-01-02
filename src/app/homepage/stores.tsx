import Link from "next/link";
import { whereToFindUsContent } from "../data/whereToFindUsContent";

export default function StoresHome() {
    const stores = [
        ...Object.values(whereToFindUsContent.premiumSellers.sellers),
        ...Object.values(whereToFindUsContent.supplyTo.sellers),
    ];

    return (
        <section className="bg-navy text-white">
            <div className="px-5 py-14 md:px-8 md:py-20 grid md:grid-cols-[2fr_3fr] gap-8 md:gap-14 max-w-[1200px] mx-auto">
                <div>
                    <h2 className="font-extrabold tracking-tight text-3xl md:text-4xl">Pick some up in Calgary</h2>
                    <p className="mt-4 text-lg leading-relaxed text-sand">These local markets carry our chin&#8209;chin.</p>
                    <Link href="/whereToFindUs" className="inline-block mt-6 px-7 py-3.5 font-bold rounded-full text-navy bg-apricot hover:bg-peach transition-colors">
                        See all locations
                    </Link>
                </div>
                <ul className="divide-y divide-white/20">
                    {stores.map(({ title, locations }) => (
                        <li key={title} className="py-5 first:pt-0 last:pb-0">
                            <h3 className="text-xl font-bold">{title}</h3>
                            {Object.entries(locations).map(([key, { address, googleMapsLink }]) => (
                                <a key={key} href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="block w-fit mt-1.5 py-0.5 text-sand underline underline-offset-4 hover:text-white">
                                    {address}
                                </a>
                            ))}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
