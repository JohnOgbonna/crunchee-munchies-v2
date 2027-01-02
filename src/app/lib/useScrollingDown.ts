import { useEffect, useState } from "react";

const TOP_AREA = 64; // always counts as not scrolling down this close to the top of the page
const MIN_MOVE = 8; // ignores small wobbles of a finger

// True after scrolling down the page, and false again after scrolling up
export const useScrollingDown = () => {
    const [isDown, setIsDown] = useState(false);

    useEffect(() => {
        // iPhones bounce past both ends of the page, which would look like a change of direction
        const getPosition = () => {
            const end = document.documentElement.scrollHeight - window.innerHeight;
            return Math.max(0, Math.min(window.scrollY, end));
        };

        let last = getPosition();
        const handleScroll = () => {
            const position = getPosition();
            if (Math.abs(position - last) < MIN_MOVE) return;
            setIsDown(position > last && position > TOP_AREA);
            last = position;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return isDown;
};
