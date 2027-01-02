export const delayedFadeInAnimationVariants = {
    initial: {
        opacity: 0,
        y: 100,
    },
    animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: .3 + (0.05 * index),
            duration: .7,
            type: "spring",
            stiffness: 90
        }
    })
}

interface SlideInOptions {
    x?: number; // where it starts: negative is from the left, positive from the right
    delay?: number;
    once?: boolean; // true plays it only the first time it's scrolled into view
}

// Slides an element in and fades it up. Use as <motion.div {...slideIn()}>
export const slideIn = ({ x = -155, delay = 0.7, once = false }: SlideInOptions = {}) => ({
    variants: {
        hidden: { opacity: 0.01, x },
        visible: { opacity: 1, x: 0 },
    },
    initial: "hidden",
    whileInView: "visible",
    viewport: { once },
    transition: {
        delay,
        x: { type: "spring", stiffness: 30 },
        opacity: { duration: 0.8, delay: 0.2, ease: "easeInOut" },
    },
} as const);
