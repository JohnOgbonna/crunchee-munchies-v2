'use client'
import React from "react";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import Link from "next/link";
import ItemImage from "./itemImage";
import { getCheapestVariant, getPriceLabel } from "@/app/lib/itemPrice";
import { motion } from "framer-motion";
import { delayedFadeInAnimationVariants } from "@/app/data/ui";

interface ItemCardProps {
    link: string
    item: item;
    index: number
}

const ItemCard: React.FC<ItemCardProps> = ({ item, link, index }) => {
    const cheapestVariant = getCheapestVariant(item);
    const priceLabel = getPriceLabel(item);
    return (
        <Link href={`/${link}${cheapestVariant ? '?variant=' + cheapestVariant.id : ""}`} className="w-full bg-[#f5e3c5] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105  flex flex-col items-center cursor-pointer justify-between p-4 h-full">
            <motion.div className="flex-1 flex items-center justify-center mb-2 w-full"
                variants={delayedFadeInAnimationVariants}
                initial="initial"
                whileInView={"animate"}
                custom={index}
                viewport={{ once: true }}
            >
                <ItemImage
                    item={item}
                    className="object-contain h-[200px] w-full transition-all duration-300 ease-in-out rounded-lg"
                />
            </motion.div>
            <motion.div
                className="w-full"
                variants={{
                    hidden: { opacity: .01, x: -155 },
                    visible: { opacity: 1, x: 0 }
                }}
                initial="hidden"
                whileInView={"visible"}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1.2, ease: "easeInOut", x: { type: "spring", stiffness: 30 }, opacity: { duration: .8, delay: 0.2, ease: "easeInOut" } }}

            >
                <motion.h2 className="text-xl font-semibold">{item.name}</motion.h2>
                <p className="text-gray-700 line-clamp-2 hover:line-clamp-none">{item.description}</p>
                {priceLabel && <p className="mt-2 text-lg font-bold">{priceLabel}</p>}
            </motion.div>
        </Link>
    );
};



export default ItemCard;
