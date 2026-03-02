import React, { useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    Users,
    Award,
    Mountain,
    Compass,
    Shield,
    Heart,
    MapPin,
    Quote,
    Leaf,
    Globe,
    Map,
    Crown
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Hero from '../components/Hero';
import TourCarousel from '../components/TourCarousel';
import CategoryCard from '../components/CategoryCard';
import ReviewCard from '../components/ReviewCard';
import LocationsMap from '../components/LocationsMap';
import SectionTitle from '../components/SectionTitle';
import MustSeeLocations from '../components/MustSeeLocations';
import TrustedPartners from '../components/TrustedPartners';
import PopularPackages from '../components/PopularPackages';
import StatsSection from '../components/StatsSection';
import ClientStories from '../components/ClientStories';
import InstagramFeed from '../components/InstagramFeed';
import YoutubeSection from '../components/YoutubeSection';
import toursData from '../data/tours.json';
import reviewsData from '../data/reviews.json';
import instaHikers from '../assets/insta_hikers.png';
import instaKayak from '../assets/insta_kayak.png';
import instaFamily from '../assets/insta_family.png';
import instaCampfire from '../assets/insta_campfire.png';
import useThemeStore from '../store/themeStore';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const { theme, setTheme } = useThemeStore();
    const featuredTours = toursData.tours.filter(tour => tour.featured).slice(0, 8);
    const categories = toursData.categories;
    const reviews = reviewsData.reviews.slice(0, 6);

    // Use theme from store instead of local state
    const activeSeason = theme;
    const setActiveSeason = setTheme;

    // Fetch Social Posts
    const [socialPosts, setSocialPosts] = React.useState([]);
    React.useEffect(() => {
        const fetchSocial = async () => {
            try {
                const { getSocialPosts } = await import('../api/services');
                const res = await getSocialPosts();
                if (res.data.data) setSocialPosts(res.data.data.slice(0, 4));
            } catch (e) { console.error("Social load failed", e); }
        };
        fetchSocial();
    }, []);

    // Features data
    const features = [
        {
            icon: Award,
            title: "25+ Years Experience",
            description: "Proudly based in Wild Northern Journey National Park, our expert founders and guides ensure authentic experiences."
        },
        {
            icon: Mountain,
            title: "Year-Round Adventures",
            description: "We carefully design and select adventures geared towards every season."
        },
        {
            icon: Users,
            title: "Small Group Tours",
            description: "More personal, less crowded, and fully immersive tours provide a richer connection for everyone."
        },
        {
            icon: Compass,
            title: "Expert Local Guides",
            description: "Meet our team of passionate storytellers and seasoned adventurers who bring the spirit of Wild Northern Journey to life."
        },
        {
            icon: Heart,
            title: "Personalized Service",
            description: "Work with our experienced and friendly team to simply and seamlessly plan your adventure from start to finish."
        },
        {
            icon: Leaf,
            title: "Sustainable Tourism",
            description: "All of our tours adhere to sustainable practices that protect Banff's natural beauty for future generations."
        }
    ];

    // Main container ref
    const mainRef = useRef(null);

    // GSAP ScrollTrigger Setup
    useLayoutEffect(() => {
        // Wait for DOM to be ready
        const timer = setTimeout(() => {
            const ctx = gsap.context(() => {

                // Intro Section
                gsap.fromTo('[data-animate="intro"]',
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="intro"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Stats Heading
                gsap.fromTo('[data-animate="stats-heading"]',
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="stats-heading"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Stats Cards
                gsap.fromTo('[data-animate="stat-card"]',
                    { opacity: 0, y: 40, scale: 0.9 },
                    {
                        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.2)',
                        scrollTrigger: { trigger: '[data-animate="stats-grid"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Season Cards
                gsap.fromTo('[data-animate="winter-card"]',
                    { opacity: 0, x: -60 },
                    {
                        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="season-section"]', start: 'top 80%', toggleActions: 'play none none none' }
                    }
                );

                gsap.fromTo('[data-animate="summer-card"]',
                    { opacity: 0, x: 60 },
                    {
                        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="season-section"]', start: 'top 80%', toggleActions: 'play none none none' }
                    }
                );

                // Category Cards
                gsap.fromTo('[data-animate="category-card"]',
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="categories-grid"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Feature Cards
                gsap.fromTo('[data-animate="feature-card"]',
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(1.2)',
                        scrollTrigger: { trigger: '[data-animate="features-grid"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Instagram Section
                gsap.fromTo('[data-animate="instagram"]',
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="instagram"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // CTA Section
                gsap.fromTo('[data-animate="cta-content"]',
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        scrollTrigger: { trigger: '[data-animate="cta-section"]', start: 'top 85%', toggleActions: 'play none none none' }
                    }
                );

                // Floating Orbs
                gsap.to('[data-animate="orb-1"]', {
                    scale: 1.2, x: 20, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true
                });
                gsap.to('[data-animate="orb-2"]', {
                    scale: 1.3, x: -15, duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true
                });

            }, mainRef);

            return () => ctx.revert();
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    // Animate tour cards when they appear or season changes
    useEffect(() => {
        const tourCards = document.querySelectorAll('[data-animate="tour-card"]');
        if (tourCards.length) {
            gsap.fromTo(tourCards,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
            );
        }
    }, [activeSeason]);

    return (
        <div ref={mainRef} className="min-h-screen">
            {/* Hero Section */}
            <Hero />

            {/* Intro Section - Below Hero */}
            {/* <section className="relative h-[35vh] min-h-[300px] flex items-center overflow-hidden bg-[#2D362E] selection:bg-amber-400/30">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#4E5A50] via-[#2D362E] to-[#1a1f1b]" />

                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-white/5 blur-[100px] rounded-full rotate-12 pointer-events-none" />

 
                <div className="absolute left-[-5%] top-1/2 -translate-y-1/2 opacity-10 text-white rotate-12">
                    <Mountain size={120} />
                </div>
                <div className="absolute right-[-2%] top-1/2 -translate-y-1/2 opacity-10 text-white -rotate-12">
                    <Compass size={100} />
                </div>

                <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
                    <div className="relative group">

                        <div className="relative bg-white/[0.02] backdrop-blur-md border-x border-white/10 py-8 px-10 md:px-20 text-center transition-all duration-700">

                            <Quote
                                size={40}
                                className="absolute top-2 left-6 opacity-20 text-amber-400 transform scale-x-[-1]"
                            />
                            <Quote
                                size={40}
                                className="absolute bottom-2 right-6 opacity-20 text-amber-400"
                            />

                            <div className="space-y-4">
                                <div className="flex items-center justify-center gap-3">
                                    <span className="h-[1px] w-8 bg-amber-400/50" />
                                    <span className="text-[10px] uppercase tracking-[0.5em] text-amber-400 font-bold">
                                        Our Promise
                                    </span>
                                    <span className="h-[1px] w-8 bg-amber-400/50" />
                                </div>

                                <h2 className="text-xl md:text-2xl lg:text-3xl text-white font-serif leading-relaxed italic">
                                    "Experience{" "}
                                    <span className="relative inline-block text-amber-400 font-bold not-italic group-hover:drop-shadow-[0_0_15px_rgba(251,191,36,0.4)] transition-all duration-500">
                                        100% Real Canada
                                    </span>
                                    , however you choose to travel—adventure, relaxation, or culture."
                                </h2>

                                <p className="text-white/40 text-xs font-light tracking-widest uppercase">
                                    Tailored Journeys • Authentic Nature • Local Soul
                                </p>
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
                    </div>
                </div>
            </section> */}
            <LocationsMap />

            {/* Popular Tour Packages Section */}
            <PopularPackages />

            {/* Statistics/Achievements Section */}
            <StatsSection />

            {/* Wild Rockies' Must-See Locations Section */}
            <MustSeeLocations />

            {/* Trusted Partners Section */}
            <TrustedPartners />

            {/* Client Stories / Reviews */}
            <ClientStories />


            {/* Youtube Section */}
            {/* <YoutubeSection /> */}

            {/* Instagram Section */}
            <InstagramFeed />

            {/* WhatsApp Navigation Button */}
            <div className="fixed bottom-8 left-8 z-50">
                <a
                    href="https://wa.me/15878975970"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 group"
                    aria-label="Contact us on WhatsApp"
                >
                    <FaWhatsapp size={36} className="group-hover:rotate-12 transition-transform duration-300" />
                </a>
            </div>

        </div>
    );
};

export default Home;
