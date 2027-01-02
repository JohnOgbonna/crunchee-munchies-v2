import { KeyboardEvent, useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useOrderContext } from "@/app/context/OrderContext";
import { cartContent } from "@/app/data/shopContent";
import { item, itemId } from "@/app/typesAndInterfaces/orderTypes";
import CloseIcon from "../icons/close";
import CartGroup from "./cartGroup";

interface OrderPanelProps {
    isCartOpen: boolean;
    setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
    items: Record<string, item> | undefined;
}

const Panel = ({ items, onClose }: { items: OrderPanelProps["items"]; onClose: () => void }) => {
    const { orders, clearOrders } = useOrderContext();
    const panelRef = useRef<HTMLDivElement>(null);
    const ids = Object.keys(orders) as itemId[];

    useEffect(() => {
        // Stop the page behind from scrolling, and put focus back where it was afterwards
        const openedFrom = document.activeElement as HTMLElement | null;
        document.documentElement.style.overflow = "hidden";
        panelRef.current?.focus({ preventScroll: true }); // scrolling to it would skip the slide

        const handleEscape = (event: globalThis.KeyboardEvent) => event.key === "Escape" && onClose();
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.documentElement.style.overflow = "";
            document.removeEventListener("keydown", handleEscape);
            openedFrom?.focus({ preventScroll: true });
        };
    }, [onClose]);

    // Keeps the Tab key inside the cart while it's open
    const handleTab = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
        const first = controls[0];
        const last = controls[controls.length - 1];
        const atStart = document.activeElement === first || document.activeElement === panelRef.current;
        if (event.shiftKey ? atStart : document.activeElement === last) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        }
    };

    return (
        <div className="fixed inset-0 z-20 overflow-hidden">
            <motion.div
                className="absolute inset-0 bg-navy/50"
                aria-hidden="true"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            />
            <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={cartContent.title}
                tabIndex={-1}
                onKeyDown={handleTab}
                className="absolute inset-y-0 right-0 w-[92vw] max-w-[440px] flex flex-col bg-background text-slate-700 shadow-2xl outline-none"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="flex-none h-16 px-5 flex items-center justify-between bg-peach border-b border-navy/10">
                    <h2 className="text-xl font-extrabold tracking-tight text-navy">{cartContent.title}</h2>
                    <button type="button" aria-label={cartContent.closeLabel} onClick={onClose} className="p-2.5 -mr-2.5 rounded-full text-navy hover:bg-apricot transition-colors">
                        <CloseIcon size={22} />
                    </button>
                </div>

                {ids.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                        <p className="text-2xl font-extrabold tracking-tight text-navy">{cartContent.emptyTitle}</p>
                        <p className="mt-2 leading-relaxed">{cartContent.emptyDescription}</p>
                        <Link href="/shop" onClick={onClose} className="mt-6 px-7 py-3.5 rounded-full font-bold text-white bg-navy hover:bg-slate-700 transition-colors">
                            {cartContent.shopLabel}
                        </Link>
                    </div>
                ) : !items ? (
                    <p role="status" className="flex-1 flex items-center justify-center font-semibold animate-pulse">{cartContent.loadingLabel}</p>
                ) : (
                    <div className="flex-1 overflow-y-auto overscroll-contain p-4 md:p-5 space-y-4">
                        {ids.length > 1 && <p className="text-sm leading-relaxed">{cartContent.separateOrdersNote}</p>}
                        {ids.map((id) => <CartGroup key={id} id={id} item={items[id]} onClose={onClose} />)}
                        <button
                            type="button"
                            onClick={() => window.confirm(cartContent.emptyCartQuestion) && clearOrders()}
                            className="block mx-auto px-4 py-2 font-semibold text-sm underline underline-offset-4 hover:text-toast transition-colors"
                        >
                            {cartContent.emptyCartLabel}
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default function OrderPanel({ isCartOpen, setIsCartOpen, items }: OrderPanelProps) {
    const closeCart = useCallback(() => setIsCartOpen(false), [setIsCartOpen]);

    return <AnimatePresence>{isCartOpen && <Panel items={items} onClose={closeCart} />}</AnimatePresence>;
}
