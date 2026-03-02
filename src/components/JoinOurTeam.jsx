"use client";
import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Heart,
    Mountain,
    Briefcase,
    Sparkles,
    Send,
    Target,
    Smile,
    Coffee,
    Award
} from 'lucide-react';
import PageHero from '../components/PageHero';

import SectionHeading from './SectionHeading';

const JoinOurTeam = () => {
    const perks = [
        {
            icon: Users,
            title: 'Friendly & Supportive',
            description: 'We’re an energetic team that feels like family.',
            color: 'bg-[var(--color-primary)]/5'
        },
        {
            icon: Mountain,
            title: 'Rockies Adventure',
            description: 'Bring the Canadian Rockies to life for visitors worldwide.',
            color: 'bg-emerald-50'
        },
        {
            icon: Coffee,
            title: 'Work Hard, Have Fun',
            description: 'We celebrate hard work and good vibes alike.',
            color: 'bg-amber-50'
        },
        {
            icon: Target,
            title: 'Growth & Learning',
            description: 'Adventure isn’t just for guests — it’s for our team too!',
            color: 'bg-indigo-50'
        }
    ];

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
    };

    return (
        <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-primary">
            {/* Background Atmosphere - Using the specific theme pattern from AboutUs */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
                <div className="absolute top-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
                <div className="absolute bottom-40 right-40 w-[500px] h-[500px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
            </div>

            <PageHero
                tag="Careers"
                heading={
                    <>
                        Start Your Next <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">
                            adventure
                        </span>
                    </>
                }
                subheading="Are you passionate about adventure and love being part of a team that works hard and has fun while doing it?"
                image="https://res.cloudinary.com/df6zfllcw/image/upload/v1771588014/travel-project/nisddqhzzegefzkhd15x.jpg"
                Icon={Briefcase}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10 py-24">

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div {...fadeInUp} className="space-y-10">
                        <div className="space-y-6">
                            <SectionHeading
                                tag="Join Our Family"
                                title={<>We Create <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Unforgettable Memories</span></>}
                                align="left"
                            />

                            <div className="space-y-6 text-gray-500 text-lg leading-relaxed font-medium">
                                <p>
                                    Are you passionate about adventure and love being part of a team that works hard and has fun while doing it? At <span className="text-[var(--color-primary)] font-bold">Wild Northern Journey</span>, we create unforgettable experiences for our guests — and enjoy every moment along the way!
                                </p>
                                <p>
                                    We’re a friendly, supportive, and energetic team that brings the Canadian Rockies to life for visitors from around the world. Every day is a new adventure, whether you’re helping guests plan their perfect trip or keeping everything running smoothly behind the scenes.
                                </p>
                                <p>
                                    Here, you’re not just joining a company — you’re joining a team that feels like family. We value creativity, enthusiasm, and teamwork, and we celebrate hard work and good vibes alike.
                                </p>
                                <p>
                                    Growth, learning, and adventure aren’t just for our guests — they’re for our team too! If you love people, the great outdoors, and being part of a positive, fast-paced, and fun work environment, we’d love to hear from you.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-8 rounded-[2rem] bg-white border border-[var(--color-primary)]/5 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.08)]">
                            <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/5 flex items-center justify-center text-[var(--color-primary)]">
                                <Smile size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-primary-light)]">Culture First</p>
                                <p className="text-[var(--color-primary)] font-black text-lg">Positive Energy. Always.</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {perks.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.6 }}
                                className="group relative bg-white p-10 rounded-[3rem] border border-[var(--color-primary)]/5 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.08)] hover:shadow-2xl transition-all duration-500 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-primary-light)]/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />

                                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-sm border border-white/50`}>
                                    <item.icon className="text-[var(--color-primary)]" size={24} />
                                </div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-[var(--color-primary-light)] mb-1">{item.title}</h4>
                                <p className="text-[15px] font-black text-[var(--color-primary)]">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Apply Section */}
                <motion.div
                    {...fadeInUp}
                    className="relative p-10 md:p-14 rounded-[3rem] bg-[var(--color-primary)] text-white overflow-hidden shadow-2xl text-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)] via-[var(--color-primary)] to-[var(--color-primary-light)] opacity-95" />
                    <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/5 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[var(--color-primary-light)]/20 rounded-full blur-[80px]" />

                    <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-8 shadow-inner">
                            <Send size={28} className="text-white transform -rotate-12 translate-x-1" />
                        </div>

                        <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
                            Ready to Start <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">The Journey?</span>
                        </h3>

                        <p className="text-white/80 text-base font-medium mb-10 leading-relaxed">
                            Send your resume and cover letter to our hiring team. We're looking forward to meeting you!
                        </p>

                        <div className="flex flex-col items-center gap-6">
                            <div className="space-y-1">
                                <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40">Email Us At</span>
                                <a
                                    href="mailto:info@wildnorthernjourney.com"
                                    className="block text-xl md:text-3xl font-black text-white hover:text-amber-300 transition-colors underline decoration-amber-500/50 underline-offset-8 decoration-2"
                                >
                                    info@wildnorthernjourney.com
                                </a>
                            </div>

                            <div className="pt-6 border-t border-white/10 mt-2 flex items-center gap-3">
                                <Sparkles className="text-amber-400 animate-pulse" size={16} />
                                <p className="text-[9px] font-black uppercase tracking-widest text-white/40">
                                    Only candidates eligible to work in Canada will be contacted.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default JoinOurTeam;