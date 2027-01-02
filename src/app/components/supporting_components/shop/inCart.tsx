"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useOrderContext } from "@/app/context/OrderContext";
import { shopContent } from "@/app/data/shopContent";
import { isSoldByKg } from "@/app/lib/itemPrice";
import { getVariantName } from "@/app/lib/variants";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import CloseIcon from "../icons/close";

// What's already in the cart for this product, in any size
const InCart = ({ item }: { item: item }) => {
    const { orders, clearItemVariation } = useOrderContext();
    const saved = orders[item.id]?.variations ?? {};
    const lines = (item.size_variants ?? [])
        .filter(({ id }) => saved[id]?.quantity > 0)
        .map((variant) => ({ variant, quantity: saved[variant.id].quantity }));
    const total = lines.reduce((sum, { variant, quantity }) => sum + variant.price * quantity, 0);

    return (
        <AnimatePresence initial={false}>
            {lines.length > 0 && (
                <motion.div
                    className="mt-6 p-5 rounded-2xl bg-sand"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                >
                    <h2 className="font-bold text-navy">{shopContent.inCartTitle}</h2>
                    <ul className="mt-1 divide-y divide-navy/15">
                        {lines.map(({ variant, quantity }) => (
                            <li key={variant.id} className="flex items-center gap-3 py-2">
                                <span className="flex-1">{getVariantName(variant)} <span className="whitespace-nowrap">&times; {quantity}{isSoldByKg(variant) && " kg"}</span></span>
                                <span className="font-semibold text-navy">${(variant.price * quantity).toFixed(2)}</span>
                                <button type="button" aria-label={`Remove ${getVariantName(variant)}`} onClick={() => clearItemVariation(item.id, variant.id)} className="p-2 -mr-2 rounded-full text-navy hover:bg-peach transition-colors">
                                    <CloseIcon size={18} />
                                </button>
                            </li>
                        ))}
                    </ul>
                    <p className="pt-3 border-t-2 border-navy/20 flex justify-between text-lg font-bold text-navy">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </p>
                    <Link href={`/order?item=${item.id}`} className="mt-4 block py-3.5 rounded-full text-center font-bold text-white bg-toast hover:bg-navy transition-colors">
                        {shopContent.completeOrderLabel}
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default InCart;
