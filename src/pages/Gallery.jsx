import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';

// 1. Aapne yahan images ke links define kar diye
const GALLERY_LINKS = [
    { "id": 1, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585409/yoho-national-park-emerald-lake_q2dvos.jpg", "alt": "Emerald Lake Yoho", "category": "yoho" },
    { "id": 2, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/wild-northern-journey-bison-tour_fjnhqb.jpg", "alt": "Bison Tour", "category": "wildlife" },
    { "id": 3, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585408/wild-northern-journey-peyto-lake_vibgqn.jpg", "alt": "Peyto Lake", "category": "lakes" },
    { "id": 5, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/wild-northern-journey-castle-mountain_mmqbfg.jpg", "alt": "Castle Mountain", "category": "banff" },
    { "id": 6, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/lake-louise-wild-northern-journey_uvq7my.jpg", "alt": "Lake Louise", "category": "lakes" },
    { "id": 8, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585405/takakkaw-falls-wild-northern-journey_vcpzns.jpg", "alt": "Takakkaw Falls", "category": "yoho" },
    { "id": 9, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585407/wild-northern-journey-banff-avenue_hiv3tl.jpg", "alt": "Banff Avenue", "category": "banff" },
    { "id": 11, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585405/waterfowl-lakes-canadian-rockies_o1sgo8.jpg", "alt": "Waterfowl Lakes", "category": "lakes" },
    { "id": 12, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585404/rocky-mountains-wildlife-experience_kdwums.jpg", "alt": "Wildlife Experience", "category": "wildlife" },
    { "id": 14, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585404/radium-hot-springs-wild-northern-journey_hpiall.jpg", "alt": "Radium Hot Springs", "category": "kootney" },
    { "id": 15, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585403/lake-minnewanka-wild-northern-journey_chrs8v.jpg", "alt": "Lake Minnewanka", "category": "banff" },
    { "id": 16, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585403/northern-lights-reflection-lake_nu3nym.jpg", "alt": "Northern Lights", "category": "greenlights" },
    { "id": 17, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/natural-bridge-yoho-national-park_jilvp6.jpg", "alt": "Natural Bridge Yoho", "category": "yoho" },
    { "id": 18, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585401/frozen-bubbles-abraham-lake_r07kc7.jpg", "alt": "Frozen Bubbles", "category": "lakes" },
    { "id": 19, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/johnston-canyon-banff_ilyqij.jpg", "alt": "Johnston Canyon", "category": "banff" },
    { "id": 20, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/mountain-goat-jasper_gvpu5o.jpg", "alt": "Mountain Goat", "category": "wildlife" },
    { "id": 21, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585401/elk-in-banff-national-park_janamr.jpg", "alt": "Elk in Banff", "category": "wildlife" },
    { "id": 23, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/morants-curve-wild-northern-journey_bvfjig.jpg", "alt": "Morants Curve", "category": "banff" },
    { "id": 24, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/banff-gondola-alberta_sj04lu.jpg", "alt": "Banff Gondola", "category": "banff" },
    { "id": 25, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/moose-sighting-alberta_e0cqsc.jpg", "alt": "Moose Sighting", "category": "wildlife" },
    { "id": 26, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/morants-curve-train-view_qnzs2p.jpg", "alt": "Morants Curve Train", "category": "banff" },
    { "id": 27, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/columbia-icefield-skywalk_exu8hc.jpg", "alt": "Icefield Skywalk", "category": "icefield" },
    { "id": 28, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/emerald-lake-turquoise-water_qbgdvi.jpg", "alt": "Emerald Lake", "category": "yoho" },
    { "id": 29, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/moraine-lake-wild-northern-journey_pjzzsy.jpg", "alt": "Moraine Lake", "category": "lakes" },
    { "id": 30, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/columbia-icefield-skywalk-wild-northern-journey_tov8gz.jpg", "alt": "Skywalk View", "category": "icefield" },
    { "id": 32, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585398/moraine-lake-photography-tour_gmpibm.jpg", "alt": "Moraine Lake Photo", "category": "lakes" },
    { "id": 33, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/maligne-lake-spirit-island-view_yupebx.jpg", "alt": "Maligne Lake", "category": "jasper" },
    { "id": 34, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585398/bighorn-sheep-rocky-mountains_nrtedq.jpg", "alt": "Bighorn Sheep", "category": "wildlife" },
    { "id": 35, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/marble-canyon-kootenay_haqfwf.jpg", "alt": "Marble Canyon", "category": "kootney" },
    { "id": 36, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/banff-alberta-canadian-rockies_vz9x5a.jpg", "alt": "Banff Alberta", "category": "banff" },
    { "id": 37, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/abraham-lake-winter-tour-wild-northern-journey_kcmqjd.jpg", "alt": "Abraham Lake Tour", "category": "lakes" },
    { "id": 38, "src": "https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/abraham-lake-winter-tour_qdeuuc.jpg", "alt": "Abraham Lake Winter", "category": "lakes" }
]

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (image, index) => {
        setSelectedImage(image);
        setCurrentIndex(index);
    };

    return (
        <div className="min-h-screen bg-white">
            <PageHero
                tag="Captured Moments"
                heading="Visual Stories"
                subheading="Journey through the lens into the heart of the Canadian Rockies."
                image={GALLERY_LINKS[0].src} // Map se pehli image hero me use kar li
                Icon={Camera}
            />

            <div className="container mx-auto px-4 py-24">
                <SectionHeading
                    tag="Gallery"
                    title={<>Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Visual Stories</span></>}
                    subtitle="A collection of breathtaking moments captured across the Canadian Rockies, from turquoise lakes to untamed wildlife."
                    align="center"
                />

                {/* 2. Yahan images map ho rahi hain */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    {GALLERY_LINKS.map((image, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.02 }}
                            className="group break-inside-avoid relative rounded-xl overflow-hidden bg-gray-100 cursor-zoom-in shadow-sm border border-gray-100"
                            onClick={() => openLightbox(image, index)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                <span className="text-white text-xs font-bold uppercase tracking-widest">{image.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox logic remains the same */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-5 right-5 text-white"><X size={32} /></button>
                        <img
                            src={selectedImage.src}
                            alt="Selected"
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;