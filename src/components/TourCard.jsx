import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Clock, Users, Calendar, ArrowRight, Check, Tag } from 'lucide-react';

import useCurrencyStore from '../store/currencyStore';

const TourCard = ({ tour, index = 0 }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const { currency, convertPrice, getSymbol } = useCurrencyStore();

    // Handle both API and JSON data formats
    const tourId = tour._id || tour.id;
    const title = tour.name || tour.title;
    const description = tour.description || '';
    const duration = tour.formattedDuration || tour.duration || '1 Day';
    const image = tour.image || '';
    const coupon = tour.coupon;

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                delay: index * 0.1
            }
        }
    };

    const convertedPrice = convertPrice(tour.price || 100, currency);
    const symbol = getSymbol(currency);

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="group bg-white rounded-[1rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[var(--color-primary-light)] flex flex-col h-full overflow-hidden"
        >
            {/* Image Area - Compact height matching PopularPackages */}
            <div className="h-48 overflow-hidden relative">
                {!imageLoaded && (
                    <div className="absolute inset-0 bg-gray-100 animate-pulse" />
                )}
                <img
                    src={image}
                    alt={title}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageLoaded(true)}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                />

                {/* Featured Badge */}
                {tour.featured && (
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
                        <span className="text-[9px] font-black uppercase tracking-widest text-[var(--color-primary)]">Featured</span>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="p-4 flex flex-col flex-grow">
                {/* Title - Serif style matching PopularPackages */}
                <h3 className="text-xl font-bold font-serif mb-3 leading-tight min-h-[3rem] transition-colors text-[var(--color-primary)]">
                    {title}
                </h3>

                {/* Info Grid: Availability | Duration */}
                <div className="flex w-full mb-3 text-center divide-x divide-gray-100 border-b border-gray-50 pb-3">
                    <div className="w-1/2 pr-4 text-center">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">AVAILABILITY</span>
                        <span className="text-sm font-bold text-slate-800 block">{tour.season === 'winter' ? 'Winter' : tour.season === 'summer' ? 'Summer' : 'Year Round'}</span>
                        <span className="text-[10px] text-gray-400 block">{tour.season?.includes('Year') ? '' : '(Seasonal)'}</span>
                    </div>
                    <div className="w-1/2 pl-4 text-center">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">DURATION</span>
                        <span className="text-sm font-bold text-slate-800 block text-nowrap">{duration}</span>
                    </div>
                </div>

                {/* Coupon Section */}
                {coupon && (
                    <div className="mb-3 flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg p-2.5">
                        <Tag size={14} className="mt-0.5 flex-shrink-0 text-amber-600" />
                        <div className="text-[11px] text-amber-800">
                            <p className="font-semibold mb-1">Special Offer Available</p>
                            <p className="font-bold text-amber-600">Use code: <span className="font-black">{coupon}</span></p>
                        </div>
                    </div>
                )}

                {/* Promo Text */}
                {/* <div className="mb-3 flex items-start gap-2">
                    <Check size={16} className="mt-0.5 flex-shrink-0 transition-colors text-[var(--color-primary)]" />
                    <p className="text-[11px] text-gray-600 font-medium leading-relaxed">
                        Book 7+ days ahead and save 10%!
                    </p>
                </div> */}

                {/* Price Section */}
                <div className="mb-4 mt-auto">
                    <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-widest block">FROM</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[var(--color-primary)]">
                            {symbol} {convertedPrice}
                        </span>
                    </div>
                </div>

                {/* Buttons Container */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                    <Link
                        to={`/tours/${tourId}`}
                        className="uppercase text-center text-[10px] font-black tracking-widest py-3 rounded-lg text-white transition-colors bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] shadow-sm active:scale-[0.98]"
                    >
                        Book Now
                    </Link>
                    <Link
                        to={`/tours/${tourId}`}
                        className="uppercase text-center text-[10px] font-black tracking-widest py-3 rounded-lg border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-black transition-colors active:scale-[0.98]"
                    >
                        Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default TourCard;
