import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const ImageGallery = ({ images, title }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const openLightbox = (index) => {
        setSelectedImage(index);
        setIsLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
        document.body.style.overflow = 'auto';
    };

    const nextImage = () => {
        setSelectedImage((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <>
            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Main Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="md:col-span-2 lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-2xl 
                    cursor-pointer group gallery-image"
                    onClick={() => openLightbox(0)}
                >
                    <img
                        src={images[0]}
                        alt={`${title} - Image 1`}
                        className="w-full h-72 md:h-96 lg:h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300
                        flex items-center justify-center">
                        <ZoomIn size={48} className="text-white opacity-0 group-hover:opacity-100 
                                       transform scale-75 group-hover:scale-100 transition-all duration-300" />
                    </div>
                </motion.div>

                {/* Thumbnail Images */}
                {images.slice(1).map((image, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (index + 1) * 0.1 }}
                        className="relative overflow-hidden rounded-2xl cursor-pointer group gallery-image"
                        onClick={() => openLightbox(index + 1)}
                    >
                        <img
                            src={image}
                            alt={`${title} - Image ${index + 2}`}
                            className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300
                          flex items-center justify-center">
                            <ZoomIn size={32} className="text-white opacity-0 group-hover:opacity-100 
                                         transform scale-75 group-hover:scale-100 transition-all duration-300" />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 
                        flex items-center justify-center text-white hover:bg-white/20 
                        transition-colors z-50"
                        >
                            <X size={24} />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                prevImage();
                            }}
                            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full 
                        bg-white/10 flex items-center justify-center text-white 
                        hover:bg-white/20 transition-colors z-50"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                nextImage();
                            }}
                            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full 
                        bg-white/10 flex items-center justify-center text-white 
                        hover:bg-white/20 transition-colors z-50"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Main Image */}
                        <motion.img
                            key={selectedImage}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            src={images[selectedImage]}
                            alt={`${title} - Featured`}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg"
                            onClick={(e) => e.stopPropagation()}
                        />

                        {/* Image Counter */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/10 
                          px-4 py-2 rounded-full text-white text-sm backdrop-blur-sm">
                            {selectedImage + 1} / {images.length}
                        </div>

                        {/* Thumbnails */}
                        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
                            {images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedImage(index);
                                    }}
                                    className={`w-16 h-12 rounded-lg overflow-hidden transition-all duration-300 ${selectedImage === index
                                            ? 'ring-2 ring-amber-500 scale-105'
                                            : 'opacity-50 hover:opacity-100'
                                        }`}
                                >
                                    <img src={image} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ImageGallery;
