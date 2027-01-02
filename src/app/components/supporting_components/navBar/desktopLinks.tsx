import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { getPriceLabel } from "@/app/lib/itemPrice";
import ItemImage from "../shop/itemImage";
import { isCurrent, NavLink } from "./navLink";

interface DesktopLinksProps {
    links: NavLink[];
    pathname: string;
}

const DesktopLinks = ({ links, pathname }: DesktopLinksProps) => (
    <ul className="hidden md:flex items-center">
        {links.map((link) => (
            <DesktopLink key={link.href} link={link} current={isCurrent(link.href, pathname)} />
        ))}
    </ul>
);

const DesktopLink = ({ link, current }: { link: NavLink; current: boolean }) => {
    const { href, label, products } = link;
    const [isOpen, setIsOpen] = useState(false);
    const hasProducts = products.length > 0;
    const close = () => setIsOpen(false);

    return (
        <li
            className="relative flex items-center"
            // Mouse only: on a touch screen a tap would open the list here and the button would close it again
            onPointerEnter={(event) => event.pointerType === "mouse" && setIsOpen(true)}
            onPointerLeave={(event) => event.pointerType === "mouse" && close()}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
            onKeyDown={(event) => event.key === "Escape" && close()}
        >
            <Link
                href={href}
                onClick={close}
                aria-current={current ? "page" : undefined}
                className={`relative py-5 font-semibold whitespace-nowrap text-[.95rem] lg:text-base hover:text-toast transition-colors ${hasProducts ? "pl-2 lg:pl-4 pr-0.5 lg:pr-1" : "px-2 lg:px-4"}`}
            >
                <span className="relative">
                    {label}
                    {/* The line slides to whichever page is open */}
                    {current && <motion.span layoutId="current-page" className="absolute inset-x-0 -bottom-1.5 h-[3px] rounded-full bg-toast" />}
                </span>
            </Link>

            {hasProducts && (
                <button type="button" aria-label="Show products" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="p-1.5 mr-1 rounded-full hover:text-toast">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                        className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
            )}

            <AnimatePresence>
                {hasProducts && isOpen && (
                    <motion.ul
                        className="absolute left-0 top-full w-[320px] p-2 rounded-2xl border border-ink/10 bg-background shadow-xl"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                    >
                        {products.map((product) => (
                            <li key={product.id}>
                                <Link href={`/shop/${product.id}`} onClick={close} className="flex items-center gap-3 p-2 rounded-xl hover:bg-sand transition-colors">
                                    <span className="flex-none" aria-hidden="true">
                                        <ItemImage item={product} sizes="56px" className="w-14 h-14 object-contain" />
                                    </span>
                                    <span>
                                        <span className="block font-bold leading-snug">{product.name}</span>
                                        <span className="block text-sm text-copy">{getPriceLabel(product)}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </li>
    );
};

export default DesktopLinks;
