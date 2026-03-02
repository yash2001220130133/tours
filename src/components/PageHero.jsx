"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mountain } from "lucide-react";

const PageHero = ({
    heading = "",
    subheading,
    tag,
    image,
    Icon = Mountain,
    className = ""
}) => {
    const { scrollY } = useScroll();

    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const truncate = (text, limit) => {
        if (!text || typeof text !== 'string') return text;
        return text.length > limit ? text.substring(0, limit).trim() + "..." : text;
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    };

    const truncatedHeading = typeof heading === 'string' ? truncate(heading, 50) : heading;
    const truncatedSubheading = typeof subheading === 'string' ? truncate(subheading, 160) : subheading;

    return (
        <section className={`relative w-full h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0a0a0a] ${className}`}>

            <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
                <img
                    src={image || "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459239/aboutusbanner_vhtaax.avif"}
                    alt="Hero Background"
                    className="w-full h-full object-cover scale-110"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#fbfdfc]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
            </motion.div>

            <motion.div
                style={{ opacity }}
                className="relative z-10 max-w-7xl mx-auto px-6 text-center"
            >
                {tag && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-10 shadow-2xl"
                    >
                        {Icon && <Icon className="w-3.5 h-3.5 text-[#fe4c1c]" />}
                        {tag}
                    </motion.div>
                )}

                <motion.h1
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: 0.2 }}
                    className="text-6xl md:text-7xl lg:text-8xl font-impact tracking-tight text-white leading-[0.9] mb-8 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                >
                    {typeof truncatedHeading === 'string' ? (
                        truncatedHeading.split(' ').map((word, i) => (
                            <span key={i} className="inline-block mr-[0.2em] last:mr-0">
                                {word}
                            </span>
                        ))
                    ) : (
                        truncatedHeading
                    )}
                </motion.h1>

                {truncatedSubheading && (
                    <motion.p
                        {...fadeInUp}
                        transition={{ ...fadeInUp.transition, delay: 0.4 }}
                        className="text-lg md:text-lg text-white/80 font-medium max-w-2xl mx-auto mb-16 leading-relaxed drop-shadow-lg"
                    >
                        {truncatedSubheading}
                    </motion.p>
                )}

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
                >
                    <span className="text-white/30 text-[10px] uppercase tracking-[0.5em] rotate-90 origin-left translate-x-3 mb-10">Scroll</span>
                    <div className="h-24 w-[1px] bg-gradient-to-b from-[#fe4c1c] via-white/20 to-transparent" />
                </motion.div>
            </motion.div>

            <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#fe4c1c]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </section>
    );
};

export default PageHero;