import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const ReviewCard = ({ review }) => {
    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                size={14}
                className={i < rating ? 'text-amber-500 fill-current' : 'text-gray-300'}
            />
        ));
    };

    const getSourceIcon = (source) => {
        if (source === 'tripadvisor') {
            return (
                <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 bg-[#00AA6C] rounded-full flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-4-8c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm8 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 1-1zm-4 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                            <circle cx="8" cy="12" r="2" />
                            <circle cx="16" cy="12" r="2" />
                        </svg>
                    </div>
                    <span className="text-[10px] font-semibold text-gray-400">TripAdvisor</span>
                </div>
            );
        } else if (source === 'google') {
            return (
                <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 flex items-center justify-center">
                        <svg viewBox="0 0 48 48" className="w-4 h-4">
                            <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                            <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                            <path fill="#EA4335" d="M24 48c6.48 0 11.95-2.13 15.93-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.2 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                        </svg>
                    </div>
                    <span className="text-[10px] font-semibold text-gray-400">Google</span>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col h-[280px] relative hover:shadow-md transition-shadow duration-300">
            {/* Quote Icon - More subtle */}
            <div className="absolute top-6 right-6 text-gray-100">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V3H19.017C20.6739 3 22.017 4.34315 22.017 6V15C22.017 16.6569 20.6739 18 19.017 18H16.017V21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 7.55228 5.0166 7V3H10.0166C11.6735 3 13.0166 4.34315 13.0166 6V15C13.0166 16.6569 11.6735 18 10.0166 18H7.0166V21H5.0166Z" />
                </svg>
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-3">
                {renderStars(review.rating)}
            </div>

            {/* Title */}
            <h4 className="text-base font-bold text-[var(--color-primary)] mb-2 pr-8 line-clamp-1">{review.title}</h4>

            {/* Content */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                "{review.content}"
            </p>

            {/* Footer */}
            <div className="flex items-end justify-between mt-auto pt-2 border-t border-gray-50">
                <div>
                    <p className="font-bold text-gray-900 text-sm">{review.author}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">{review.location}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                    {getSourceIcon(review.source)}
                    <span className="text-[10px] text-gray-400">{review.date}</span>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;