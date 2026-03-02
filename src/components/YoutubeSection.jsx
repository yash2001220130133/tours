import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Youtube, Play, X, Clock, ExternalLink, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import useThemeStore from '../store/themeStore';

const videos = [
    {
        id: "dQw4w9WgXcQ", // Video 1
        thumbnail: "https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif",
        title: "Banff & Beyond: Winter Magic",
        duration: "04:20",
        category: "Winter Expedition"
    },
    {
        id: "ScMzIvxBSi4", // Video 2
        thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop",
        title: "Summer Peaks & Turquoise Lakes",
        duration: "03:45",
        category: "Summer Adventure"
    },
    {
        id: "761ae_KDg_E", // Video 3
        thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
        title: "Wildlife of the Rockies",
        duration: "05:12",
        category: "Nature Documentary"
    },
    {
        id: "EngW7tLk6R8", // Video 4
        thumbnail: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop",
        title: "Hidden Gems: Yoho Park",
        duration: "06:30",
        category: "Local Secrets"
    },
    {
        id: "dQw4w9WgXcQ", // Video 5 (Example ID)
        thumbnail: "https://images.unsplash.com/photo-1434394354979-a235cd36269d?q=80&w=2051&auto=format&fit=crop",
        title: "The Icefields Parkway Drive",
        duration: "08:15",
        category: "Road Trip"
    },
    {
        id: "ScMzIvxBSi4", // Video 6 (Example ID)
        thumbnail: "https://images.unsplash.com/photo-1439396087961-99bc12bd0cd5?q=80&w=2070&auto=format&fit=crop",
        title: "Jasper: Dark Sky Preserve",
        duration: "05:50",
        category: "Night Sky"
    }
];

const YoutubeSection = () => {
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';
    const [activeVideo, setActiveVideo] = useState(null);

    return (
        <section className={`py-12 relative transition-colors duration-1000 bg-[var(--color-background)]`}>
            {/* Very Subtle Atmospheric Background Elements */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
                <div className={`absolute top-0 -right-20 w-80 h-80 rounded-full blur-[100px] transition-colors duration-1000 ${isWinter ? 'bg-amber-200/40' : 'bg-emerald-200/40'}`} />
                <div className={`absolute bottom-0 -left-20 w-80 h-80 rounded-full blur-[100px] transition-colors duration-1000 ${isWinter ? 'bg-blue-200/40' : 'bg-amber-200/40'}`} />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="text-center mb-8">
                    <SectionHeading
                        tag="WATCH OUR JOURNEY"
                        title={<>Cinematic <span className="text-[var(--color-primary)]">Vlogs</span></>}
                        subtitle="Explore Alberta's heart through curated 4K experiences."
                        align="center"
                    />
                </div>

                {/* Fixed 6 Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {videos.map((video, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="group relative cursor-pointer"
                            onClick={() => setActiveVideo(video.id)}
                        >
                            <div className="relative aspect-video rounded-lg overflow-hidden shadow-sm border border-black/5 transition-all duration-500 group-hover:shadow-xl group-hover:border-[var(--color-primary)]/20">
                                <img
                                    src={video.thumbnail}
                                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    alt={video.title}
                                />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                                {/* Center Play Icon */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:border-transparent">
                                        <Play fill="currentColor" size={16} className="ml-0.5" />
                                    </div>
                                </div>

                                {/* Info Tags */}
                                <div className="absolute top-2 left-2 flex gap-2">
                                    <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[7px] font-black text-white uppercase tracking-wider">
                                        {video.category}
                                    </span>
                                </div>

                                {/* Bottom Title */}
                                <div className="absolute bottom-0 left-0 right-0 p-3">
                                    <div className="flex items-center gap-1.5 text-white/60 text-[8px] font-bold mb-0.5">
                                        <Clock size={8} />
                                        <span>{video.duration}</span>
                                        <span className="h-0.5 w-0.5 rounded-full bg-white/30"></span>
                                        <span>4K</span>
                                    </div>
                                    <h4 className="text-white font-bold text-xs leading-tight group-hover:text-white transition-colors line-clamp-1">
                                        {video.title}
                                    </h4>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Youtube CTA */}
                <div className="mt-8 flex flex-col items-center">
                    <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href="https://youtube.com/@wildnorthernjourney"
                        target="_blank"
                        className="group relative flex items-center gap-3 bg-[var(--color-primary)] text-white px-6 py-3 rounded-md font-black text-[9px] uppercase tracking-[0.2em] transition-all hover:bg-black hover:shadow-lg shadow-sm"
                    >
                        <Youtube size={16} />
                        Visit Our Channel
                        <ExternalLink size={10} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={() => setActiveVideo(null)}
                    >
                        <button className="absolute top-6 right-6 p-4 text-white hover:text-red-500 transition-colors">
                            <X size={32} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default YoutubeSection;