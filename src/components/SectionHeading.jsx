import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({
    tag,
    title,
    subtitle,
    align = 'left',
    dark = false,
    fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
    }
}) => {
    const isCenter = align === 'center';

    return (
        <motion.div
            {...fadeInUp}
            className={`flex flex-col ${isCenter ? 'items-center text-center' : 'items-start text-left'} mb-12`}
        >
            {tag && (
                <div className={`inline-flex items-center gap-3 mb-4`}>
                    {!isCenter && <div className="w-12 h-[2px] bg-[var(--color-primary-light)]" />}
                    {isCenter && <div className="w-6 h-[2px] bg-[var(--color-primary-light)]" />}
                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${dark ? 'text-white/60' : 'text-[var(--color-primary)]'}`}>
                        {tag}
                    </span>
                    {isCenter && <div className="w-6 h-[2px] bg-[var(--color-primary-light)]" />}
                </div>
            )}

            <h2 className={`text-4xl md:text-5xl font-semibold leading-[1.05]  ${dark ? 'text-white' : 'text-[var(--color-primary)]'}`}>
                {title}
            </h2>

            {subtitle && (
                <p className={`mt-6 text-lg leading-relaxed font-medium max-w-3xl ${dark ? 'text-white/70' : 'text-gray-500'}`}>
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};

export default SectionHeading;
