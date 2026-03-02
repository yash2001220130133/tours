import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createReview } from '../api/services';
import { Star, X } from 'lucide-react';
import { toast } from 'react-toastify';

const AddReviewModal = ({ packageId, onClose, onSuccess }) => {
    const { register, handleSubmit, setValue, watch } = useForm();
    const [rating, setRating] = useState(5);
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            await createReview(packageId, { ...data, rating });
            toast.success('Review Submitted!');
            if (onSuccess) onSuccess();
            onClose();
        } catch (error) {
            const msg = error.response?.data?.message || 'Failed to submit review';
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Write a Review</h3>
                    <button onClick={onClose}><X /></button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-2">Rating</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    type="button"
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={`${star <= rating ? 'text-amber-500' : 'text-gray-300'}`}
                                >
                                    <Star className="fill-current w-8 h-8" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Your Review</label>
                        <textarea
                            {...register('comment', { required: true })}
                            className="w-full border rounded-lg p-3 min-h-[120px]"
                            placeholder="Share your experience..."
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#1b4267] text-white font-bold py-3 rounded-lg hover:bg-[#15324d] disabled:opacity-50"
                    >
                        {isLoading ? 'Submitting...' : 'Submit Review'}
                    </button>
                    <p className="text-xs text-center text-gray-500 mt-2">
                        Only users who have booked this tour can submit a review.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AddReviewModal;
