import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Phone,
    Mail,
    Snowflake,
    Sun,
    Menu,
    X,
    ChevronDown,
    Globe,
} from 'lucide-react';

import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaTiktok,
} from "react-icons/fa";
import { getTourTypes } from '../api/services';

const XIcon = ({ size = 16, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

import useThemeStore from '../store/themeStore';
import useCurrencyStore from '../store/currencyStore';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);
    const [language, setLanguage] = useState('English');
    const [tourTypes, setTourTypes] = useState([]);

    useEffect(() => {
        const fetchTourTypes = async () => {
            try {
                const res = await getTourTypes();
                if (res.data.success) {
                    setTourTypes(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching tour types:", error);
            }
        };
        fetchTourTypes();
    }, []);

    // Connect to global theme store
    const { theme, setTheme } = useThemeStore();
    const { currency, setCurrency } = useCurrencyStore();
    const isWinter = theme === 'winter';

    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setExpandedMobileMenu(null);
    }, [location]);


    const navLinks = [
        { name: 'Home', path: '/' },
        {
            name: 'Services',
            path: '/tours',
            children: [
                ...(tourTypes.length > 0
                    ? tourTypes.map(type => ({
                        name: type.name,
                        path: `/tours?tourType=${type._id}&category=${encodeURIComponent(type.name)}`
                    }))
                    : [
                        { name: 'Shared Tours', path: '/tours/shared' },
                        { name: 'Private Tours', path: '/tours/private' },
                        { name: 'Multi day Tours', path: '/tours/multi-day' },
                    ]),
                { name: 'Private Transfer', path: '/private-transfer' }
            ]
        },
        { name: 'FAQ', path: '/faq' },
        {
            name: 'About',
            path: '/about',
            children: [
                { name: 'Tours Gallery', path: '/gallery' },
                { name: 'Why Choose Us', path: '/why-choose-us' },
                { name: 'About Us', path: '/about' },
                { name: 'Specials', path: '/specials' },
                { name: 'Cancellation & Reschedule Policy', path: '/cancellation-policy' },
                { name: 'Testimonials', path: '/testimonials' },
                { name: 'Join our Team', path: '/join-our-team' },
                { name: 'Contact Us', path: '/contact' },
            ]
        },
    ];

    const currencyOptions = [
        { code: 'GBP', flag: '🇬🇧' },
        { code: 'EUR', flag: '🇪🇺' },
        { code: 'CAD', flag: '🇨🇦' },
        { code: 'USD', flag: '🇺🇸' },
        { code: 'AUD', flag: '🇦🇺' },
    ];

    const languagesList = [
        { name: 'English', flag: '🇨🇦' },
        { name: 'French', flag: '🇫🇷' },
        { name: 'German', flag: '🇩🇪' },
        { name: 'Spanish', flag: '🇪🇸' },
        { name: 'Italian', flag: '🇮🇹' },
        { name: 'Chinese', flag: '🇨🇳' },
        { name: 'Japanese', flag: '🇯🇵' },
        { name: 'Korean', flag: '🇰🇷' },
        { name: 'Portuguese', flag: '🇵🇹' },
        { name: 'Dutch', flag: '🇳🇱' },
        { name: 'Russian', flag: '🇷🇺' },
        { name: 'Arabic', flag: '🇸🇦' },
        { name: 'Hindi', flag: '🇮🇳' },
    ];

    const selectedFlag = languagesList.find(l => l.name === language)?.flag;

    // #4E5A50
    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'navbar-scrolled' : 'bg-transparent'
            }`}>
            {/* Top Bar */}
            <div className="block transition-all duration-300 max-h-20 opacity-100">
                <div className={`transition-colors duration-300 py-2 px-6 border-b border-white/10 shadow-sm ${!isWinter ? 'bg-[var(--color-primary-light)]' : 'bg-gradient-to-r from-[#f7a622] via-[#f7a629] to-[#f7a629] text-white/90'}`}>
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        {/* Left Side: Contact & Currency */}
                        <div className="flex items-center gap-6 text-sm font-medium">
                            <a href="tel:+15878975970" className="flex items-center gap-2 hover:text-white transition-colors">
                                <Phone size={14} className="text-black" />
                                <span className="hidden md:inline text-gray-700 font-bold">+1 587-897-5970</span>
                            </a>
                            <a href="mailto:info@wildnorthernjourney.com" className="hidden md:flex items-center gap-2 hover:text-white transition-colors">
                                <Mail size={14} className="text-gray-700 font-bold" />
                                <span className=" text-gray-700 font-bold">info@wildnorthernjourney.com</span>
                            </a>

                            {/* Currency Selector */}
                            <div className="relative group ml-1 border-l border-black/20 pl-4">
                                <button className="flex items-center gap-1.5 hover:text-white transition-colors text-xs font-bold tracking-wide">
                                    <Globe size={14} className="text-gray-700 font-bold" />
                                    <span className='text-gray-700 font-bold'>{currency}</span>
                                    {currencyOptions.find(c => c.code === currency)?.flag}
                                    <ChevronDown className='text-gray-700 font-bold' size={12} />
                                </button>
                                <div className="absolute top-full left-0 mt-2 bg-white text-gray-800 rounded-lg shadow-xl py-2 w-32 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border border-gray-100 shadow-2xl">
                                    {currencyOptions.map(({ code, flag }) => (
                                        <button
                                            key={code}
                                            onClick={() => setCurrency(code)}
                                            className={`flex items-center gap-3 w-full text-left px-4 py-2 hover:bg-gray-50 text-sm font-medium hover:text-[var(--color-primary)] ${currency === code ? 'bg-gray-50 text-[var(--color-primary)] font-bold' : ''}`}
                                        >
                                            <span className="text-lg">{flag}</span>
                                            {code}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Weather & Social Icons */}
                        <div className="flex items-center gap-6">


                            {/* Social Icons - Matching Footer Style */}
                            <div className="hidden md:flex items-center gap-3">
                                <a href="https://www.tiktok.com/@wildnorthernjourney" target="_blank" rel="noopener noreferrer" title="Tiktok" className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-all shadow-sm">
                                    <FaTiktok size={18} className="text-[#000000]" />
                                </a>
                                <a href="https://www.facebook.com/profile.php?id=61587033759999" target="_blank" rel="noopener noreferrer" title="Facebook" className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-all shadow-sm">
                                    <FaFacebookF size={16} className="text-[#1877F2]" />
                                </a>
                                <a href="https://www.instagram.com/wildnorthernjourney/" target="_blank" rel="noopener noreferrer" title="Instagram" className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-all shadow-sm">
                                    <FaInstagram size={18} className="text-[#E4405F]" />
                                </a>
                                <a href="https://www.youtube.com/@WildNorthernJourneyTours" target="_blank" rel="noopener noreferrer" title="YouTube" className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-all shadow-sm">
                                    <FaYoutube size={18} className="text-[#FF0000]" />
                                </a>
                            </div>

                            {/* Language Selector In Top Bar - Positioned Right of Social Icons */}
                            {/* <div className="relative group border-l border-white/20 pl-4 py-1">
                                <button className="flex items-center gap-2 text-white/90 hover:text-white group-hover:bg-white/10 px-3 py-1.5 rounded-full transition-all duration-300 text-xs font-bold tracking-wider">
                                    <span className="text-base leading-none">{selectedFlag}</span>
                                    <span className="uppercase">{language}</span>
                                    <ChevronDown size={12} className="opacity-60 group-hover:rotate-180 transition-transform duration-500" />
                                </button>
                                <div className="absolute top-full right-0 mt-3 bg-white text-gray-800 rounded-2xl shadow-2xl py-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 border border-gray-100 h-80 overflow-y-auto custom-scrollbar">
                                    <div className="px-4 py-2 mb-2 border-b border-gray-50">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Select Language</p>
                                    </div>
                                    {languagesList.map(lang => (
                                        <button
                                            key={lang.name}
                                            onClick={() => setLanguage(lang.name)}
                                            className={`flex items-center gap-3 w-[calc(100%-1rem)] mx-2 text-left px-3 py-2.5 rounded-xl transition-all duration-200 hover:bg-gray-50 text-xs font-bold ${language === lang.name ? 'bg-[var(--color-secondary)] text-[var(--color-primary)]' : 'text-gray-600 hover:text-[var(--color-primary)]'}`}
                                        >
                                            <span className="text-lg leading-none filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300">{lang.flag}</span>
                                            <span className="flex-1">{lang.name}</span>
                                            {language === lang.name && <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />}
                                        </button>
                                    ))}
                                </div>
                            </div> */}


                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className={`px-6 transition-all duration-300 ${isScrolled ? 'py-3 bg-[#4E5A50] shadow-lg' : 'py-4 bg-[#4E5A50]'
                }`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <img
                            src="https://res.cloudinary.com/df6zfllcw/image/upload/v1770807345/Grey_Logo_PNG_1_uztzu7.png"
                            alt="Wild Northern Journey Logo"
                            className="h-16 w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex flex-1 items-center gap-1 ml-12">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                {link.children ? (
                                    <>
                                        <button className={`flex items-center gap-1 px-4 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:text-[#a9d08e]`}>
                                            {link.name}
                                            <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className="absolute top-full left-0 mt-2 w-64 bg-[#4E5A50] rounded-xl shadow-2xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-white/10 backdrop-blur-md">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    to={child.path}
                                                    className="block px-6 py-3.5 text-sm font-bold text-white/80 hover:text-white hover:bg-white/10 hover:pl-8 transition-all duration-200 border-b border-white/5 last:border-none"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <NavLink
                                        to={link.path}
                                        className={({ isActive }) => `
                                            px-4 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wide
                                            transition-all duration-300 border border-transparent
                                            ${isActive
                                                ? (isWinter ? 'text-white' : 'text-white')
                                                : 'text-white hover:text-white'
                                            }
                                        `}
                                    >
                                        {link.name}
                                    </NavLink>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        {/* CTA Button */}
                        <Link
                            to="/tours"
                            className={`transition-colors duration-300 ${isWinter ? 'bg-[#f7a622]' : 'bg-[#a9d08e]'} text-white hover:bg-white hover:text-[#4E5A50] text-xs font-extrabold uppercase tracking-wider py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300`}
                        >
                            Book Now
                        </Link>

                        {/* Language Selector */}
                        {/* Weather/Theme Toggle */}
                        <div className="flex bg-white/10 rounded-full p-1 border border-white/20 backdrop-blur-sm">
                            <button
                                onClick={() => setTheme('winter')}
                                className={`px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all duration-300 ${isWinter
                                    ? 'bg-[#f7a622] text-white shadow-sm'
                                    : 'text-white/70 hover:text-white'
                                    }`}
                            >
                                <Snowflake size={14} />
                                <span>Winter</span>
                            </button>
                            <button
                                onClick={() => setTheme('summer')}
                                className={`px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all duration-300 ${!isWinter
                                    ? 'bg-[#a9d08e] text-[#3d463e] shadow-sm'
                                    : 'text-white/70 hover:text-white'
                                    }`}
                            >
                                <Sun size={14} />
                                <span>Summer</span>
                            </button>
                        </div>


                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
                    >
                        <div className="px-6 py-6 space-y-2 h-[80vh] overflow-y-auto">
                            {navLinks.map((link, index) => (
                                <div key={link.name} className="border-b border-gray-50 last:border-none">
                                    {link.children ? (
                                        <div>
                                            <button
                                                onClick={() => setExpandedMobileMenu(expandedMobileMenu === link.name ? null : link.name)}
                                                className="w-full flex items-center justify-between py-3 text-lg font-bold text-gray-800"
                                            >
                                                {link.name}
                                                <ChevronDown
                                                    size={20}
                                                    className={`transition-transform duration-300 ${expandedMobileMenu === link.name ? 'rotate-180 text-[var(--color-primary)]' : 'text-gray-400'}`}
                                                />
                                            </button>
                                            <AnimatePresence>
                                                {expandedMobileMenu === link.name && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden bg-gray-50 rounded-lg mb-2"
                                                    >
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.name}
                                                                to={child.path}
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                                className="block py-3 px-4 text-sm font-medium text-gray-600 hover:text-[var(--color-primary)] hover:bg-gray-100 pl-6 border-l-2 border-transparent hover:border-[var(--color-primary)] transition-all"
                                                            >
                                                                {child.name}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ) : (
                                        <NavLink
                                            to={link.path}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className={({ isActive }) => `
                                                block py-3 text-lg font-bold
                                                ${isActive
                                                    ? 'text-[var(--color-primary)]'
                                                    : 'text-gray-800 hover:text-[var(--color-primary)]'
                                                }
                                            `}
                                        >
                                            {link.name}
                                        </NavLink>
                                    )}
                                </div>
                            ))}

                            {/* Theme Toggle Mobile - Styled separately */}
                            <div className="py-4">
                                <div className="flex bg-gray-100 rounded-full p-1">
                                    <button
                                        onClick={() => setTheme('winter')}
                                        className={`flex-1 px-4 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all ${isWinter ? 'bg-[var(--color-primary)] text-white shadow-md' : 'text-gray-500'}`}
                                    >
                                        <Snowflake size={16} />
                                        Winter
                                    </button>
                                    <button
                                        onClick={() => setTheme('summer')}
                                        className={`flex-1 px-4 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all ${!isWinter ? 'bg-[var(--color-primary)] text-white shadow-md' : 'text-gray-500'}`}
                                    >
                                        <Sun size={16} />
                                        Summer
                                    </button>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                                <p className="text-[10px] items-center  font-black uppercase tracking-widest text-gray-400 mb-3 px-2">Choose Language</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {languagesList.slice(0, 6).map(lang => (
                                        <button
                                            key={lang.name}
                                            onClick={() => { setLanguage(lang.name); setIsMobileMenuOpen(false); }}
                                            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${language === lang.name ? 'bg-[var(--color-secondary)] text-[var(--color-primary)]' : 'bg-gray-50 text-gray-700'}`}
                                        >
                                            <span className="text-lg">{lang.flag}</span>
                                            <span className="text-xs font-bold">{lang.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Contact Info Mobile */}
                            <div className="pt-4 space-y-4 text-sm text-gray-600">
                                <div className="flex flex-col gap-3">
                                    <a href="tel:+15878975970" className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-white rounded-full shadow-sm text-[var(--color-primary)]">
                                            <Phone size={16} />
                                        </div>
                                        <span className="font-medium">+1 587-897-5970</span>
                                    </a>
                                    <a href="mailto:info@wildnorthernjourney.com" className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-white rounded-full shadow-sm text-[var(--color-primary)]">
                                            <Mail size={16} />
                                        </div>
                                        <span className="font-medium">info@wildnorthernjourney.com</span>
                                    </a>
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="font-bold text-gray-800">Connect with us</span>
                                    <div className="flex items-center gap-3">
                                        <a href="https://wa.me/15878975970" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-green-50 text-[#25D366] rounded-full hover:bg-green-100 transition-colors shadow-sm">
                                            <FaTiktok size={20} />
                                        </a>
                                        <a href="https://www.facebook.com/profile.php?id=61587033759999" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-blue-50 text-[#1877F2] rounded-full hover:bg-blue-100 transition-colors shadow-sm">
                                            <FaFacebookF size={18} />
                                        </a>
                                        <a href="https://www.instagram.com/wildnorthernjourney/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-pink-50 text-[#E4405F] rounded-full hover:bg-pink-100 transition-colors shadow-sm">
                                            <FaInstagram size={20} />
                                        </a>
                                        <a href="https://www.youtube.com/@WildNorthernJourneyTours" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-red-50 text-[#FF0000] rounded-full hover:bg-red-100 transition-colors shadow-sm">
                                            <FaYoutube size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Button Mobile */}
                            <Link
                                to="/tours"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block w-full text-center bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white py-3.5 rounded-xl text-sm font-bold uppercase tracking-wide shadow-lg mt-6`}
                            >
                                Reserve Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header >
    );
};

export default Navbar;
