import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useCurrencyStore from '../store/currencyStore';
import {
    Clock,
    Users,
    Star,
    ArrowRight,
    Calendar,
    MapPin,
    Zap
} from 'lucide-react';

const ModernTourCard = ({ tour, index = 0, isLarge = false }) => {
    const { currency, convertPrice, getSymbol } = useCurrencyStore();

    const tourId = tour._id || tour.id;
    const title = tour.name || tour.title;
    const image = tour.image || '';
    const convertedPrice = convertPrice(tour.price || 100, currency);
    const symbol = getSymbol(currency);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.05, ease: [0.21, 1.11, 0.81, 0.99] }}
            className={`group relative overflow-hidden rounded-2xl shadow-2xl h-[450px] md:h-[500px] w-full border border-white/20`}
        >
            {/* Background Image with Zoom & Pan Effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 group-hover:rotate-1"
                />

                {/* Advanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-[var(--color-primary)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Float Badges - Premium Style */}
            <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-20">
                <div className="flex flex-col gap-2">
                    {tour.featured && (
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            className="bg-[var(--color-accent)] text-[var(--color-primary-dark)] px-3 py-1 rounded-full flex items-center gap-2 shadow-lg"
                        >
                            <Zap size={10} fill="currentColor" />
                            <span className="text-[10px] font-black uppercase tracking-wider">Top Rated</span>
                        </motion.div>
                    )}
                    {tour.category && (
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full w-fit">
                            <p className="text-white/90 text-[9px] font-bold uppercase tracking-widest">{tour.category}</p>
                        </div>
                    )}
                </div>

                {/* {tour.rating && (
                    <div className="bg-black/30 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-xl flex items-center gap-1.5 shadow-xl">
                        <Star size={12} className="text-[var(--color-accent)] fill-[var(--color-accent)]" />
                        <span className="text-white font-black text-sm">{tour.rating}</span>
                    </div>
                )} */}
            </div>

            {/* Content Container */}
            <div className="relative z-10 h-full w-full flex flex-col justify-end p-6 md:p-8">

                {/* Info Pills - Visible always but animated on hover */}
                <div className="flex gap-3 mb-3 overflow-hidden">
                    <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-wider bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10">
                        <Clock size={14} className="text-[var(--color-accent)]" />
                        {tour.duration || 'Full Day'}
                    </div>
                    {/* <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-wider bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10">
                        <Users size={14} className="text-[var(--color-accent)]" />
                        {tour.maxParticipants || 'Small Group'}
                    </div> */}
                </div>

                <div className="space-y-3">
                    {/* Title Section */}
                    <div className="max-w-4xl">
                        <Link to={`/tours/${tourId}`}>
                            <h3
                                className={`text-4xl ${isLarge ? 'md:text-5xl' : ''} text-white font-black  leading-[0.95]  uppercase drop-shadow-2xl line-clamp-2 hover:text-[var(--color-accent)] transition-colors duration-300`}
                                style={{ fontFamily: "'Impact', 'Charcoal', sans-serif" }}
                            >
                                {title}
                            </h3>
                        </Link>

                        {isLarge && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-white/70 text-sm mt-2 font-medium leading-relaxed hidden md:line-clamp-2 max-w-2xl"
                            >
                                {tour.description || "Embark on an unforgettable journey through the heart of the Canadian Rockies with our expert guides."}
                            </motion.p>
                        )}
                    </div>

                    {/* Footer Section */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-3 border-t border-white/10">
                        <div className="flex flex-col items-start w-full md:w-auto">
                            <span className="text-white/50 text-[10px] font-black uppercase tracking-[0.3em] mb-0.5">Starting from</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-[var(--color-accent)] font-black text-3xl md:text-4xl" style={{ fontFamily: "'Impact', sans-serif" }}>
                                    {symbol}{convertedPrice}
                                </span>
                                {/* <span className="text-white/40 text-[11px] font-bold uppercase tracking-tighter">{currency} / PER</span> */}
                            </div>
                        </div>

                        <Link
                            to={`/tours/${tourId}`}
                            className="w-full md:w-auto group/btn bg-white hover:bg-[var(--color-accent)] text-[var(--color-primary-dark)] hover:text-white font-black uppercase tracking-[0.2em] text-[10px] px-8 md:px-10 py-4 rounded-xl shadow-2xl transition-all duration-500 flex items-center justify-center gap-3 active:scale-95"
                        >
                            Explore Tour
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[var(--color-accent)]/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-[var(--color-accent)]/30 transition-colors duration-700" />
        </motion.div>
    );
};

export default ModernTourCard;

