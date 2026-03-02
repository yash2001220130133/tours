// import React, { useState } from 'react';
// import { Instagram } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// const initialPosts = [
//     { id: 1, src: "/Yoho/Natural Bridge.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
//     { id: 2, src: "/Yoho/takakkaw falls.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
//     { id: 3, src: "/Yoho/sneha-chandrashekar-jRA9YssvgGk-unsplash.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
//     { id: 4, src: "/Yoho/sneha-chandrashekar-zqmxz18JZ9c-unsplash.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
//     { id: 5, src: "/jut9.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
//     { id: 6, src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1740&auto=format&fit=crop", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
// ];



// const InstagramFeed = () => {
//     const [posts] = useState(initialPosts);


//     return (
//         <section className="py-20 bg-white">
//             <div className="max-w-7xl mx-auto px-4">

//                 {/* Header Section */}
//                 <div className="text-center mb-16 relative">
//                     <div className="flex flex-col items-center">
//                         <div className="p-4 bg-white rounded-full shadow-sm mb-6">
//                             <Instagram size={40} strokeWidth={1.5} className="text-[var(--color-primary)]" />
//                         </div>
//                         <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary)] mb-4 font-impact tracking-wide">
//                             Share your adventure
//                         </h2>
//                         <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
//                             Tag us on Instagram to get featured
//                             <span className="block text-[var(--color-primary)] font-bold mt-1 text-xl tracking-tight">
//                                 @Wildnorthernjourney
//                             </span>
//                         </p>
//                     </div>
//                 </div>

//                 {/* Grid Layout */}
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
//                     <AnimatePresence>
//                         {posts.map((post) => (
//                             <motion.a
//                                 href={post.link}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 layout
//                                 initial={{ opacity: 0, scale: 0.9 }}
//                                 animate={{ opacity: 1, scale: 1 }}
//                                 key={post.id}
//                                 className="relative group overflow-hidden rounded-xl aspect-[4/5] bg-gray-200 cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
//                             >
//                                 <img
//                                     src={post.src}
//                                     alt="Instagram post"
//                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                 />

//                                 {/* Hover Overlay */}
//                                 <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-4">
//                                     <Instagram className="text-white mb-2 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300" size={28} />
//                                     <span className="text-white font-bold text-sm md:text-base tracking-wide uppercase">
//                                         {post.user}
//                                     </span>
//                                     <div className="mt-4 px-4 py-1.5 bg-white/20 rounded-full border border-white/30">
//                                         <span className="text-white text-[10px] md:text-xs font-medium">VIEW POST</span>
//                                     </div>
//                                 </div>
//                             </motion.a>
//                         ))}
//                     </AnimatePresence>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default InstagramFeed;










import React from 'react';
import { Instagram, ExternalLink, Heart, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const initialPosts = [
    { id: 1, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607356/instaimage1_rs1iia.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
    { id: 2, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607370/instaimage2_o5ybld.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
    { id: 3, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607391/instaimage3_hgloxc.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
    { id: 4, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607406/instaimage4_c02itv.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
    { id: 5, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607682/instaimage5_vr42iv.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
    { id: 6, src: "https://res.cloudinary.com/df6zfllcw/image/upload/v1771607701/instaimage6_xm1o6q.jpg", user: "@Wildnorthernjourney", link: "https://instagram.com/Wildnorthernjourney" },
];

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

import SectionHeading from './SectionHeading';

const InstagramFeed = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">

                {/* Header Section */}
                <SectionHeading
                    tag="Social Feed"
                    title={<>Share your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">adventure</span></>}
                    subtitle={<>Tag us on Instagram to get featured <span className="block text-[var(--color-primary)] font-bold mt-1 text-xl tracking-tight">@Wildnorthernjourney</span></>}
                    align="center"
                />
                {/* Grid Layout */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {initialPosts.map((post) => (
                        <motion.a
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            variants={itemVariants}
                            key={post.id}
                            className="group relative block aspect-[4/5] rounded-[1rem] overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Main Image */}
                            <img
                                src={post.src}
                                alt="Instagram adventure"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />

                            {/* Glass Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="flex gap-3">
                                            <Heart className="text-white fill-white" size={20} />
                                            <MessageCircle className="text-white fill-white" size={20} />
                                        </div>
                                        <div className="h-[1px] flex-1 bg-white/30" />
                                    </div>

                                    <p className="text-white font-medium text-sm mb-1 opacity-80">Shared by</p>
                                    <p className="text-white font-bold text-xl flex items-center gap-2">
                                        {post.user} <ExternalLink size={16} className="opacity-60" />
                                    </p>

                                    <div className="mt-6 w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-center text-white text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300">
                                        View Story
                                    </div>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>


            </div>
        </section>
    );
};

export default InstagramFeed;