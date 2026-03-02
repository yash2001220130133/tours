"use client";
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Car,
    ShieldCheck,
    Clock,
    Users,
    MapPin,
    Calendar,
    CheckCircle2,
    Compass,
    Mountain,
    Plane,
    Map,
    Leaf,
    ArrowRight,
    ChevronRight,
    Check as LucideCheck,
    X
} from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import useThemeStore from "../store/themeStore";
import TransferBookingModal from "../components/TransferBookingModal";

import privateTransfers from "../data/privateTransfers.json";

const PrivateTransfer = () => {
    const { slug } = useParams();
    const { theme } = useThemeStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDirection, setSelectedDirection] = useState("");

    // Theme-based color mapping
    const themeColors = {
        summer: {
            sidebar: "bg-[#2D3A30]", // Deep forest green
            priceTag: "bg-[#2D3A30]/90",
            button: "bg-[#4E5A50]",  // Summer green
            buttonHover: "hover:bg-[#3D463E]",
            accent: "text-green-400", // Light green accent
            secondaryButton: "bg-[#2D3A30]",
            secondaryButtonHover: "hover:bg-[#1D2A20]"
        },
        winter: {
            sidebar: "bg-[#432A0E]", // Deep amber/brown
            priceTag: "bg-[#432A0E]/90",
            button: "bg-[#D97706]",  // Winter orange
            buttonHover: "hover:bg-[#B45309]",
            accent: "text-amber-400", // Orange accent
            secondaryButton: "bg-[#D97706]",
            secondaryButtonHover: "hover:bg-[#B45309]"
        }
    };

    const colors = theme === 'summer' ? themeColors.summer : themeColors.winter;

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
    };

    const allTransfers = privateTransfers?.transfers || [];
    const transfersData = allTransfers.reduce((acc, transfer) => {
        acc[transfer.slug] = transfer;
        return acc;
    }, {});

    const currentTransfer = slug ? transfersData[slug] : null;

    const routes = allTransfers.map(transfer => ({
        name: transfer.title,
        slug: transfer.slug,
        image: transfer.heroImage
    }));

    const whyChoose = [
        {
            title: "Elevated Comfort",
            desc: "Private shuttle travel from Calgary offers an elevated level of comfort, flexibility, and efficiency. Unlike public transportation, you choose your departure time and enjoy a direct, uninterrupted journey.",
            icon: Car
        },
        {
            title: "Reliable Experience",
            desc: "Relax in spacious, meticulously maintained vehicles while traveling the most efficient routes to destinations such as Banff, Lake Louise, Jasper, Golden, Panorama, and Revelstoke. This ensures a smooth, timely, and enjoyable experience.",
            icon: Clock
        },
        {
            title: "Safety First",
            desc: "Safety is paramount. Our professional drivers are highly experienced and knowledgeable about local routes, weather conditions, and mountain driving, ensuring peace of mind from pickup to arrival.",
            icon: ShieldCheck
        },
        {
            title: "Responsible Travel",
            desc: "Private shuttle services are also a responsible travel choice, helping reduce environmental impact by minimizing the number of individual vehicles on the road.",
            icon: Leaf
        }
    ];

    const features = [
        "Luxury, well-maintained vehicles with modern amenities",
        "Flexible pick-up locations including hotels, airports, and private residences",
        "Ideal for families, friends, and corporate groups (up to 12 passengers)",
        "Access to top destinations including Banff, Lake Louise, Jasper, Golden, Panorama, Sunshine Village, and Revelstoke",
        "Convenient round-trip services back to Calgary",
        "Simple booking via phone, email, or website"
    ];

    const destinations = ["Banff", "Calgary", "Canmore", "Drumheller", "Edmonton", "Golden", "Invermere", "Jasper", "Kananaskis", "Lake Louise", "Panorama", "Revelstoke", "Radium"];

    const handleBookClick = (directionName) => {
        setSelectedDirection(directionName);
        setIsModalOpen(true);
    };

    if (currentTransfer) {
        return (
            <div className="min-h-screen bg-white">
                {/* Dynamic Route Detail View (Split Hero) */}
                <section className="flex flex-col lg:flex-row min-h-[90vh]">
                    {/* Left Side: Image & Price */}
                    <div className="relative lg:w-[55%] h-[50vh] lg:h-auto overflow-hidden">
                        <img
                            src={currentTransfer.heroImage}
                            alt={currentTransfer.title}
                            className="w-full h-full object-cover"
                        />
                        <div className={`absolute bottom-10 left-10 ${colors.priceTag} backdrop-blur-md px-6 py-3 rounded-lg border border-white/10 shadow-2xl transition-colors duration-500`}>
                            <p className="text-white text-xl font-black">From CAD ${currentTransfer.price}</p>
                        </div>
                    </div>

                    {/* Right Side: Content (Navy Blue) */}
                    <div className={`lg:w-[45%] ${colors.sidebar} text-white p-8 md:p-16 flex flex-col justify-center transition-colors duration-500`}>
                        <motion.div {...fadeInUp} className="space-y-8">
                            <div className="space-y-2">
                                <span className={`text-[10px] font-black tracking-[0.4em] ${colors.accent} uppercase transition-colors duration-500`}>{currentTransfer.tag}</span>
                                <h1 className="text-4xl md:text-5xl font-black leading-tight">{currentTransfer.title}</h1>
                            </div>

                            <div className="space-y-6">
                                <p className="text-gray-300 text-lg leading-relaxed">{currentTransfer.description}</p>
                                <p className="text-gray-300 text-lg leading-relaxed">{currentTransfer.secondaryDesc}</p>
                            </div>

                            <div className="space-y-6">
                                <h3 className={`${colors.accent} font-black text-xs uppercase tracking-widest transition-colors duration-500`}>About this tour</h3>
                                <ul className="space-y-4">
                                    {currentTransfer.included.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-4">
                                            <LucideCheck size={16} className={`${colors.accent} mt-1 shrink-0 transition-colors duration-500`} />
                                            <span className="text-sm text-gray-200 font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-col gap-4 pt-4">
                                {currentTransfer.directions.map((dir, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleBookClick(dir.name)}
                                        className={`w-full py-5 ${colors.button} ${colors.buttonHover} text-white font-black rounded-xl text-xs sm:text-[10px] uppercase tracking-[0.3em] transition-all duration-300 shadow-xl`}
                                    >
                                        Book {dir.name}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* New Detailed Sections */}
                <section className="py-24 px-6 md:px-12 bg-gray-50/50">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
                        {/* Overview & What's Not Included */}
                        <div className="space-y-12">
                            <div className="space-y-8">
                                <h2 className={`text-3xl font-black ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>Overview</h2>
                                <div className="grid gap-6">
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm">
                                        <Clock className={`${colors.accent} shrink-0`} size={24} />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Duration</p>
                                            <p className="text-gray-700 font-bold">{currentTransfer.overview.duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm">
                                        <MapPin className={`${colors.accent} shrink-0`} size={24} />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Meeting Point</p>
                                            <p className="text-gray-700 font-bold">{currentTransfer.overview.meetingPoint}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm">
                                        <Users className={`${colors.accent} shrink-0`} size={24} />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Group Size</p>
                                            <p className="text-gray-700 font-bold">{currentTransfer.overview.groupSize}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm">
                                        <ShieldCheck className={`${colors.accent} shrink-0`} size={24} />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Cancellations</p>
                                            <p className="text-gray-700 font-bold">{currentTransfer.overview.cancellations}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <h2 className={`text-3xl font-black ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>What's Not Included</h2>
                                <ul className="space-y-4">
                                    {currentTransfer.notIncluded.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <X size={18} className="text-red-500 mt-1 shrink-0" />
                                            <span className="text-gray-600 font-medium">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Pickup & Cancellation Policy */}
                        <div className="space-y-12">
                            <div className="p-8 bg-white rounded-[2rem] shadow-xl border border-gray-100">
                                <h2 className={`text-2xl font-black mb-6 ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>Pickup Information</h2>
                                <p className="text-gray-600 leading-relaxed mb-6 italic">{currentTransfer.pickupInfo}</p>
                                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 mb-6">
                                    <p className="text-amber-800 text-sm font-bold">
                                        Note: Your driver will monitor your flight arrivals for YYC pickups to ensure timely service, even in case of delays.
                                    </p>
                                </div>
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                    <p className="text-blue-800 text-sm font-bold">
                                        Requirement: Please make sure to provide Guest Preferences & Requests during checkout.
                                    </p>
                                </div>
                            </div>

                            <div className="p-8 bg-white rounded-[2rem] shadow-xl border border-gray-100">
                                <h2 className={`text-2xl font-black mb-6 ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>Cancellation Policy</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {currentTransfer.cancellationPolicy}
                                </p>
                            </div>

                            <div className="p-8 bg-white rounded-[2rem] shadow-xl border border-gray-100">
                                <h2 className={`text-2xl font-black mb-6 ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>Guest Preferences & Requests</h2>
                                <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                                    <p className="text-gray-700 leading-relaxed">
                                        {currentTransfer.guestPreferences}
                                    </p>
                                </div>
                            </div>

                            <div className="p-8 bg-white rounded-[2rem] shadow-xl border border-gray-100">
                                <h2 className={`text-2xl font-black mb-6 ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'}`}>Privacy Policy & Terms</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {currentTransfer.privacyPolicy}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Second Section: Group Highlight */}
                <section className="py-24 px-6 md:px-12 bg-white">
                    <div className="max-w-7xl mx-auto space-y-16">
                        <div className="max-w-4xl">
                            <h2 className={`text-3xl md:text-4xl font-black ${theme === 'summer' ? 'text-[#2D3A30]' : 'text-[#432A0E]'} mb-6 transition-colors duration-500`}>{currentTransfer.slug === 'calgary-to-banff' ? 'Calgary to Banff Private Transfer' : currentTransfer.title}</h2>
                            <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-8">Wondering how to get your group from Calgary to Banff?</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Our private transfer services for up to 9 people with luggage are a great way to travel between Calgary or Calgary Airport and Banff. Along the way, our professional tour guides are happy to point out the sights as you pass by and provide local tips on what to do at your destination. We will also keep track of your incoming flights to be sure that we are there on time for your arrival, even when there are delays.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {currentTransfer.directions.map((dir, i) => (
                                <div key={i} className="group relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl">
                                    <img
                                        src={i === 0 ? "/Banff/Moraine Lake.jpg" : "/Banff/Banff avenue stree.jpg"}
                                        alt={dir.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                                        <div className="space-y-1">
                                            <h4 className="text-white text-xl md:text-2xl font-black leading-tight">{dir.name} Private Transfer</h4>
                                            <p className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">Private Transfer • Up to 9 people • 2.5 Hours</p>
                                        </div>
                                        <button
                                            onClick={() => handleBookClick(dir.name)}
                                            className={`px-6 py-3 ${colors.secondaryButton} ${colors.secondaryButtonHover} text-white text-[10px] font-black rounded-lg uppercase tracking-widest transition-all duration-300`}
                                        >
                                            Select date
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <TransferBookingModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    transfer={currentTransfer}
                    direction={selectedDirection}
                />

                {/* Gallery Bar */}
                <section className="pb-24 px-6 md:px-0">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 h-[300px]">
                        {currentTransfer.gallery.map((img, i) => (
                            <div key={i} className="flex-1 overflow-hidden rounded-xl border border-gray-100 shadow-lg">
                                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-primary">
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full filter blur-[100px] opacity-10" />
                <div className="absolute bottom-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full filter blur-[120px] opacity-10" />
            </div>

            <PageHero
                tag="Elite Private Transfers"
                heading="Your Gateway to the Majestic Canadian Rockies"
                subheading="Experience seamless, luxury private shuttle services from Calgary with Wild Northern Journey."
                image="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                Icon={Car}
            />

            {/* Intro Section */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-4">
                            <SectionHeading
                                tag="Premium Service"
                                title={<>Luxury Beyond <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Expectation</span></>}
                                align="left"
                            />
                            <motion.div {...fadeInUp} className="space-y-6">
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    Designed for discerning travelers, families, and corporate groups, our premium transfers offer a refined and stress-free way to explore Alberta’s most breathtaking destinations.
                                </p>
                                <p className="text-gray-600 text-lg leading-relaxed">
                                    Enjoy personalized service, flexible scheduling, and exceptional comfort throughout your journey. From Calgary to Banff, Lake Louise, Jasper, and beyond, we transform every transfer into a smooth, memorable travel experience.
                                </p>
                                <div className="pt-6">
                                    <p className="text-[var(--color-primary)] font-bold text-xl italic mb-8">
                                        "Book your private shuttle today and elevate your journey beyond transportation."
                                    </p>
                                    <button className="px-10 py-4 bg-[var(--color-primary)] text-white font-bold rounded-xl text-[10px] uppercase tracking-[0.3em] shadow-xl hover:translate-y-[-2px] transition-all">
                                        Book Your Shuttle
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="relative">
                            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop"
                                    className="w-full h-full object-cover"
                                    alt="Luxury Transfer"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)] flex items-center justify-center text-white">
                                    <ShieldCheck size={24} />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-primary)]">Certified Safety & Comfort</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Popular Routes Grid */}
            <section className="py-24 px-6 bg-gray-50/50">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeInUp}>
                        <SectionHeading
                            tag="Our Network"
                            title={<>Luxury Private Shuttle <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Transfers from Calgary</span></>}
                            align="center"
                        />
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {routes.map((route, idx) => (
                            <Link
                                to={`/private-transfer/${route.slug}`}
                                key={idx}
                            >
                                <motion.div
                                    {...fadeInUp}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group bg-white rounded-3xl overflow-hidden border border-[var(--color-primary)]/5 hover:border-[var(--color-primary-light)]/20 hover:shadow-2xl transition-all duration-500"
                                >
                                    <div className="aspect-video overflow-hidden">
                                        <img src={route.image} alt={route.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    </div>
                                    <div className="p-8 text-left">
                                        <h3 className="text-lg font-bold text-[var(--color-primary)] mb-2">{route.name}</h3>
                                        <div className="flex items-center gap-2 text-[var(--color-primary-light)] font-bold text-[10px] uppercase tracking-widest">
                                            Private Door-to-Door <ArrowRight size={12} />
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>

                    {/* Tailored Route CTA */}
                    <motion.div {...fadeInUp} className="mt-20 p-12 rounded-[3rem] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white relative overflow-hidden">
                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <SectionHeading
                                title={<>Looking for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">tailored route?</span></>}
                                align="center"
                                dark
                            />
                            <p className="text-white/70 text-lg mb-10 leading-relaxed font-medium">
                                We also provide private charter services to a wide range of destinations across Alberta and British Columbia, customized to your travel needs.
                            </p>
                            <button className="px-10 py-4 bg-[var(--color-primary-light)] text-white font-bold rounded-xl text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-[var(--color-primary)] transition-all shadow-xl">
                                Request Custom Route
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Destinations Bar */}
            <section className="py-24 px-6 bg-[var(--color-primary)] text-white">
                <div className="max-w-7xl mx-auto text-center">
                    <SectionHeading
                        title={<>Destinations <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-100 to-amber-500">We Serve</span></>}
                        align="center"
                        dark
                    />
                    <div className="flex flex-wrap justify-center gap-4">
                        {destinations.map((dest, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-base font-bold"
                            >
                                {dest}
                            </motion.span>
                        ))}
                        <span className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-base font-bold opacity-50">& more</span>
                    </div>
                </div>
            </section>

            {/* Final Bar */}
            <section className="py-24 px-6 bg-white border-t border-gray-50 text-center">
                <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
                    <SectionHeading
                        title={<>Book your private shuttle today and <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">elevate your journey</span> beyond transportation.</>}
                        align="center"
                    />
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <button className="px-12 py-5 bg-[var(--color-primary)] text-white font-bold rounded-2xl text-xs uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all">
                            Reserve Now
                        </button>
                        <button className="px-12 py-5 bg-white text-[var(--color-primary)] border border-[var(--color-primary)]/10 font-bold rounded-2xl text-xs uppercase tracking-[0.4em] shadow-lg hover:bg-gray-50 transition-all">
                            Contact Us
                        </button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default PrivateTransfer;