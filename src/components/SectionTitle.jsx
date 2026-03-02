import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({
    subtitle,
    title,
    description,
    center = true,
    light = false,
    className = ''
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className={`mb-12 ${center ? 'text-center' : ''} ${className}`}
        >
            {/* Subtitle */}
            {subtitle && (
                <motion.p
                    variants={itemVariants}
                    className={`text-sm font-bold uppercase tracking-widest mb-3 ${light ? 'text-amber-400' : 'text-amber-500'
                        }`}
                >
                    {subtitle}
                </motion.p>
            )}

            {/* Title */}
            <motion.h2
                variants={itemVariants}
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-[#4E5A50]'
                    }`}
            >
                {title}
            </motion.h2>

            {/* Decorative Line */}
            <motion.div
                variants={itemVariants}
                className={`w-20 h-1 bg-gradient-to-r from-[#4E5A50] to-amber-500 rounded-full mb-6 ${center ? 'mx-auto' : ''
                    }`}
            />

            {/* Description */}
            {description && (
                <motion.p
                    variants={itemVariants}
                    className={`text-lg max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''
                        } ${light ? 'text-white/80' : 'text-gray-600'
                        }`}
                >
                    {description}
                </motion.p>
            )}
        </motion.div>
    );
};

export default SectionTitle;
