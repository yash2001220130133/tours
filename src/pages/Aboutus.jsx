"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Compass,
    Users,
    Car,
    Heart,
    Mountain,
    Leaf,
    Users2,
    Shield,
    Gem,
    ArrowRight,
    Star
} from "lucide-react";
import PageHero from "../components/PageHero";

const sectionVariants = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const AboutUs = () => {
    const whyChooseItems = [
        {
            icon: Users2,
            title: "Expert Local Guides",
            desc: "Knowledgeable, friendly guides who share insider tips and fascinating stories."
        },
        {
            icon: Car,
            title: "Comfortable Transportation",
            desc: "Private SUVs and vans, hotel pickup and drop-off, and all park access included."
        },
        {
            icon: Shield,
            title: "Safety First",
            desc: "Guides trained in first aid, winter-ready vehicles, and strict wildlife safety practices."
        },
        {
            icon: Leaf,
            title: "Sustainable Travel",
            desc: "We follow Leave No Trace principles, support local communities, and minimize our environmental impact."
        },
        {
            icon: Gem,
            title: "Customized Experiences",
            desc: "Private, shared, and group tours designed to suit all ages, activity levels, and preferences."
        }
    ];

    const userImages = {
        banner: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459239/aboutusbanner_vhtaax.avif",
        story: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif",
        // Reusing the same high-quality assets to ensure brand consistency
    };

    return (
        <div className="min-h-screen bg-[#fcfdfd] relative overflow-hidden font-['Nirmala_UI',_sans-serif] text-left">
            {/* Soft atmospheric backgrounds */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-50 rounded-full blur-[100px] opacity-40 -translate-y-1/2 translate-x-1/3" />
                <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-[120px] opacity-30 -translate-x-1/2" />
            </div>

            <PageHero
                tag="Our Story"
                heading={
                    <span className="font-impact uppercase tracking-tight text-white leading-none">
                        Wild Northern <br />
                        <span className="text-transparent italic bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 font-serif font-light lowercase">
                            Journey
                        </span>
                    </span>
                }
                subheading="Born from a genuine love for travel and a deep connection to nature."
                image={userImages.banner}
                Icon={Mountain}
            />

            <div className="max-w-6xl mx-auto  relative z-10 py-16 text-left">

                {/* 01. THE GENESIS - Compact Editorial */}
                <motion.section
                    {...sectionVariants}
                    className="grid lg:grid-cols-12 gap-10 items-center mb-24 text-left"
                >
                    <div className="lg:col-span-5 space-y-6 text-left">
                        <div className="flex items-center gap-3 text-amber-600 font-black uppercase tracking-[0.3em] text-[10px]">
                            <span className="w-8 h-[2px] bg-amber-400 rounded-full" />
                            The Beginning
                        </div>
                        <h2 className="text-4xl font-impact uppercase text-[var(--color-primary)] leading-tight text-left">
                            A Personal <br /> <span className="text-amber-500 italic font-serif font-light lowercase">Exploration</span>
                        </h2>
                        <div className="space-y-4 text-gray-600 text-base leading-relaxed text-left font-lg">
                            <p>
                                Wild Northern Journey was born from a genuine love for travel and a deep connection to nature. After exploring Canada from coast to coast and visiting destinations across the United States, it became clear that <span className="text-[var(--color-primary)] font-bold">nowhere compares to the Canadian Rockies.</span>
                            </p>
                            <p className="text-gray-500 text-lg">
                                The scale, stillness, and raw beauty of this region create an experience that stays with you long after the journey ends. What began as personal exploration—winding mountain roads, turquoise lakes, dramatic peaks, and untouched wilderness—slowly shaped a bigger purpose.
                            </p>
                        </div>
                    </div>
                    <div className="lg:col-span-7 relative group text-left">
                        <div className="relative aspect-[16/10] rounded-[1.5rem] overflow-hidden shadow-xl border-4 border-white">
                            <img
                                src={userImages.banner}
                                alt="Canadian Rockies"
                                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                </motion.section>

                {/* 02. THE VISION - Focused Theme */}
                <motion.section
                    {...sectionVariants}
                    className="relative mb-24 text-left overflow-hidden rounded-[2.5rem] bg-[var(--color-primary)] shadow-xl"
                >
                    <div className="relative z-10 grid lg:grid-cols-2 text-left">
                        <div className="p-10 md:p-14 space-y-8 text-left border-b lg:border-b-0 lg:border-r border-white/5">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10">
                                <Compass className="w-7 h-7 text-amber-400" />
                            </div>
                            <h2 className="text-4xl font-impact uppercase text-white leading-tight text-left">
                                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 italic font-serif font-light lowercase">Vision</span>
                            </h2>
                            <p className="text-white/80 text-lg leading-relaxed font-light text-left">
                                That’s when the vision formed: to create meaningful journeys that allow others to experience these landscapes in a thoughtful, unhurried way.
                            </p>
                        </div>
                        <div className="p-10 md:p-14 space-y-6 bg-white/5 text-left">
                            <div className="space-y-6 text-white/90 text-[15px] leading-relaxed font-medium text-left">
                                <p>
                                    Based in Calgary, Wild Northern Journey was established to share the Rockies with care, comfort, and authenticity.
                                </p>
                                <div className="grid grid-cols-2 gap-6 text-left">
                                    <div className="space-y-1">
                                        <h4 className="text-amber-400 font-impact text-lg uppercase">Guided Experience</h4>
                                        <p className="text-white/60 text-[12px]">Across Banff, Jasper, Yoho, Kootenay, & Waterton Lakes.</p>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-amber-400 font-impact text-lg uppercase">Local treasures</h4>
                                        <p className="text-white/60 text-[12px]">Bringing guests closer to iconic viewpoints & hidden spots.</p>
                                    </div>
                                </div>
                                <p className="pt-4 border-t border-white/10 text-white/70 italic text-sm">
                                    Every tour is designed to balance safety, comfort, and connection with the environment.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* 03. THE GUEST EXPERIENCE - Card Layout */}
                <motion.section
                    {...sectionVariants}
                    className="grid lg:grid-cols-2 gap-12 items-center mb-24 text-left"
                >
                    <div className="relative text-left">
                        <div className="rounded-[1.5rem] overflow-hidden shadow-lg border border-gray-100 aspect-video lg:aspect-square">
                            <img src={userImages.story} className="w-full h-full object-cover" alt="Rockies Experience" />
                        </div>
                        <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl bg-white shadow-xl border border-gray-50 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                                <Star size={20} fill="currentColor" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-primary)]">Moments of Awe</span>
                        </div>
                    </div>
                    <div className="space-y-6 text-left">
                        <div className="flex items-center gap-3 text-amber-600 font-black uppercase tracking-[0.3em] text-[10px]">
                            <span className="w-8 h-[2px] bg-amber-400 rounded-full" />
                            Our Approach
                        </div>
                        <h2 className="text-4xl font-impact uppercase text-[var(--color-primary)] leading-tight text-left">
                            Thoughtful <br /> <span className="text-amber-500 italic font-serif font-light lowercase">Unhurried</span>
                        </h2>
                        <div className="space-y-4 text-gray-600 text-base leading-relaxed text-left font-medium">
                            <p>
                                We focus on small groups and private tours, so each guest receives <span className="text-[var(--color-primary)] font-bold">personal attention and flexibility.</span>
                            </p>
                            <p className="text-gray-500 text-sm">
                                Our local guides combine deep regional knowledge with genuine passion, sharing stories, insights, and perspectives that go beyond standard sightseeing. Their expertise transforms every trip into an immersive experience rooted in respect for nature.
                            </p>
                            <p className="p-6 rounded-[1rem] bg-gray-50 border border-gray-100 text-[var(--color-primary)] font-bold text-[15px] italic">
                                "With Wild Northern Journey, you don’t just visit the Rockies—you connect with them."
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* MISSION QUOTE - Sleek */}
                <motion.section
                    {...sectionVariants}
                    className="mb-24 text-left"
                >
                    <div className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-sm border border-gray-100 text-left relative overflow-hidden text-center">
                        <p className="text-gray-700 text-2xl md:text-3xl font-impact uppercase leading-tight text-center relative z-10">
                            "Each journey is crafted to create <span className="text-amber-500">lasting memories</span>, meaningful moments, and a deeper appreciation for Canada’s landscapes."
                        </p>
                        <div className="mt-8 flex flex-col items-center gap-4 relative z-10">
                            <div className="w-16 h-[2px] bg-amber-200 rounded-full" />
                            <p className="text-gray-500 text-sm italic text-center max-w-xl">
                                This is how Wild Northern Journey began: through exploration, passion, and a commitment to sharing the true spirit of the Rockies.
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* WHY CHOOSE US - Compact Grid */}
                <motion.section
                    {...sectionVariants}
                    className="mb-16 text-left"
                >
                    <div className="text-center mb-12">
                        <span className="text-amber-600 font-black uppercase tracking-[0.4em] text-[10px]">The Excellence</span>
                        <h2 className="text-4xl font-impact uppercase text-[var(--color-primary)] mt-2">
                            Why Choose <span className="text-amber-500 italic font-serif font-light lowercase underline decoration-amber-200/50 underline-offset-8">Us?</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                        {whyChooseItems.map((item, idx) => (
                            <div
                                key={idx}
                                className="p-8 rounded-[1.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group text-left"
                            >
                                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors duration-500">
                                    <item.icon size={20} />
                                </div>
                                <h3 className="text-lg font-impact uppercase text-[var(--color-primary)] mb-2 tracking-wide text-left">{item.title}</h3>
                                <p className="text-gray-500 text-[14px] leading-relaxed text-left font-medium">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                        {/* FINAL CTA - Compact */}
                        <div className="p-8 rounded-[1.5rem] bg-[var(--color-primary)] text-white shadow-lg relative overflow-hidden flex flex-col justify-center items-center text-center text-left">
                            <h3 className="text-xl font-impact uppercase mb-3 relative z-10 text-white">Join Our Journey</h3>
                            <p className="text-white/70 text-sm font-medium mb-6 relative z-10">
                                Explore, connect, and discover the Rockies like never before.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-2.5 bg-white text-[var(--color-primary)] font-black rounded-lg text-[10px] uppercase tracking-widest shadow-md"
                            >
                                Get Started
                            </motion.button>
                        </div>
                    </div>
                </motion.section>

                {/* Simplified Footer Signature */}
                <div className="pt-12 border-t border-gray-100 flex flex-col items-center gap-4 text-left">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[var(--color-primary)] border border-gray-100">
                        <Mountain size={20} />
                    </div>
                    <div className="text-center">
                        <p className="text-[10px] font-bold text-gray-300 tracking-[0.5em] uppercase">© 2024 Wild Northern Journey Inc.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;