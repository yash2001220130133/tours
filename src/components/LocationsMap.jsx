import React from 'react';
import { motion } from 'framer-motion';
import mapImage from '../assets/maapp.png';

const LocationsMap = () => {
    return (
        <section className="pb-0 overflow-hidden relative bg-[#f9f9f9]">
            <div className="w-full flex flex-col lg:flex-row items-stretch min-h-[600px]">

                {/* Left Side: Text Content - Centered Perfectly */}
                <div className="w-full lg:w-[55%] p-6 lg:p-16 flex items-center justify-center">
                    {/* Content Wrapper */}
                    <div className="max-w-2xl w-full relative">

                        {/* Background Logo - Centered in parent */}
                        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center mt-14">
                            <img
                                src="https://res.cloudinary.com/df6zfllcw/image/upload/v1770807365/WNJ_TransparentGreen_1_u7w5w6.png"
                                alt=""
                                className="w-[50%] h-auto object-contain opacity-[0.4] brightness-100"
                            />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10 text-center lg:text-left" // Added text-center for mobile, left for desktop
                        >
                            <h2 className="text-5xl md:text-7xl font-black text-[var(--color-primary)] mb-8 leading-tight font-impact tracking-wide">
                                Proudly Canada's <span className="text-[var(--color-primary)] opacity-40">#1</span>
                            </h2>

                            <div className="space-y-6 text-lg text-gray-800 font-medium leading-relaxed">
                                <p>
                                    Come and experience the Canadian Rockies the way they were meant to be seen. From towering peaks to turquoise lakes, we take you beyond the ordinary and into nature at its most breathtaking.
                                </p>
                                <p>
                                    Feel the cool mist rising from powerful waterfalls in Yoho. Watch sunlight dance across the crystal-clear waters of Lake Louise and Moraine Lake. Breathe in the fresh alpine air as you journey through Banff and Jasper, where glaciers, wildlife, and endless mountain vistas surround you. Discover the quiet beauty of Kootenay’s dramatic canyons and the wide-open landscapes of Waterton, where prairie meets mountain.
                                </p>
                                <p className="text-[var(--color-primary)] font-bold">
                                    Experience Canada’s wilderness with us—discover the best of the Rockies, moments to remember forever.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Right Side: Map Image - Centered */}
                <div className="w-full lg:w-[45%] flex items-center justify-center">
                    <img
                        src={'https://res.cloudinary.com/df6zfllcw/image/upload/v1770807589/mapimage2_mnqhkk.jpg'}
                        alt="Map of Canadian Rockies"
                        className="w-full h-auto block object-contain"
                    />
                </div>

            </div>
        </section>
    );
};

export default LocationsMap;