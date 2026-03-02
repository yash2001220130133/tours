import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Snowflake, Sun, Compass } from 'lucide-react';
import TourCard from './TourCard';
import useThemeStore from '../store/themeStore';
import { getPackages } from '../api/services';
import SectionHeading from './SectionHeading';

const PopularPackages = () => {
    const [startIndex, setStartIndex] = useState(0);
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';

    const currentSeason = isWinter ? 'winter' : 'summer';

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                setLoading(true);
                const response = await getPackages(currentSeason);
                if (response.data && response.data.data) {
                    const { mapPackageToTour } = await import('../utils/mapper');
                    const mappedPackages = response.data.data.map(mapPackageToTour);
                    setPackages(mappedPackages);
                    setError(null);
                }
            } catch (err) {
                console.error('Error fetching packages:', err);
                setError('Failed to load tours');
                setPackages([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPackages();
    }, [currentSeason]);

    const itemsToShow = {
        base: 1,
        sm: 1,
        md: 2,
        lg: 3
    };

    const nextSlide = () => {
        setStartIndex(prev => (prev + 1) % packages.length);
    };

    const prevSlide = () => {
        setStartIndex(prev => (prev - 1 + packages.length) % packages.length);
    };

    // Calculate which items to show based on startIndex
    const getVisiblePackages = () => {
        if (packages.length === 0) return [];
        const result = [];
        for (let i = 0; i < Math.min(packages.length, 3); i++) {
            result.push(packages[(startIndex + i) % packages.length]);
        }
        return result;
    };

    return (
        <section className={`py-16 font-sans relative overflow-hidden transition-colors duration-700 ${isWinter ? 'bg-slate-900' : 'bg-slate-50'}`}>
            {/* Background Image with Premium Overlays */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Winter Background Image */}
                <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out h-full w-full ${isWinter ? 'opacity-60' : 'opacity-0'}`}>
                    <div
                        className="absolute inset-0 bg-fixed bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://res.cloudinary.com/df6zfllcw/image/upload/v1770458512/summerimage1_ansrh9.avif")' }}
                    />
                </div>

                {/* Summer Background Image */}
                <div className={`absolute inset-0 transition-opacity duration-1000 ease-in-out h-full w-full ${!isWinter ? 'opacity-60' : 'opacity-0'}`}>
                    <div
                        className="absolute inset-0 bg-fixed bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://res.cloudinary.com/df6zfllcw/image/upload/v1770458538/winterimage_yfvvxg.avif")' }}
                    />
                </div>

                {/* Dynamic Gradient Overlays */}
                <div className={`absolute inset-0 transition-colors duration-700 ${isWinter
                    ? 'bg-gradient-to-b from-slate-900/20 via-slate-900/20 to-slate-900/20'
                    : 'bg-gradient-to-b from-blue-300/40 via-slate-900/30 to-green-900/70'
                    }`} />
                <div className={`absolute inset-0 opacity-40 ${isWinter ? 'bg-blue-900/30' : 'bg-blue-900/5'}`} />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header Section */}
                <SectionHeading
                    tag="Discover the Best"
                    title={<>Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Tour Packages</span></>}
                    subtitle="Discover the Rockies Your Way – Wild Northern Journey designs each tour for adventure, relaxation, and unforgettable experiences."
                    align="center"
                    dark={isWinter}
                />

                <div className="relative px-4">
                    {loading ? (
                        <div className="flex justify-center items-center min-h-[350px]">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-[var(--color-primary)] opacity-20 blur-xl rounded-full animate-pulse" />
                                <div className="relative flex flex-col items-center">
                                    <div className="w-12 h-12 border-4 border-slate-200 border-t-[var(--color-primary)] rounded-full animate-spin shadow-lg" />
                                    <p className={`mt-4 font-bold tracking-widest uppercase text-[10px] ${isWinter ? 'text-white' : 'text-slate-900'}`}>
                                        Loading Wonders...
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="flex justify-center items-center min-h-[300px]">
                            <div className="bg-red-50/10 backdrop-blur-md border border-red-500/20 p-8 rounded-2xl text-center">
                                <p className="text-red-400 font-bold">{error}</p>
                                <button onClick={() => window.location.reload()} className="mt-4 text-xs font-black uppercase tracking-widest text-white bg-red-500 px-6 py-2 rounded-full">Retry</button>
                            </div>
                        </div>
                    ) : packages.length === 0 ? (
                        <div className="flex justify-center items-center min-h-[300px]">
                            <p className={isWinter ? 'text-slate-400' : 'text-gray-600'}>No tours available for this season</p>
                        </div>
                    ) : (
                        <>
                            {/* Card Container with Grid and Animation */}
                            <div className="relative group/carousel px-4">
                                <div className="overflow-hidden py-2">
                                    <motion.div
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                                        animate={{ opacity: 1 }}
                                        initial={{ opacity: 0 }}
                                    >
                                        <AnimatePresence mode="popLayout" initial={false}>
                                            {getVisiblePackages().map((tour, idx) => (
                                                <motion.div
                                                    key={`${tour._id || tour.id}-${startIndex}-${idx}`}
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, x: -20 }}
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 300,
                                                        damping: 30,
                                                        delay: idx * 0.05
                                                    }}
                                                >
                                                    <TourCard tour={tour} />
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </motion.div>
                                </div>

                                {/* Navigation Arrows */}
                                {packages.length > 3 && (
                                    <>
                                        <button
                                            onClick={prevSlide}
                                            className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300 group ring-4 ring-transparent hover:ring-[var(--color-primary)]/20"
                                            aria-label="Previous slide"
                                        >
                                            <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
                                        </button>
                                        <button
                                            onClick={nextSlide}
                                            className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300 group ring-4 ring-transparent hover:ring-[var(--color-primary)]/20"
                                            aria-label="Next slide"
                                        >
                                            <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
                                        </button>
                                    </>
                                )}

                                {/* Progress Dots */}
                                {packages.length > 3 && (
                                    <div className="flex justify-center gap-2 mt-12">
                                        {packages.map((_, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setStartIndex(idx)}
                                                className={`h-1.5 transition-all duration-500 rounded-full ${startIndex === idx
                                                    ? 'w-8 bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]'
                                                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                                                    }`}
                                                aria-label={`Go to slide ${idx + 1}`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PopularPackages;
