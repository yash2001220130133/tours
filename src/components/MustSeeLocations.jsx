import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Play, Pause } from 'lucide-react';
import useThemeStore from '../store/themeStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';




gsap.registerPlugin(ScrollTrigger);

const locations = [
    {
        id: 'banff',
        park: "Banff National Park",
        parkImage: "http://res.cloudinary.com/df6zfllcw/image/upload/v1770806851/mustimage1_lp8ssm.png",
        subtitle: "Canada's Crown Jewel",
        description: "Experience the world-renowned beauty of Canada's first national park. From the soaring peaks of Castle Mountain to the turquoise waters of Lake Louise.",
        attractions: ["Banff Gondola", "Lake Louise", "Moraine Lake", "Johnston Canyon", "Morant's Curve"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770552031/travel-project/g8eewtxpsp4svwqqhfhu.mp4',
        stat: "Est. 1885"
    },
    {
        id: 'jasper',
        park: "Jasper National Park",
        parkImage: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770807208/mustimage2_g1foec.png",
        subtitle: "Wild & Untamed Wilderness",
        description: "Discover the rugged beauty of the largest national park in the Rockies. Witness the iconic Spirit Island on Maligne Lake.",
        attractions: ["Maligne Lake & Spirit Island", "Sunwapta & Athabasca Falls"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770552557/travel-project/mumvpj0jceqczjrvwepu.mp4',
        stat: "11,000 km²"
    },
    {
        id: 'icefields',
        park: "Icefields Parkway",
        parkImage: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770807208/mustimage3_xhd9on.png",
        subtitle: "The World's Most Scenic Drive",
        description: "Journey along one of the most spectacular driving routes on earth. Marvel at ancient glaciers and turquoise lakes.",
        attractions: ["Bow Lake", "Peyto Lake", "Abraham Lake", "Athabasca Glacier", "Glacier Skywalk"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770552133/travel-project/ufjjvnav5hmpeawxu5xh.mp4',
        stat: "232 km"
    },
    {
        id: 'yoho',
        park: "Yoho National Park",
        parkImage: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770807208/mustimage4_wolxgj.png",
        subtitle: "Rockwalls & Waterfalls",
        description: "Yoho impresses with the vibrant Emerald Lake, the architectural marvel of the Natural Bridge, and towering falls.",
        attractions: ["Emerald Lake", "Natural Bridge", "Takakkaw Falls"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770552357/travel-project/rjh8pga5rxzidejpc1v0.mp4',
        stat: "Yoho Valley"
    },
    {
        id: 'waterton',
        park: "Waterton National Park",
        parkImage: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770807208/mustimage6_g58keo.png",
        subtitle: "Where Mountains Meet Prairie",
        description: "A unique UNESCO World Heritage site where the prairies abruptly meet the peaks. Explore the colorful Red Rock Canyon.",
        attractions: ["Red Rock Canyon", "Cameron Lake", "Prince of Wales Hotel", "Waterton Lake"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770552327/travel-project/h4xkz5vmqk4x1tmrmqz7.mp4',
        stat: "UNESCO Site"
    },
    {
        id: 'kootenay',
        park: "Kootenay National Park",
        parkImage: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770807209/mustimage5_hiyfbm.png",
        subtitle: "Land of Contrasts",
        description: "From the icy waters of majestic rivers to the steaming comfort of Radium Hot Springs and Paint Pots.",
        attractions: ["Marble Canyon", "Paint Pots", "Radium Hot Springs"],
        video: 'https://res.cloudinary.com/df6zfllcw/video/upload/v1770748795/Kootenay_new_zioaxf.mp4',
        stat: "Hot Springs"
    }
];

import SectionHeading from './SectionHeading';

const MustSeeLocations = () => {
    const { theme } = useThemeStore();
    const sectionRef = useRef(null);
    const mediaRef = useRef(null);
    const contentRef = useRef(null);

    const [activeId, setActiveId] = useState('banff');

    // Derived state
    const activeLocation = locations.find(l => l.id === activeId) || locations[0];
    const isWinter = theme === 'winter';
    const activeIndex = locations.findIndex(l => l.id === activeId);

    // Theme Colors (Dynamic CSS Variables)
    const colors = {
        text: 'text-[var(--color-primary)]',
        textLight: 'text-[var(--color-primary-light)]',
        bg: 'bg-[var(--color-primary)]',
        border: 'border-[var(--color-primary)]',
        gradientFrom: 'from-[var(--color-primary)]',
        activeBg: 'bg-[var(--color-primary)]/10',
    };

    // Handle Hover Switch
    const handleMouseEnter = (id) => {
        if (activeId === id) return;
        // We allow rapid switching naturally, but use a small debounce feel via GSAP overwrite
        setActiveId(id);
    };

    // Video Auto-Advance (only if user isn't hovering actively, but for simplicity we keep it linear)
    const handleVideoEnd = () => {
        const nextIndex = (activeIndex + 1) % locations.length;
        setActiveId(locations[nextIndex].id);
    };

    // Animations
    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        // 1. Text Content Reveal (Fast & Snappy)
        tl.fromTo(contentRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, overwrite: 'auto' }
        );

        // 2. Video Transition (Smoother)
        tl.fromTo(mediaRef.current,
            { opacity: 0.5, scale: 1.05 },
            { opacity: 1, scale: 1, duration: 0.8, overwrite: 'auto' },
            "<" // Start at same time
        );

        return () => tl.kill();
    }, [activeId]);

    // Initial Stagger
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.stagger-item',
                { x: -30, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 relative overflow-hidden bg-[#fdfdfc]">
            {/* Background Ambience */}
            <div className={`absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[150px] opacity-20 pointer-events-none transition-colors duration-1000 bg-[var(--color-primary-light)]`} />
            <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-1000 bg-[var(--color-primary)]`} />

            <div className="max-w-[1500px] mx-auto px-6 relative z-10">
                {/* Header */}
                <SectionHeading
                    tag="Destinations"
                    title={<>Wild Rockies’ <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Must-See Locations</span></>}
                    align="center"
                />

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 min-h-[600px]">

                    {/* Left Panel: Navigation List */}
                    <div className="xl:col-span-4 flex flex-col justify-center gap-2 order-2 xl:order-1">
                        {locations.map((loc, idx) => (
                            <div
                                key={loc.id}
                                onMouseEnter={() => handleMouseEnter(loc.id)}
                                className={`stagger-item group relative p-5 rounded-xl cursor-default transition-all duration-300 border-l-4 ${activeId === loc.id
                                    ? `bg-white shadow-lg ${colors.border} translate-x-2`
                                    : 'bg-transparent border-transparent hover:bg-white/40 hover:pl-2'
                                    }`}
                            >
                                <div className="flex items-center gap-5">
                                    <div className="flex-grow">
                                        <h3 className={`text-lg font-bold uppercase tracking-wide transition-colors ${activeId === loc.id ? colors.text : 'text-gray-400 group-hover:text-gray-600'
                                            }`}>
                                            {loc.park}
                                        </h3>
                                        <div className={`overflow-hidden transition-all duration-300 ${activeId === loc.id ? 'max-h-12 opacity-100 mt-1' : 'max-h-0 opacity-0'
                                            }`}>
                                            <p className={`text-xs font-semibold uppercase tracking-wider ${colors.textLight}`}>
                                                {loc.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Active Arrow */}
                                    <ArrowRight
                                        size={18}
                                        className={`transition-all duration-300 ${activeId === loc.id ? `${colors.text} opacity-100 translate-x-0` : 'opacity-0 -translate-x-4'
                                            }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Panel: Cinematic Stage */}
                    <div className="xl:col-span-8 relative rounded-[2rem] overflow-hidden shadow-2xl h-[500px] xl:h-auto order-1 xl:order-2 group bg-black">

                        {/* Video Layer */}
                        <div className="absolute inset-0 w-full h-full">
                            <video
                                key={`video-${activeId}`} // Ensures exact video replacement
                                ref={mediaRef}
                                src={activeLocation.video}
                                autoPlay
                                muted
                                playsInline
                                loop
                                onEnded={handleVideoEnd}
                                className="w-full h-full object-cover opacity-90 transition-transform duration-[4s] ease-out scale-100 group-hover:scale-110"
                            />
                            {/* Cinematic Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        </div>

                        {/* Top Gauge */}
                        <div className="absolute top-8 left-8 z-20">
                            <div className="bg-black/20 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full animate-pulse bg-[var(--color-primary-light)]`} />
                                <span className="text-white/90 text-[10px] font-bold tracking-[0.2em] uppercase">
                                    {activeLocation.stat}
                                </span>
                            </div>
                        </div>

                        {/* Content Overlay */}
                        <div ref={contentRef} className="absolute bottom-0 left-0 right-0 p-8 md:p-12 xl:p-16 text-white z-20">
                            <div className="max-w-3xl">
                                <div className="mb-6 drop-shadow-xl">
                                    <img
                                        src={activeLocation.parkImage}
                                        alt={activeLocation.park}
                                        className="h-12 md:h-16 xl:h-24 w-auto object-contain"
                                    />
                                </div>

                                <div className="flex flex-col md:flex-row gap-8 items-end justify-between">
                                    <p className="md:w-2/3 text-base md:text-lg text-white/90 font-light leading-relaxed border-l-2 border-white/30 pl-5">
                                        {activeLocation.description}
                                    </p>

                                    {/* Glass Tags */}
                                    <div className="flex flex-wrap md:flex-col gap-2 md:items-end">
                                        {activeLocation.attractions.map((attr, idx) => (
                                            <span
                                                key={idx}
                                                className={`px-3 py-1.5 rounded-md text-[10px] md:text-xs font-bold uppercase tracking-wider backdrop-blur-md border transition-all ${idx === 0
                                                    ? 'bg-black/40 text-white border-white/20'
                                                    : 'bg-black/40 text-white border-white/20'
                                                    }`}
                                            >
                                                {attr}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MustSeeLocations;








