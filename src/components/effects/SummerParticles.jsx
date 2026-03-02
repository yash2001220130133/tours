import React, { useEffect, useState } from 'react';
import useThemeStore from '../../store/themeStore';
import { motion } from 'framer-motion';

const SummerParticles = () => {
    const { theme } = useThemeStore();
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (theme !== 'summer' || isMobile) return null;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-1" aria-hidden="true">
            {/* Styles for slow ray rotation */}
            <style>
                {`
                    @keyframes rayRotate {
                        0% { transform: rotate(0deg) scale(1.5); }
                        50% { transform: rotate(2deg) scale(1.6); }
                        100% { transform: rotate(0deg) scale(1.5); }
                    }
                `}
            </style>

            {/* Sun Rays - Diagonal Spread */}
            <div
                className="absolute inset-[-50%] origin-top-right mix-blend-screen"
                style={{
                    background: `
                        repeating-conic-gradient(
                            from 0deg at 100% 0%,
                            transparent 0deg,
                            transparent 10deg,
                            rgba(255, 215, 0, 0.1) 15deg,
                            rgba(255, 165, 0, 0.05) 20deg,
                            transparent 25deg
                        )
                    `,
                    animation: 'rayRotate 20s ease-in-out infinite alternate',
                    opacity: 0.6
                }}
            />

            {/* Sun Core Glow (Top Right) */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute -top-24 -right-24 w-96 h-96 rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(255,200,50,0.4) 0%, rgba(255,140,0,0.1) 40%, transparent 70%)',
                    filter: 'blur(40px)',
                }}
            />

            {/* Intense Center Core */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 2, delay: 0.5 }}
                className="absolute -top-12 -right-12 w-48 h-48 bg-amber-200 rounded-full blur-[50px] mix-blend-screen"
            />

            {/* Diagonal Lens Flare / Light Leak Gradient */}
            <div
                className="absolute inset-0 bg-gradient-to-bl from-amber-500/10 via-transparent to-transparent opacity-50"
            />
        </div>
    );
};

export default SummerParticles;
