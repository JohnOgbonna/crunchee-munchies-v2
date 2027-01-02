'use client'
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

// Wraps the whole site, in layout.tsx. For visitors whose device asks for less motion, things fade
// in without moving. globals.css does the same for animations made with CSS classes.
export const MotionSettings = ({ children }: { children: ReactNode }) => (
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

interface RevealProps {
    children: ReactNode;
    className?: string;
    as?: "div" | "li";
    x?: number; // where it starts: negative is from the left, positive from the right
    y?: number; // positive starts lower down
    order?: number; // position in a group: later ones arrive slightly after
    lift?: boolean; // rises on hover and presses in on tap
}

// Brings its contents in the first time they're scrolled into view
const Reveal = ({ children, className, as = "div", x = 0, y = 0, order = 0, lift = false }: RevealProps) => {
    const Tag = as === "li" ? motion.li : motion.div;
    const lessMotion = useReducedMotion();

    return (
        <Tag
            className={className}
            initial={{ opacity: 0, x, y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 70, damping: 16, delay: order * 0.1 }}
        >
            {lift ? (
                <motion.div
                    className="h-full"
                    whileHover={{ y: lessMotion ? 0 : -6 }}
                    whileTap={{ scale: lessMotion ? 1 : 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {children}
                </motion.div>
            ) : children}
        </Tag>
    );
};

export default Reveal;
