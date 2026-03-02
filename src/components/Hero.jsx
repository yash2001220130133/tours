import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useThemeStore from '../store/themeStore';


const Hero = ({
    height = "h-[90vh]",
}) => {
    const { theme } = useThemeStore();
    const isWinter = theme === 'winter';

    // State for video and loading
    const [videoUrl, setVideoUrl] = useState(null);
    const [isVideoReady, setIsVideoReady] = useState(false);

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const { getHeroVideo } = await import('../api/services');
                const season = isWinter ? 'winter' : 'summer';
                const res = await getHeroVideo(season);
                if (res.data.success && res.data.data && res.data.data.url) {
                    setVideoUrl(res.data.data.url);
                }
            } catch (error) {
                console.log("Using default video source");
            }
        };
        fetchVideo();
    }, [isWinter]);

    const defaultVideoSource = isWinter ? 'http://45.87.43.205/assets/Homebannerwinter.mp4' : 'http://45.87.43.205/assets/Homebannersummer.mp4';
    const fallbackImage = isWinter
        ? 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=2070&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop';

    const videoSource = videoUrl || defaultVideoSource;

    return (
        <section className="flex flex-col w-full">
            <div className="relative w-full group overflow-hidden bg-gray-900 aspect-video md:h-screen min-h-[500px]">
                {/* Fallback Static Image (Shown while video loads) */}
                <div className={`absolute inset-0 transition-opacity duration-1000 ${isVideoReady ? 'opacity-0' : 'opacity-100'}`}>
                    <img
                        src={fallbackImage}
                        alt="Hero Placeholder"
                        className="w-full h-full object-cover"
                    />
                    {/* Blurred Shimmer Effect */}
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-md animate-pulse" />
                </div>

                {/* Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsVideoReady(true)}
                    key={videoSource}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoReady ? 'opacity-100' : 'opacity-0'}`}
                >
                    <source src={videoSource} type="video/mp4" />
                </video>

                {/* Darker Overlay */}
                <div className="absolute inset-0 bg-black/35 z-0" />

                {/* Content Layer */}
                <div className="relative z-10 w-full h-full">
                    {/* Top Right Logo - 100% Real Canada */}
                    <div className="absolute top-12 right-6 md:right-20 text-right pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <img
                                src='/findyour100.png'
                                alt="100% Real Canada"
                                className="w-[280px] md:w-[380px] h-auto drop-shadow-2xl object-contain"
                            />
                        </motion.div>
                    </div>

                    {/* BOTTOM SECTION: Text ki jagah Image (findYour100) */}
                    <div className="absolute bottom-34 left-0 right-0 px-6 md:px-20 flex justify-end">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                            className="max-w-4xl"
                        >
                            <img
                                src='https://res.cloudinary.com/df6zfllcw/image/upload/v1770554891/travel-project/pgvdr6dkjgnneg4ap7oy.png'
                                alt="Find Your 100%"
                                className="w-[400px] md:w-[650px] lg:w-[800px] h-auto object-contain drop-shadow-2xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;