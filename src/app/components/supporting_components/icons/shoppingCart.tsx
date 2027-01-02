'use client'
import { motion } from "framer-motion";
import { useOrderContext } from "@/app/context/OrderContext";

export default function ShoppingCart({ onClick }: { onClick: () => void }) {
    const { orders } = useOrderContext();
    // Counts different products and sizes, not packs: a wholesale order alone can be 50 kg
    const count = Object.values<{ variations: object }>(orders).reduce((total, { variations }) => total + Object.keys(variations).length, 0);

    return (
        <button type="button" onClick={onClick} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} className="relative p-2 lg:p-2.5 rounded-full hover:bg-ink/10 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.6 13.6a2 2 0 0 0 2 1.4h8.8a2 2 0 0 0 2-1.4L23 6H6" />
            </svg>
            {count > 0 && (
                // The key replays the pop whenever the count changes
                <motion.span
                    key={count}
                    className="absolute top-0.5 right-0 min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full text-xs font-bold text-paper bg-toast"
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 14 }}
                >
                    {count}
                </motion.span>
            )}
        </button>
    );
}
