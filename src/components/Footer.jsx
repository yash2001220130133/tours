import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube, FaTripadvisor, FaGoogle, FaTiktok } from "react-icons/fa";


const Footer = () => {
    // Force summer colors for the footer as requested
    const summerColors = {
        '--color-primary': '#4E5A50',
        '--color-primary-dark': '#3d463e',
        '--color-primary-light': '#a9d08e',
        '--color-shadow-primary': 'rgba(78, 90, 80, 0.3)',
        '--color-shadow-primary-hover': 'rgba(78, 90, 80, 0.4)'
    };

    const bgImage = "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=2532&auto=format&fit=crop";
    const logo = "/green.png";

    const legalLinks = [
        { name: 'CANCELLATION POLICY', path: '/cancellation-policy' },
        { name: 'TERMS AND CONDITIONS', path: '/terms-and-conditions' },
        { name: 'PRIVACY POLICY', path: '/privacy-policy' },
        { name: 'WAIVERS', path: '/waivers' },
    ];

    const quickLinks = [
        { name: 'Hotel Information', path: '/hotels' },
        { name: 'Excellent reviews', path: '/reviews' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Blogs', path: '/blog' },
        { name: 'Join our Team', path: '/join-our-team' },
        { name: 'Contact Us', path: '/contact' }
    ];

    const tourLinks = [
        { name: 'Tour Overview', path: '/tours' },
        { name: 'Shared Tours', path: '/tours/shared' },
        { name: 'Private Day tours', path: '/tours/private' },
        { name: 'Private Customized tours', path: '/tours/custom' },
        { name: 'Private Transfers', path: '/private-transfer' },
        { name: 'Private Multi Days tours', path: '/tours/multi-day' }
    ];

    const socialLinks = [
        { name: "Tik Tok", icon: FaTiktok, href: "https://www.tiktok.com/@wildnorthernjourney", color: "#000000" },
        { name: "Facebook", icon: FaFacebookF, href: "#", color: "#1877F2" },
        { name: "Instagram", icon: FaInstagram, href: "https://instagram.com/Wildnorthernjourney", color: "#E4405F" },
        { name: "YouTube", icon: FaYoutube, href: "#", color: "#FF0000" },
        { name: "TripAdvisor", icon: FaTripadvisor, href: "#", color: "#00AF87" },
        { name: "Google", icon: FaGoogle, href: "#", color: "#4285F4" },
    ];

    const paymentMethods = [
        { name: "Apple Pay", src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771654419/Apple_Pay_logo.svg_dsqcph.png" },
        { name: "Google Pay", src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771654496/Google_Pay_Logo.svg_pyymki.png" },
        { name: "American Express", src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771654508/American_Express_logo__2018_lf6b2k.svg" },
        { name: "Mastercard", src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771654529/Mastercard-logo_hk0h5m.svg" },
        { name: "Payment", src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771654549/1760089449538_content_img_vidiwe.png" },
    ];

    return (
        <footer
            className="relative w-full py-24 pb-20 overflow-hidden bg-white"
            style={summerColors}
        >
            {/* Background Image Container - Restored h-[450px] */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[450px] z-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                {/* Green Overlay - Emerald Feel */}
                <div className="absolute inset-0 bg-[var(--color-primary-dark)]/70 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-dark)] to-transparent opacity-60" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
                {/* The Main Dark Emerald Card Container */}
                <div className="bg-[var(--color-primary-dark)] rounded-[24px] shadow-2xl overflow-hidden flex flex-col -mt-10 border border-white/5">

                    {/* 1. TOP ROW: Legal Links */}
                    <div className="px-6 md:px-12 py-6 border-b border-white/5 bg-black/20">
                        <div className="flex flex-wrap gap-x-10 gap-y-3">
                            {legalLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-[12px] font-black text-white transition-colors tracking-widest uppercase"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* 2. MIDDLE SECTION: Contact & Navigation */}
                    <div className="flex flex-col lg:flex-row bg-transparent">

                        {/* LEFT: Contact & Social */}
                        <div className="lg:w-[35%] p-10 md:p-8 space-y-10 border-r border-white/5">
                            <div className="space-y-4">
                                <h3 className="text-sm font-black text-[var(--color-primary-light)] uppercase tracking-[0.2em] flex items-center gap-3">
                                    <span className="w-1 h-4 bg-[var(--color-primary-light)] rounded-full"></span>
                                    Contact Us
                                </h3>

                                <div className="space-y-6">
                                    <a href="mailto:info@wildnorthernjourney.com" className="flex items-center gap-4 text-white hover:text-[var(--color-primary-light)] transition-colors group">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[var(--color-primary-light)] group-hover:text-[var(--color-primary-dark)] transition-all">
                                            <Mail size={18} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Email Address</span>
                                            <span className="text-[15px] font-bold">info@wildnorthernjourney.com</span>
                                        </div>
                                    </a>

                                    <a href="tel:+15878975970" className="flex items-center gap-4 text-white hover:text-[var(--color-primary-light)] transition-colors group">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[var(--color-primary-light)] group-hover:text-[var(--color-primary-dark)] transition-all">
                                            <Phone size={18} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Phone Number</span>
                                            <span className="text-[15px] font-bold">+1 587 897 5970</span>
                                        </div>
                                    </a>

                                    <a href="https://wa.me/15878975970" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white hover:text-[#25D366] transition-colors group">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                                            <FaWhatsapp size={20} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">WhatsApp</span>
                                            <span className="text-[15px] font-bold">+1 587 897 5970</span>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* Social Icons - Clean Row */}
                            <div className="space-y-2 pt-4">
                                <span className="text-[11px] font-black text-white/40 uppercase tracking-widest block">Follow Our Journey</span>
                                <div className="flex flex-wrap items-center gap-2">
                                    {socialLinks.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all hover:border-white/20"
                                            title={social.name}
                                        >
                                            <social.icon size={22} style={{ color: social.color }} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Navigation Links (Split into 2 columns) */}
                        <div className="lg:w-[65%] p-10 md:p-4 bg-black/10 flex flex-col md:flex-row gap-12 lg:gap-20">
                            {/* Column 1: Quick Links */}
                            <div className="flex-1">
                                <h3 className="text-sm font-black text-[var(--color-primary-light)] mb-8 uppercase tracking-[0.2em] flex items-center gap-3">
                                    <span className="w-1 h-4 bg-[var(--color-primary-light)] rounded-full"></span>
                                    Quick Links
                                </h3>
                                <ul className="space-y-4">
                                    {quickLinks.map((link) => (
                                        <li key={link.name}>
                                            <Link to={link.path} className="text-[13px] font-bold text-white transition-colors">{link.name}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Column 2: Sightseeing Tours */}
                            <div className="flex-1">
                                <h3 className="text-sm font-black text-[var(--color-primary-light)] mb-8 uppercase tracking-[0.2em] flex items-center gap-3">
                                    <span className="w-1 h-4 bg-[var(--color-primary-light)] rounded-full"></span>
                                    Sightseeing Tours
                                </h3>
                                <ul className="space-y-4">
                                    {tourLinks.map((link) => (
                                        <li key={link.name}>
                                            <Link to={link.path} className="text-[13px] font-bold text-white transition-colors">{link.name}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 3. BOTTOM SECTION: Brand Description & Logo */}
                    <div className="px-10 md:px-10 py-6 border-t border-white/5">
                        <div className="flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
                            <img src={'https://res.cloudinary.com/df6zfllcw/image/upload/v1770807345/Grey_Logo_PNG_1_uztzu7.png'} alt="Wild Northern Journey" className="h-28 w-auto object-contain flex-shrink-0 brightness-110" />
                            <p className="text-white/70 text-sm md:text-[15px] leading-relaxed font-medium max-w-4xl">
                                Proudly Calgary-based Wild Northern Journey Inc. is a premier tour company operating in
                                Alberta, offering unforgettable adventures through Banff and the Canadian Rockies. From
                                private tours to custom itineraries, we craft seamless journeys showcasing majestic mountains,
                                turquoise lakes, and abundant wildlife. Explore Banff, Lake Louise, Moraine Lake, Jasper, Yoho,
                                Kootenay, and Waterton with our expert guides and premium vehicles.
                            </p>
                        </div>
                    </div>

                    {/* 4. FINAL BAR: Payments & Copyright */}
                    <div className="px-10 md:px-10 py-4  border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-8">
                        {/* Payment Methods Section */}
                        <div className="flex flex-col items-center lg:items-start gap-3">

                            <div className="flex flex-wrap items-center justify-center gap-3">
                                {paymentMethods.map((method) => (
                                    <div
                                        key={method.name}
                                        className="h-10 px-4 rounded-xl flex items-center justify-center  hover:-translate-y-1 transition-all duration-300 group"
                                    >
                                        <img
                                            src={method.src}
                                            alt={method.name}
                                            className="h-full w-auto object-contain transition-transform group-hover:scale-110"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Copyright Box */}
                        <div className="flex flex-col items-center lg:items-end text-center lg:text-right space-y-2">
                            <div className="text-[12px] font-bold text-white/30 tracking-wider font-sans">
                                Powered by <span className="text-white font-black">Wild Northern Journey</span>
                            </div>
                            <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.2em]">
                                © Copyright 2026 – All Rights Reserved
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;