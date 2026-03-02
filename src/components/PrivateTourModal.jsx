import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createEnquiry } from '../api/services';
import { X, Send } from 'lucide-react';
import { toast } from 'react-toastify';

const PrivateTourModal = ({ onClose }) => {
    const { register, handleSubmit } = useForm();
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            await createEnquiry({
                ...data,
                fromDate: data.fromDate,
                tillDate: data.tillDate,
                ageGroup: {
                    adult: parseInt(data.adults || 0),
                    child: parseInt(data.children || 0),
                    infant: parseInt(data.infants || 0)
                }
            });
            toast.success('Enquiry Submitted Successfully!');
            onClose();
        } catch (error) {
            toast.error('Failed to submit enquiry');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="p-6 border-b flex justify-between items-center bg-gray-50 sticky top-0 z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-[var(--color-primary)]">Private Tour Enquiry</h2>
                        <p className="text-sm text-gray-500">Customized experience for your group</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full"><X /></button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                            <input {...register('name', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                            <input {...register('email', { required: true })} type="email" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="john@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                            <input {...register('phone', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="+1 234 567 890" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Total People</label>
                            <input {...register('numberOfPeople', { required: true })} type="number" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" placeholder="4" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Group Composition</label>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="text-xs text-gray-500 block mb-1">Adults (12+)</label>
                                <input {...register('adults')} type="number" defaultValue={0} className="w-full border p-2 rounded" />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs text-gray-500 block mb-1">Children (2-11)</label>
                                <input {...register('children')} type="number" defaultValue={0} className="w-full border p-2 rounded" />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs text-gray-500 block mb-1">Infants (0-2)</label>
                                <input {...register('infants')} type="number" defaultValue={0} className="w-full border p-2 rounded" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Desired Location / Itinerary</label>
                        <textarea {...register('location', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none min-h-[100px]" placeholder="I want to visit Banff and Lake Louise..."></textarea>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">From Date</label>
                            <input {...register('fromDate', { required: true })} type="date" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Till Date</label>
                            <input {...register('tillDate', { required: true })} type="date" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none" />
                        </div>
                    </div>

                    <button disabled={isLoading} type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg flex items-center justify-center gap-2 transform active:scale-95 transition-all">
                        {isLoading ? 'Submitting...' : <><Send size={20} /> Submit Enquiry</>}
                    </button>
                    <p className="text-center text-xs text-gray-400">We usually reply within 24 hours.</p>
                </form>
            </div>
        </div>
    );
};

export default PrivateTourModal;
