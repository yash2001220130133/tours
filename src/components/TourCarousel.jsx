import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TourCard from './TourCard';

const TourCarousel = ({ tours, autoScrollInterval = 4000 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [cardsPerView, setCardsPerView] = useState(3);
    const carouselRef = useRef(null);
    const intervalRef = useRef(null);

    // Calculate cards per view based on screen width
    useEffect(() => {
        const updateCardsPerView = () => {
            if (window.innerWidth < 640) {
                setCardsPerView(1);
            } else if (window.innerWidth < 1024) {
                setCardsPerView(2);
            } else {
                setCardsPerView(3);
            }
        };

        updateCardsPerView();
        window.addEventListener('resize', updateCardsPerView);
        return () => window.removeEventListener('resize', updateCardsPerView);
    }, []);

    const maxIndex = Math.max(0, tours.length - cardsPerView);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, [maxIndex]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }, [maxIndex]);

    // Auto-scroll functionality
    useEffect(() => {
        if (!isPaused && tours.length > cardsPerView) {
            intervalRef.current = setInterval(nextSlide, autoScrollInterval);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPaused, nextSlide, autoScrollInterval, tours.length, cardsPerView]);

    // Calculate the translation percentage
    const getTranslateX = () => {
        const cardWidthPercent = 100 / cardsPerView;
        return -(currentIndex * cardWidthPercent);
    };

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Carousel Container */}
            <div className="overflow-hidden" ref={carouselRef}>
                <motion.div
                    className="flex"
                    animate={{ x: `${getTranslateX()}%` }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        duration: 0.5
                    }}
                >
                    {tours.map((tour, index) => (
                        <div
                            key={tour.id}
                            className="flex-shrink-0 px-3"
                            style={{ width: `${100 / cardsPerView}%` }}
                        >
                            <TourCard tour={tour} index={index} />
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Navigation Arrows */}
            {tours.length > cardsPerView && (
                <>
                    {/* Left Arrow */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-6 
                            w-12 h-12 rounded-full bg-[var(--color-primary)] text-white shadow-lg border border-[var(--color-primary)]
                            flex items-center justify-center z-10
                            hover:bg-[var(--color-primary-dark)] hover:border-[var(--color-primary-dark)] hover:shadow-xl
                            transition-all duration-300 group"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
                    </button>

                    {/* Right Arrow */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-6 
                            w-12 h-12 rounded-full bg-[var(--color-primary)] text-white shadow-lg border border-[var(--color-primary)]
                            flex items-center justify-center z-10
                            hover:bg-[var(--color-primary-dark)] hover:border-[var(--color-primary-dark)] hover:shadow-xl
                            transition-all duration-300 group"
                        aria-label="Next slide"
                    >
                        <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
                    </button>
                </>
            )}

            {/* Dot Indicators */}
            {tours.length > cardsPerView && (
                <div className="flex justify-center gap-2 mt-8">
                    {Array.from({ length: maxIndex + 1 }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 
                                ${i === currentIndex
                                    ? 'bg-[var(--color-primary)] w-8'
                                    : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            )}

            {/* Auto-scroll indicator */}
            {!isPaused && tours.length > cardsPerView && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-2">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <motion.div
                            className="w-1 h-1 rounded-full bg-amber-500"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default TourCarousel;
