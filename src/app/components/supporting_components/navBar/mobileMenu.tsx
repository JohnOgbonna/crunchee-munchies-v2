import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { siteInfo } from "@/app/data/siteInfo";
import ItemImage from "../shop/itemImage";
import { isCurrent, NavLink } from "./navLink";

interface MobileMenuProps {
    id: string;
    links: NavLink[];
    pathname: string;
    showSocials: boolean;
    onClose: () => void;
}

const list = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};
const rise = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 160, damping: 20 } },
};

// Fills the screen below the bar, so the same button opens and closes it
const MobileMenu = ({ id, links, pathname, showSocials, onClose }: MobileMenuProps) => {
    useEffect(() => {
        // Stop the page behind from scrolling
        document.documentElement.style.overflow = "hidden";

        // Turning a tablet sideways can switch to the desktop links
        const desktop = window.matchMedia("(min-width: 768px)");
        desktop.addEventListener("change", onClose);

        return () => {
            document.documentElement.style.overflow = "";
            desktop.removeEventListener("change", onClose);
        };
    }, [onClose]);

    return (
        <motion.div
            id={id}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain bg-background"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
        >
            <motion.div className="min-h-full flex flex-col px-5 pt-3 pb-8" variants={list} initial="hidden" animate="visible">
                <ul className="divide-y divide-ink/15">
                    {links.map(({ href, label, products }) => {
                        const current = isCurrent(href, pathname);
                        return (
                            <motion.li key={href} variants={rise}>
                                <Link
                                    href={href}
                                    onClick={onClose}
                                    aria-current={current ? "page" : undefined}
                                    className={`flex items-center justify-between py-4 text-[1.75rem] leading-tight font-extrabold tracking-tight ${current ? "text-toast" : ""}`}
                                >
                                    {label}
                                    {current && <span className="w-2.5 h-2.5 rounded-full bg-toast" aria-hidden="true" />}
                                </Link>
                                {products.length > 0 && (
                                    <ul className="grid grid-cols-2 gap-2 pb-5">
                                        {products.map((product) => (
                                            <li key={product.id}>
                                                <Link href={`/shop/${product.id}`} onClick={onClose} className="h-full flex items-center gap-2.5 p-2.5 rounded-xl bg-sand active:bg-peach">
                                                    <span className="flex-none" aria-hidden="true">
                                                        <ItemImage item={product} sizes="44px" className="w-11 h-11 object-contain" />
                                                    </span>
                                                    <span className="text-sm font-bold leading-snug">{product.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </motion.li>
                        );
                    })}
                </ul>

                {showSocials && (
                    <motion.div variants={rise} className="mt-auto pt-8 flex gap-3">
                        <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-3 rounded-full text-paper bg-action">
                            <FaInstagram size={22} />
                        </a>
                        <a href={siteInfo.tikTok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="p-3 rounded-full text-paper bg-action">
                            <FaTiktok size={22} />
                        </a>
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
};

export default MobileMenu;
