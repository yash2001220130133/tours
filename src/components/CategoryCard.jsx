import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Snowflake,
    Mountain,
    Plane,
    Camera,
    Star,
    MountainSnow,
    Gift,
    ArrowRight
} from 'lucide-react';

const CategoryCard = ({ category, index = 0 }) => {
    const iconMap = {
        'snowflake': Snowflake,
        'mountain': Mountain,
        'plane': Plane,
        'camera': Camera,
        'star': Star,
        'mountain-snow': MountainSnow,
        'gift': Gift,
    };

    const IconComponent = iconMap[category.icon] || Mountain;

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.5,
                delay: index * 0.1
            }
        }
    };

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02 }}
            className="category-card group cursor-pointer rounded-xl overflow-hidden shadow-md"
        >
            <Link to={`/tours?category=${category.id}`} className="block">
                {/* Background Image */}
                <div className="relative h-80 overflow-hidden">
                    <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay: Changed from Blue to your Theme Green (#4E5A50) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2e3630] via-[#4E5A50]/50 to-transparent 
                         opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                        {/* Icon: Changed from Amber to Glassy White */}
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20
                          flex items-center justify-center mb-4 shadow-lg
                          transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#4E5A50]/80">
                            <IconComponent size={24} className="text-white" />
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl font-bold mb-1 tracking-wide">{category.name}</h3>
                        
                        {/* Subtitle/Count (Optional - creates a nice visual balance) */}
                        <p className="text-xs text-gray-300 uppercase tracking-widest mb-4 opacity-80">Explore</p>

                        {/* View Tours Link: Adjusted colors to match theme */}
                        <div className="flex items-center gap-2 text-sm font-bold text-white/90
                          translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 
                          transition-all duration-300 ease-out">
                            <span>View Tours</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default CategoryCard;