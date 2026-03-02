import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const partners = [
    { name: 'Google', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790577/trusted6_zkf0c4.png', scale: 0.9 },
    { name: 'Trip Advisor', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790578/trusted4_gaircc.png', scale: 0.9 },
    { name: 'Expedition', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790578/trusted3_jfomsz.webp', scale: 0.9 },
    { name: 'Viator', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790577/trusted5_mgwtzf.png', scale: 0.9 },

    // { name: 'Groupon', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770466080/Groupon-Emblem_r0atcv.png', scale: 1 },
    { name: 'Get Your Guide', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790577/trusted7_tmd1ti.png', scale: 1 },
    { name: 'Klook', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770466213/1680429485_lfuskk.webp', scale: 1 },
    { name: 'Expedia', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790578/trusted1_ic5c2o.png', scale: 0.9 },
    { name: 'Civitatis', src: 'https://res.cloudinary.com/df6zfllcw/image/upload/v1770790578/trusted2_mcennz.png', scale: 1 }
];

const TrustedPartners = () => {
    // Infinite scroll ke liye partners ko duplicate kiya
    const marqueePartners = [...partners, ...partners, ...partners, ...partners];

    return (
        <section className="py-24 bg-white overflow-hidden relative">
            {/* Background Decorative Gradients */}
            {/* <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[120px]" />
            </div> */}

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <SectionHeading
                    tag="Verified & Certified"
                    title={<>Officially Trusted <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Supplier Partner</span> of</>}
                    align="center"
                />
            </div>

            {/* Premium Marquee Container with Glass Effect */}
            <div className="relative w-full overflow-hidden border-y border-[var(--color-primary)]/5 bg-[#fbfdfc] py-14">

                {/* Absolute Side Fades for depth */}
                <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />

                <motion.div
                    className="flex items-center w-max"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    {marqueePartners.map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex items-center group px-2"
                        >
                            {/* Logo Container with Interactive States */}
                            <div className="flex items-center justify-center w-[200px] md:w-[280px] px-2 transition-all duration-500   group-hover:opacity-100 group-hover:scale-110">
                                <img
                                    src={partner.src}
                                    alt={`${partner.name} logo`}
                                    className="h-8 md:h-28 w-auto object-contain"
                                    style={{ transform: `scale(${partner.scale})` }}
                                />
                            </div>

                            {/* Gradient Separator */}
                            <div className="h-12 w-[1.5px] bg-gradient-to-b from-transparent via-[var(--color-primary)]/20 to-transparent mx-4" />
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Branded Accent Line */}
            <div className="max-w-xs mx-auto h-0.5 w-full bg-gradient-to-r from-transparent via-[var(--color-primary-light)]/30 to-transparent mt-12" />
        </section>
    );
};

export default TrustedPartners;