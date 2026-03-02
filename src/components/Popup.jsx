import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import bridgeImg from '../assets/popup_bridge.png';

const Popup = () => {
    const [isVisible, setIsVisible] = useState(false);
    let location;
    try {
        location = useLocation();
    } catch (error) {
        location = { pathname: '/' };
    }

    useEffect(() => {
        // Only on home page
        if (location?.pathname !== '/') return;

        // Check if already seen in this session
        const hasSeen = sessionStorage.getItem('popupShown');

        if (!hasSeen) {
            // Show after short delay
            const showTimer = setTimeout(() => {
                setIsVisible(true);
                sessionStorage.setItem('popupShown', 'true');

                // Auto hide after 5 seconds
                const hideTimer = setTimeout(() => {
                    setIsVisible(false);
                }, 5000);

                return () => clearTimeout(hideTimer);
            }, 3000);

            return () => clearTimeout(showTimer);
        }
    }, [location?.pathname]);

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                    className="fixed inset-0 z-[100] flex items-end md:items-center justify-center pointer-events-auto"
                >
                    {/* No background overlay/blur as requested, just the popup content */}

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-[90%] md:w-full overflow-hidden relative flex flex-col md:flex-row mb-8 md:mb-0 border border-gray-100"
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-3 right-3 bg-white/80 p-1 rounded-full text-[#4E5A50] hover:bg-[#4E5A50] hover:text-white transition-all duration-300 z-20 shadow-sm"
                        >
                            <X size={18} strokeWidth={2.5} />
                        </button>

                        {/* Image Section */}
                        <div className="w-full md:w-1/2 h-40 md:h-auto relative">
                            <img
                                src={bridgeImg}
                                alt="Travel Discount"
                                className="w-full h-full object-cover"
                            />
                            {/* Green Overlay for Theme Consistency */}
                            <div className="absolute inset-0 bg-[#4E5A50]/10 mix-blend-multiply" />
                        </div>

                        {/* Content Section */}
                        <div className="w-full md:w-1/2 p-5 md:p-6 flex flex-col justify-center items-center text-center bg-white">

                            <h3 className="text-[var(--color-primary)] text-xl md:text-2xl font-extrabold mb-2 leading-tight">
                                Save up to 10% Off!
                            </h3>

                            <p className="text-gray-600 text-sm mb-4 font-medium leading-relaxed">
                                Book 7 days in advance and use the discount code below to redeem.
                            </p>

                            {/* Coupon Code Box */}
                            <div className="bg-[#F2F5F3] border border-[#4E5A50]/20 px-4 py-2 rounded-lg mb-4 cursor-pointer hover:bg-[#4E5A50]/10 transition-colors">
                                <span className="font-mono text-lg font-bold text-[#4E5A50] tracking-widest">
                                    ONLINE2SAVE
                                </span>
                            </div>

                            {/* CTA Button */}
                            <Link to="/tours/shared">
                                <button
                                    onClick={handleClose}
                                    className="px-6 py-2.5 bg-[#4E5A50] hover:bg-[#3b443c] text-white font-bold 
                                text-[10px] tracking-wider uppercase rounded-lg shadow-lg shadow-[#4E5A50]/30 
                                transform hover:-translate-y-1 transition-all duration-300"
                                >
                                    Book Now
                                </button>
                            </Link>
                            <p className="mt-2 text-[9px] text-gray-400">
                                *Limited time offer. Terms apply.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Popup;