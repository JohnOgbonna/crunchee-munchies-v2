"use client";

import { FocusEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navSections, adminNavSections } from "@/app/data/structures";
import { siteInfo } from "@/app/data/siteInfo";
import { getCachedItems } from "@/app/lib/fetchItems";
import { useScrollingDown } from "@/app/lib/useScrollingDown";
import { item } from "@/app/typesAndInterfaces/orderTypes";
import ShoppingCart from "../../supporting_components/icons/shoppingCart";
import HamburgerMenu from "../../supporting_components/icons/hamburgerMenu";
import DesktopLinks from "../../supporting_components/navBar/desktopLinks";
import MobileMenu from "../../supporting_components/navBar/mobileMenu";
import ThemeToggle from "../../supporting_components/navBar/themeToggle";
import OrderPanel from "../../supporting_components/shop/orderPanel";

const MENU_ID = "mobile-menu";

function NavbarComponent({ pathname }: { pathname: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [items, setItems] = useState<Record<string, item> | undefined>(undefined);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const isAdminPath = pathname.startsWith("/admin");
    const isHidden = useScrollingDown() && !isOpen && !isCartOpen;

    useEffect(() => {
        if (isAdminPath) return;
        getCachedItems()
            .then(setItems)
            .catch((error) => console.error("Failed to fetch items for navbar:", error));
    }, [isAdminPath]);

    const products = useMemo(
        () => Object.values(items ?? {}).sort((a, b) => (a.listOrder ?? Infinity) - (b.listOrder ?? Infinity)),
        [items]
    );

    // The login page has nowhere to go until someone signs in
    const sections: Record<string, string> = pathname === "/admin" ? {} : isAdminPath ? adminNavSections : navSections;
    const links = Object.entries(sections).map(([key, label]) => ({
        href: isAdminPath ? `/admin/${key}` : `/${key}`,
        label,
        products: key === "shop" ? products : [],
    }));

    const closeMenu = useCallback(() => setIsOpen(false), []);

    // Listens on the whole page because Safari doesn't focus a button when it's clicked
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            closeMenu();
            menuButtonRef.current?.focus();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, closeMenu]);

    // Tabbing past the end of the menu closes it, so focus never lands on the page hidden behind
    const handleBlur = (event: FocusEvent<HTMLElement>) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
    };

    // The bar hides by changing "top", because a transform would trap the full-screen menu and cart
    // inside it. Tabbing to a link brings it back.
    return (
        <header className={`sticky z-20 text-ink transition-[top] duration-300 motion-reduce:transition-none [&:has(:focus-visible)]:top-0 ${isHidden ? "-top-[66px]" : "top-0"}`} onBlur={handleBlur}>
            <nav aria-label="Main" className="relative z-10 bg-peach border-b border-ink/10">
                <div className="h-16 px-5 md:px-8 max-w-[1200px] mx-auto flex items-center justify-between gap-2 lg:gap-4">
                    <Link
                        href={isAdminPath ? "/admin" : "/"}
                        onClick={closeMenu}
                        className="text-xl [@media(max-width:359px)]:text-[.95rem] lg:text-[1.4rem] font-extrabold tracking-tight whitespace-nowrap hover:text-toast transition-colors"
                    >
                        {isAdminPath ? "Admin" : siteInfo.name}
                    </Link>
                    <div className="flex items-center md:gap-1 lg:gap-3 -mr-2 lg:mr-0">
                        <DesktopLinks links={links} pathname={pathname} />
                        <ThemeToggle />
                        {!isAdminPath && (
                            <ShoppingCart onClick={() => {
                                closeMenu();
                                setIsCartOpen(true);
                            }} />
                        )}
                        {links.length > 0 && <HamburgerMenu ref={menuButtonRef} isOpen={isOpen} menuId={MENU_ID} onClick={() => setIsOpen(!isOpen)} />}
                    </div>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && <MobileMenu id={MENU_ID} links={links} pathname={pathname} showSocials={!isAdminPath} onClose={closeMenu} />}
            </AnimatePresence>

            {!isAdminPath && (
                <OrderPanel isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} items={items} />
            )}
        </header>
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const isCheckingOrder = pathname.startsWith("/orders");
    return !isCheckingOrder && <NavbarComponent pathname={pathname} />;
}
