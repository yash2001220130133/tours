import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useThemeStore from '../store/themeStore';

const reviewsData = [
    {
        id: 1,
        text: "Visiting Banff with Wild Northern Journey was the highlight of our year! The tour was perfectly organized, and our guide knew the best spots at Lake Louise to avoid the crowds.",
        author: "Sarah J.",
        location: "Toronto, ON",
    },
    {
        id: 2,
        text: "The Moraine Lake sunrise tour was absolutely breathtaking. I've never seen such blue water in my life! The team made everything seamless, from pickup to drop-off. worth every penny.",
        author: "Mark D.",
        location: "New York, NY",
    },
    {
        id: 3,
        text: "We booked the Icefields Parkway adventure for our family. The kids loved the Glacier Skywalk! Friendly guides, comfortable transport, and unforgettable views.",
        author: "Emily R.",
        location: "Vancouver, BC",
    },
    {
        id: 4,
        text: "Communication was excellent. They tailored our itinerary perfectly. Seeing a bear safely from the van was a huge bonus! Highly recommended service.",
        author: "David L.",
        location: "London, UK",
    }
];

import SectionHeading from './SectionHeading';

const ClientStories = () => {
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
    };

    // Logic to show 3 cards at once
    const getVisibleReviews = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            visible.push(reviewsData[(currentIndex + i) % reviewsData.length]);
        }
        return visible;
    };

    return (
        <section className={`py-14 relative overflow-hidden transition-colors duration-1000 ${isWinter ? 'bg-slate-50' : 'bg-white'}`}>
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none transition-opacity duration-1000">
                <img
                    src={isWinter
                        ? '/Banff/51FD0365-CBFE-43FE-B6A1-E7EF729D1E88.JPG'
                        : '/Banff/51FD0365-CBFE-43FE-B6A1-E7EF729D1E88.JPG'
                    }
                    alt=""
                    className="w-full h-full object-cover grayscale brightness-125"
                />
            </div>

            {/* Background Gradients Restored */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
                <div className="absolute top-40 -left-20 w-[500px] h-[500px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <SectionHeading
                    tag="Testimonials"
                    title={<>Real Stories from <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Real Clients</span></>}
                    align="center"
                />

                <div className="relative flex items-center px-4 lg:px-12">
                    {/* Left Navigation */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 z-30 p-2 text-gray-300 hover:text-[var(--color-primary)] transition-all"
                    >
                        <ChevronLeft size={48} strokeWidth={1} />
                    </button>

                    {/* Cards Container */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {getVisibleReviews().map((review) => (
                                <motion.div
                                    key={`${review.id}-${currentIndex}`}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    className="bg-white rounded-[2rem] p-10 flex flex-col items-center text-center shadow-[0_15px_50px_-15px_rgba(0,0,0,0.08)] border border-[var(--color-primary)]/5 h-full relative"
                                >
                                    {/* NEW SOLID QUOTE ICON (Matching your image) */}
                                    <div className="mb-8 text-[#1a2b49] opacity-90">
                                        <svg width="55" height="40" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H13.017V5H21.017V15C21.017 17.7614 18.7784 20 16.017 20H14.017V21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H4.017V5H12.017V15C12.017 17.7614 9.77858 20 7.017 20H5.017V21Z" />
                                        </svg>
                                    </div>

                                    {/* Text with Primary Color Hover */}
                                    <p className="text-gray-600 text-[15px] leading-relaxed font-medium mb-10 flex-grow italic group-hover:text-[var(--color-primary)] transition-colors">
                                        "{review.text}"
                                    </p>

                                    {/* Author Info with Gradient Touch */}
                                    <div className="mt-auto">
                                        <h4 className="font-extrabold text-lg text-[var(--color-primary)]">
                                            {review.author}
                                        </h4>
                                        <p className="text-[var(--color-primary-light)] font-bold italic text-[11px] tracking-widest uppercase mt-1">
                                            {review.location}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Right Navigation */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 z-30 p-2 text-gray-300 hover:text-[var(--color-primary)] transition-all"
                    >
                        <ChevronRight size={48} strokeWidth={1} />
                    </button>
                </div>

                {/* Gradient Dots Navigation */}
                <div className="flex justify-center items-center gap-3 mt-14">
                    {reviewsData.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`transition-all duration-500 rounded-full ${currentIndex === index
                                ? "w-10 h-2 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-sm"
                                : "w-2 h-2 bg-gray-200 hover:bg-gray-300"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientStories;