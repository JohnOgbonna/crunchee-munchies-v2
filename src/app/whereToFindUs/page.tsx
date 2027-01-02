'use client'
import { whereToFindUsContent } from "../data/whereToFindUsContent";
import { WhereToFindUsContent } from "../typesAndInterfaces/whereToFindUsTypes";
import { PremiumSeller, SupplyToSeller } from "../components/supporting_components/whereToFindUs/sectionComponents";
import { motion } from "framer-motion";
import { slideIn } from "@/app/data/ui";

const WhereToFindUs = () => {
    const content: WhereToFindUsContent = whereToFindUsContent;
    return (
        <div className="mx-auto text-slate-700">
            <motion.h1 className="text-3xl font-bold p-4 max-w-[1440px] mx-auto"
                {...slideIn()}

            >{content.title}</motion.h1>

            {/* Premium Sellers Section */}
            <section className="bg-[#f5e3c5] py-4 border-b border-slate-200">
                <div className="max-w-[1440px] mx-auto">
                    <div className="px-4 md:max-w-[700px] lg:max-w-[800px]">
                        <motion.h2 className="text-2xl font-semibold mb-4 italic"
                            {...slideIn({ delay: 1.2, once: true })}
                        >{content.premiumSellers.title}</motion.h2>
                        <p className="">{content.premiumSellers.description}</p>
                    </div>
                    {content.premiumSellers.sellers.map((seller) => (
                        <PremiumSeller key={seller.title} seller={seller} />
                    ))}
                </div>
            </section>

            {/* Supply To Section */}
            <section className="mt-10 bg-[#f5e3c5]">
                <div className="max-w-[1440px] py-4 mx-auto">
                    <div className="px-4 md:max-w-[700px] lg:max-w-[800px]">
                        <motion.h2 className="text-2xl font-semibold mb-4"
                            {...slideIn()}
                        >{content.supplyTo.title}</motion.h2>
                        <p className="mb-4">{content.supplyTo.description}</p>
                    </div>
                    <SupplyToSeller sellers={content.supplyTo.sellers} />
                </div>
            </section>
        </div>
    );
};
export default WhereToFindUs;


