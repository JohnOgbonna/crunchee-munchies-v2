import { Metadata } from "next";
import Link from "next/link";
import Reveal, { MotionSettings } from "../components/supporting_components/reveal";
import { PremiumSeller, SupplyToSeller } from "../components/supporting_components/whereToFindUs/sectionComponents";
import { siteInfo } from "../data/siteInfo";
import { whereToFindUsContent } from "../data/whereToFindUsContent";

const { eyebrow, title, description, premiumSellers, supplyTo, orderOnline } = whereToFindUsContent;
const container = "px-5 md:px-8 max-w-[1200px] mx-auto";
const heading = "font-extrabold tracking-tight text-3xl md:text-4xl";

export const metadata: Metadata = { title: `${title} | ${siteInfo.name}`, description };

export default function WhereToFindUs() {
    return (
        <div className="text-slate-700">
            <MotionSettings>
                <section className="bg-sand">
                    <div className={`${container} py-10 md:py-14`}>
                        <Reveal y={24}>
                            <p className="text-sm font-semibold text-toast">{eyebrow}</p>
                            <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">{title}</h1>
                            <p className="mt-4 text-lg leading-relaxed max-w-[600px]">{description}</p>
                        </Reveal>
                    </div>
                </section>

                <section className={`${container} pt-12 md:pt-16`}>
                    <Reveal y={24}>
                        <p className="mb-5 w-fit px-4 py-1.5 rounded-full text-sm font-bold text-white bg-toast">{premiumSellers.title}</p>
                    </Reveal>
                    <div className="space-y-5">
                        {premiumSellers.sellers.map((seller) => (
                            <Reveal key={seller.title} y={40} order={1}>
                                <PremiumSeller seller={seller} description={premiumSellers.description} />
                            </Reveal>
                        ))}
                    </div>
                </section>

                <section className={`${container} pt-14 md:pt-20`}>
                    <Reveal y={24}>
                        <h2 className={`${heading} text-navy`}>{supplyTo.title}</h2>
                        <p className="mt-2 text-lg leading-relaxed max-w-[600px]">{supplyTo.description}</p>
                    </Reveal>
                    <div className="mt-6 md:mt-8 grid md:grid-cols-2 gap-4 md:gap-5">
                        {supplyTo.sellers.map((seller, index) => (
                            <Reveal key={seller.title} y={40} order={index % 2}>
                                <SupplyToSeller seller={seller} />
                            </Reveal>
                        ))}
                    </div>
                </section>

                <section className={`${container} pt-14 md:pt-20`}>
                    <Reveal y={24} className="px-6 py-10 md:py-14 rounded-2xl bg-navy text-white text-center">
                        <h2 className={heading}>{orderOnline.title}</h2>
                        <p className="mt-3 text-lg leading-relaxed text-sand">{orderOnline.description}</p>
                        <Link href={orderOnline.href} className="inline-block mt-6 px-7 py-3.5 font-bold rounded-full text-navy bg-apricot hover:bg-peach transition-colors">
                            {orderOnline.label}
                        </Link>
                    </Reveal>
                </section>
            </MotionSettings>
        </div>
    );
}
