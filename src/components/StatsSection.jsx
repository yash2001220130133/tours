import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Trees, Users, UserCheck, MapPin, ArrowRight } from 'lucide-react';
import useThemeStore from '../store/themeStore';
import { Link } from 'react-router-dom';

import SectionHeading from './SectionHeading';

const StatsSection = () => {
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax effects for the columns
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
    const y2 = useTransform(scrollYProgress, [0, 1], [40, 0]);

    const stats = [
        { icon: Trees, number: '5', label: 'National Parks', suffix: '' },
        { icon: Users, number: '10', label: 'Happy Customers', suffix: 'k+' },
        { icon: UserCheck, number: '10', label: 'Expert Guides', suffix: '+' },
        { icon: MapPin, number: '25', label: 'Destinations', suffix: '+' },
    ];

    return (
        <section ref={containerRef} className="relative min-h-[90vh] flex items-center py-24 overflow-hidden">
            {/* Backgrounds */}
            <div className="absolute inset-0 z-0 h-full w-full">
                {/* Winter Background Image */}
                <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out h-full w-full ${isWinter ? 'opacity-100' : 'opacity-0'}`}>
                    <div
                        className="absolute inset-0  bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://res.cloudinary.com/df6zfllcw/image/upload/v1770458538/winterimage_yfvvxg.avif")' }}
                    />
                </div>

                {/* Summer Background Image */}
                <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out h-full w-full ${!isWinter ? 'opacity-100' : 'opacity-0'}`}>
                    <div
                        className="absolute inset-0  bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://res.cloudinary.com/df6zfllcw/image/upload/v1770458512/summerimage1_ansrh9.avif")' }}
                    />
                </div>

                {/* Unified Overlay (Uses CSS Variables) */}
                <div className="absolute inset-0 bg-[#3d463e]/90 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#3d463e] via-transparent to-[#a9d08e]/40" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-20 items-center">

                {/* Left Side: Typography */}
                <div className="text-left relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <SectionHeading
                            tag="Why Choose Us"
                            title={<>Experience <br /> The <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">Extraordinary</span></>}
                            subtitle="Our exclusive packages include Lake Louise, Moraine Lake, Icefields Parkway & more — designed to give you the ultimate Canadian Rockies experience."
                            align="left"
                            dark
                        />
                        <Link to="/tours/shared">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group flex items-center gap-3 px-8 py-4 rounded-full backdrop-blur-md border border-white/20 text-white font-bold tracking-wide transition-all duration-300 shadow-xl bg-white/10 hover:bg-[var(--color-primary)]/20 hover:border-[var(--color-primary-light)]/50 hover:shadow-[var(--color-primary)]/20"
                            >
                                <span>Start Your Journey</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>

                {/* Right Side: Crystal Cards Grid */}
                <div className="grid grid-cols-2 gap-5 md:gap-8 relative perspective-1000">
                    {/* Decorative Gradients */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full blur-[120px] -z-10 opacity-40 bg-[var(--color-primary)] transition-colors duration-500" />

                    {/* Column 1 - Moves Up */}
                    <motion.div style={{ y: y1 }} className="flex flex-col gap-5 md:gap-8 mt-12 lg:mt-0">
                        {stats.slice(0, 2).map((stat, i) => (
                            <CrystalCard key={i} stat={stat} isWinter={isWinter} index={i} />
                        ))}
                    </motion.div>

                    {/* Column 2 - Moves Down (Offset) */}
                    <motion.div style={{ y: y2 }} className="flex flex-col gap-5 md:gap-8 -mt-12 lg:-mt-24">
                        {stats.slice(2, 4).map((stat, i) => (
                            <CrystalCard key={i + 2} stat={stat} isWinter={isWinter} index={i + 2} />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const CrystalCard = ({ stat, isWinter, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 group overflow-hidden bg-gradient-to-b from-white/10 to-white/5 border-white/10 hover:border-[var(--color-primary-light)]/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
        >
            {/* Shimmer Effect on Hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />

            {/* Inner Content */}
            <div className="relative z-10 flex flex-col items-center text-center">

                {/* Floating Icon */}
                <div className="mb-4 p-3 rounded-2xl transition-all duration-300 group-hover:-translate-y-2 bg-[var(--color-primary-light)]/20 text-[var(--color-primary-light)]">
                    <stat.icon size={32} strokeWidth={1.5} />
                </div>

                {/* Massive Number */}
                <h3 className="text-6xl font-black mb-2 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-[var(--color-primary-light)] transition-all duration-500">
                    {stat.number}
                    <span className="text-4xl align-top ml-1 opacity-80">{stat.suffix}</span>
                </h3>

                {/* Label */}
                <p className="font-semibold text-sm uppercase tracking-widest transition-colors duration-300 text-[var(--color-primary-light)]/60 group-hover:text-[var(--color-primary-light)]">
                    {stat.label}
                </p>

            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 blur-[40px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none bg-[var(--color-primary-light)]" />
        </motion.div>
    );
};

export default StatsSection;