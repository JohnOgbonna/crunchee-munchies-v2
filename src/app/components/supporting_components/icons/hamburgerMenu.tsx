import { forwardRef } from "react";

interface HamburgerMenuProps {
    isOpen: boolean;
    menuId: string;
    onClick: () => void;
}

const line = "absolute left-0 w-full h-0.5 rounded-full bg-current transition-all duration-300";

// Three lines that fold into an X while the menu is open
const HamburgerMenu = forwardRef<HTMLButtonElement, HamburgerMenuProps>(({ isOpen, menuId, onClick }, ref) => (
    <button ref={ref} type="button" onClick={onClick} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls={menuId} className="md:hidden p-2.5">
        <span className="relative block w-6 h-6" aria-hidden="true">
            <span className={`${line} ${isOpen ? "top-[11px] rotate-45" : "top-[5px]"}`} />
            <span className={`${line} top-[11px] ${isOpen ? "opacity-0" : ""}`} />
            <span className={`${line} ${isOpen ? "top-[11px] -rotate-45" : "top-[17px]"}`} />
        </span>
    </button>
));
HamburgerMenu.displayName = "HamburgerMenu";

export default HamburgerMenu;
