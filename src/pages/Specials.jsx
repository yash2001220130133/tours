import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    Tag,
    CheckCircle2,
    Calendar,
    Clock,
    Percent,
    Gift,
    Rocket,
    ShieldCheck,
    ArrowRight,
    Info,
    Copy,
    Check
} from 'lucide-react';
import PageHero from '../components/PageHero';
import TourCard from '../components/TourCard';
import SectionHeading from '../components/SectionHeading';
import { getPackages } from '../api/services';
import useThemeStore from '../store/themeStore';

gsap.registerPlugin(ScrollTrigger);

const Specials = () => {
    const [discountedTours, setDiscountedTours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [copiedCode, setCopiedCode] = useState(null);
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';
    const mainRef = useRef(null);

    useEffect(() => {
        const fetchTours = async () => {
            try {
                setLoading(true);
                const currentSeason = isWinter ? 'winter' : 'summer';
                const response = await getPackages(currentSeason);
                if (response.data && response.data.data) {
                    const { mapPackageToTour } = await import('../utils/mapper');
                    const mappedTours = response.data.data.map(mapPackageToTour);
                    setDiscountedTours(mappedTours.slice(0, 3));
                }
            } catch (err) {
                console.error('Error fetching specials:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchTours();
    }, [isWinter]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.promo-card', {
                scrollTrigger: {
                    trigger: '.promos-container',
                    start: 'top 80%',
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.benefit-card', {
                scrollTrigger: {
                    trigger: '.benefits-section',
                    start: 'top 80%',
                },
                x: -40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            });
        }, mainRef);

        return () => ctx.revert();
    }, [loading]);

    const handleCopyCode = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const promoOffers = [
        {
            id: "1st",
            title: "Save 10% on Shared & Private Tours",
            description: "Book with Wild Northern Journey and enjoy 10% off select Shared and Private Tour packages.",
            validity: [
                "April 1, 2026 to April 30, 2026",
                "November 1, 2026 to March 31, 2027"
            ],
            code: "BYSON10",
            notes: "This promotion does not apply to private transfers, multi-day tours, or custom tour services.",
            icon: <Percent className="w-6 h-6" />
        },
        {
            id: "2nd",
            title: "Save 15% on Multi-Day Private Tours",
            description: "Enjoy 15% off our Multi-Day Private Tours with Wild Northern Journey.",
            validity: [
                "May 1, 2026 to May 30, 2026"
            ],
            code: "LYNX15",
            notes: "This offer is not valid on private or shared single-day tours, custom tours, or private transfer services outside advertised tour packages.",
            icon: <Gift className="w-6 h-6" />
        }
    ];

    const guidelines = [
        "Promo codes cannot be applied to tours that already have a reduced price.",
        "Multiple discounts cannot be combined — only one promotion may be used per booking.",
        "As discussed in our meeting, all tours available at discounted rates will be displayed directly within the Specials tab for easy viewing and booking."
    ];

    return (
        <div ref={mainRef} className="min-h-screen bg-white selection:bg-amber-100 selection:text-amber-900">
            <PageHero
                tag="Exclusive Offers"
                heading={
                    <>
                        Seasonal <span className="text-amber-500 italic">Specials</span>
                    </>
                }
                subheading="Unbeatable value on the Rockies' most breathtaking experiences."
                image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770458538/winterimage_yfvvxg.avif"
                Icon={Tag}
            />

            {/* Featured Special Tours */}
            <section className="py-12 bg-gray-50/50 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(var(--color-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        tag="Flash Deals"
                        title={<>Current Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Specials</span></>}
                        subtitle="Limited-time offers on our most popular seasonal adventures. Act fast to secure your spot!"
                        align="center"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {loading ? (
                            [1, 2, 3].map((n) => (
                                <div key={n} className="h-[450px] bg-white rounded-2xl animate-pulse shadow-sm border border-gray-100" />
                            ))
                        ) : (
                            discountedTours.map((tour, idx) => (
                                <motion.div
                                    key={tour.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <TourCard tour={tour} />
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Booking Benefits */}
            <section className="py-8 relative overflow-hidden benefits-section">
                <div className="absolute top-0 left-0 w-full h-full bg-[var(--color-primary)] opacity-[0.02] pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="bg-[var(--color-primary)] rounded-3xl p-6 md:p-10 text-white shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-700 -rotate-12 group-hover:rotate-0">
                            <ShieldCheck size={200} />
                        </div>
                        <div className="max-w-3xl relative z-10">
                            <SectionHeading
                                tag="Direct Advantages"
                                title={<>Direct Booking <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">Benefits</span></>}
                                align="left"
                                dark
                            />
                            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 font-medium">
                                Secure your tour directly with Wild Northern Journey for the lowest rates and the flexibility of
                                our no-hassle cancellation policy. We operate all tours ourselves — <span className="text-white font-bold">no middleman, just exceptional service.</span>
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="benefit-card flex items-center gap-4 bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                    <div className="w-10 h-10 bg-amber-400 text-[var(--color-primary)] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                                        <Percent size={20} strokeWidth={3} />
                                    </div>
                                    <span className="font-bold text-base">Lowest Rate Guaranteed</span>
                                </div>
                                <div className="benefit-card flex items-center gap-4 bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                    <div className="w-10 h-10 bg-amber-400 text-[var(--color-primary)] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                                        <Clock size={20} strokeWidth={3} />
                                    </div>
                                    <span className="font-bold text-base">Flexible Cancellation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotions Section */}
            <section className="py-16 bg-white relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <SectionHeading
                            tag="Special Promotions"
                            title={<>Active <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">Promos</span></>}
                            align="left"
                        />
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs border-l-2 border-amber-500 pl-6 py-2 max-w-xs transition-colors hover:text-gray-600">
                            Limited Time Offers & Seasonal Discounts available for checkout.
                        </p>
                    </div>

                    <div className="promos-container space-y-10">
                        {promoOffers.map((promo, index) => (
                            <div
                                key={index}
                                className="promo-card group relative"
                            >
                                <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/10 to-[var(--color-primary)]/5 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

                                <div className="relative bg-white border border-gray-100 p-8 md:p-12 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-700 flex flex-col lg:flex-row gap-8 items-center">
                                    <div className="flex-1 w-full text-left">
                                        <div className="flex items-center gap-5 mb-8">
                                            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shadow-sm">
                                                {promo.icon}
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full mb-1 inline-block">
                                                    Offer {promo.id}
                                                </span>
                                                <h3 className="text-3xl md:text-4xl font-black text-[var(--color-primary)] font-impact uppercase tracking-tight">
                                                    {promo.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <p className="text-gray-500 font-medium text-lg mb-8 leading-relaxed max-w-2xl">
                                            {promo.description}
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                            <div className="space-y-3">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2">
                                                    <Calendar size={14} className="text-amber-500" />
                                                    Travel validity:
                                                </p>
                                                <div className="space-y-3">
                                                    {promo.validity.map((v, i) => (
                                                        <div key={i} className="flex items-center gap-3 text-gray-700 font-bold bg-gray-50 px-4 py-3 rounded-xl border border-gray-100 hover:bg-white hover:border-amber-200 transition-all cursor-default group/val">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 group-hover/val:scale-125 transition-transform" />
                                                            <span className="text-xs">{v}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 bg-blue-50/40 p-6 rounded-2xl border border-blue-100/30">
                                            <Info size={20} className="text-blue-500 mt-1 flex-shrink-0" />
                                            <p className="text-sm text-blue-800 font-medium leading-relaxed italic">
                                                <span className="font-black uppercase tracking-widest text-[10px] block mb-1">Important Note</span>
                                                {promo.notes}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="lg:w-80 w-full flex flex-col justify-center items-center bg-gray-50/50 rounded-2xl p-8 border-2 border-dashed border-gray-200 group-hover:border-amber-400/50 transition-all duration-700 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                                            <Tag size={100} />
                                        </div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">Redeem Code</p>
                                        <div className="text-4xl font-black text-[var(--color-primary)] font-impact tracking-[0.1em] mb-8 bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100 select-all group-hover:scale-105 transition-transform duration-500">
                                            {promo.code}
                                        </div>
                                        <button
                                            onClick={() => handleCopyCode(promo.code)}
                                            className={`w-full font-black uppercase tracking-widest text-[10px] py-4 rounded-xl transition-all duration-300 shadow-lg active:scale-95 flex items-center justify-center gap-3 group/btn relative overflow-hidden
                          ${copiedCode === promo.code
                                                    ? 'bg-green-500 text-white'
                                                    : 'bg-[var(--color-primary)] text-white hover:bg-amber-500 hover:translate-y-[-2px]'}`}
                                        >
                                            {copiedCode === promo.code ? (
                                                <>
                                                    <Check size={18} />
                                                    Code Copied
                                                </>
                                            ) : (
                                                <>
                                                    <Copy size={16} className="group-hover/btn:rotate-12 transition-transform" />
                                                    Copy Coupon Code
                                                </>
                                            )}
                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Guidelines */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="mt-16 bg-[var(--color-primary)] rounded-2xl p-8 md:p-12 border border-white/10 relative overflow-hidden shadow-lg"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-[0.05]">
                            <Rocket size={80} className="text-white" />
                        </div>
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-10 h-10 bg-amber-400 text-[var(--color-primary)] rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/20">
                                <Rocket size={20} strokeWidth={3} />
                            </div>
                            <h3 className="text-2xl font-black text-white font-impact uppercase tracking-tight">
                                Promo Guidelines
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {guidelines.map((guide, i) => (
                                <div key={i} className="flex gap-4 group/guide">
                                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover/guide:bg-amber-400 group-hover/guide:text-[var(--color-primary)] transition-all">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <p className="text-white/80 font-medium leading-relaxed group-hover/guide:text-white transition-colors text-sm">
                                        {guide}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Specials;
