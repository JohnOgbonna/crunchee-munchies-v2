'use client'
import { motion } from "framer-motion";
import { slideIn } from "@/app/data/ui";
import SuggestedItemCard from "./suggestedItemCard";
import { item } from "@/app/typesAndInterfaces/orderTypes";


const SuggestedItems = ({ items }: { items: item[] }) => {
    return (
        <div className="mt-[100px] z-0 relative ">
            <motion.h3 className="text-2xl font-bold mb-8"
                {...slideIn()}

            >More From Our Shop</motion.h3>
            <div
                className="flex space-x-4 overflow-x-scroll scrollbar-hidden w-full md:space-x-8"
            >
                {items.map((item, index) => (
                    <SuggestedItemCard key={item.id} item={item} index={index} />
                ))}
            </div>
        </div>
    );
};

export default SuggestedItems;
