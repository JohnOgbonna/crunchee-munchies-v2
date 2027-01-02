'use client'
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { homeContent } from "../data/homeContent";

const { eyebrow, title, description, primaryLink, secondaryLink, image } = homeContent.hero;

// Each part of the text rises in just after the one before it
const textGroup = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
};
const rise = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } },
};

export default function Hero() {
    const lessMotion = useReducedMotion();
    const press = { whileHover: { scale: lessMotion ? 1 : 1.05 }, whileTap: { scale: lessMotion ? 1 : 0.95 } };

    return (
        <section className="bg-sand overflow-hidden">
            <div className="px-5 pt-10 pb-12 md:px-8 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10 max-w-[1200px] mx-auto">
                <motion.div className="md:max-w-[540px]" variants={textGroup} initial="hidden" animate="visible">
                    <motion.p variants={rise} className="text-sm font-semibold text-toast">{eyebrow}</motion.p>
                    <motion.h1 variants={textGroup} className="mt-3 font-extrabold tracking-tight text-ink text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">
                        {title.split(" ").map((word, index) => (
                            <Fragment key={index}>
                                <motion.span variants={rise} className="inline-block">{word}</motion.span>{" "}
                            </Fragment>
                        ))}
                    </motion.h1>
                    <motion.p variants={rise} className="mt-5 text-lg leading-relaxed max-w-[440px]">
                        {description}
                    </motion.p>
                    <motion.div variants={rise} className="mt-7 flex flex-wrap gap-3">
                        <motion.div {...press}>
                            <Link href={primaryLink.href} className="block px-7 py-3.5 font-bold rounded-full text-paper bg-action border-2 border-action hover:bg-action-hover transition-colors">
                                {primaryLink.label}
                            </Link>
                        </motion.div>
                        <motion.div {...press}>
                            <Link href={secondaryLink.href} className="block px-7 py-3.5 font-bold rounded-full text-ink border-2 border-ink hover:bg-action hover:text-paper transition-colors">
                                {secondaryLink.label}
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>
                <div className="relative flex-none w-[320px] h-[340px] md:w-[360px] md:h-[440px] lg:w-[460px] lg:h-[500px] flex items-center justify-center">
                    <motion.div
                        className="absolute w-[310px] h-[310px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] rounded-full bg-apricot"
                        aria-hidden="true"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.1 }}
                    />
                    {/* The bag drops in with a wobble, then floats gently */}
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0, y: -80, rotate: -12 }}
                        animate={{ opacity: 1, y: 0, rotate: 3 }}
                        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.3 }}
                    >
                        <motion.div
                            className="absolute inset-0"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 1.8 }}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                priority
                                sizes="(min-width: 1024px) 460px, 360px"
                                className="object-contain drop-shadow-xl"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
