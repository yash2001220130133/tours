import React, { useEffect, useState } from 'react';
import { getEnquiries, replyToEnquiry } from '../../api/services';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, Clock } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';

const ManageEnquiries = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [selectedEnquiry, setSelectedEnquiry] = useState(null);
    const { register, handleSubmit, reset } = useForm();

    const fetchEnquiries = async () => {
        try {
            const res = await getEnquiries();
            setEnquiries(res.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const onReply = async (data) => {
        if (!selectedEnquiry) return;
        try {
            await replyToEnquiry(selectedEnquiry.id, data);
            toast.success('Reply sent successfully!');
            setSelectedEnquiry(null);
            reset();
            fetchEnquiries();
        } catch (error) {
            toast.error('Failed to send reply');
        }
    };

    return (
        <div className="flex h-[calc(100vh-100px)] gap-6">
            {/* List */}
            <div className="w-1/3 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b bg-gray-50 font-bold">Enquiries</div>
                <div className="overflow-y-auto flex-1">
                    {enquiries.map(enquiry => (
                        <div
                            key={enquiry.id}
                            onClick={() => setSelectedEnquiry(enquiry)}
                            className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${selectedEnquiry?.id === enquiry.id ? 'bg-amber-50 border-l-4 border-amber-500' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-semibold">{enquiry.name}</h4>
                                {enquiry.status === 'replied' ? <CheckCircle size={16} className="text-green-500" /> : <Clock size={16} className="text-amber-500" />}
                            </div>
                            <p className="text-sm text-gray-500 truncate">{enquiry.email}</p>
                            <p className="text-xs text-gray-400 mt-2">{new Date(enquiry.createdAt).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail & Reply */}
            <div className="flex-1 bg-white rounded-xl shadow-sm p-6 overflow-y-auto">
                {selectedEnquiry ? (
                    <div>
                        <div className="mb-6 pb-6 border-b">
                            <h2 className="text-2xl font-bold mb-4">Tour Enquiry Details</h2>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div><span className="text-gray-500">Location:</span> <span className="font-medium">{selectedEnquiry.location}</span></div>
                                <div><span className="text-gray-500">People:</span> <span className="font-medium">{selectedEnquiry.numberOfPeople}</span></div>
                                <div><span className="text-gray-500">Dates:</span> <span className="font-medium">{new Date(selectedEnquiry.fromDate).toLocaleDateString()} - {new Date(selectedEnquiry.tillDate).toLocaleDateString()}</span></div>
                                <div><span className="text-gray-500">Contact:</span> <span className="font-medium">{selectedEnquiry.phone}</span></div>
                                <div className="col-span-2 mt-2">
                                    <span className="text-gray-500 block mb-1">Composition:</span>
                                    <div className="flex gap-4">
                                        <span className="bg-gray-100 px-2 py-1 rounded">Adults: {selectedEnquiry.ageGroup.adult}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded">Children: {selectedEnquiry.ageGroup.child}</span>
                                        <span className="bg-gray-100 px-2 py-1 rounded">Infants: {selectedEnquiry.ageGroup.infant}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {selectedEnquiry.status === 'replied' ? (
                            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                <h4 className="font-bold text-green-800 mb-2">Already Replied</h4>
                                <p className="text-green-700">Price Quoted: {selectedEnquiry.adminReply.currency} {selectedEnquiry.adminReply.price}</p>
                                <p className="text-green-700">Available Date: {new Date(selectedEnquiry.adminReply.availableDate).toLocaleDateString()}</p>
                                <p className="text-green-600 mt-2 text-sm italic">"{selectedEnquiry.adminReply.message}"</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onReply)} className="space-y-4">
                                <h3 className="font-bold text-lg">Send Reply & Quote</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Price Quote</label>
                                        <input type="number" {...register('price', { required: true })} className="w-full border p-2 rounded" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Currency</label>
                                        <select {...register('currency', { required: true })} className="w-full border p-2 rounded">
                                            <option value="USD">USD</option>
                                            <option value="CAD">CAD</option>
                                            <option value="EUR">EUR</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Available Date</label>
                                        <input type="date" {...register('availableDate', { required: true })} className="w-full border p-2 rounded" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Message</label>
                                    <textarea {...register('message')} className="w-full border p-2 rounded" rows="4" placeholder="Hello, we have availability for your request..."></textarea>
                                </div>
                                <button type="submit" className="bg-amber-500 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-amber-600">
                                    <Send size={18} /> Send Reply
                                </button>
                            </form>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-400">Select an enquiry to view details</div>
                )}
            </div>
            <ToastContainer />
        </div>
    );
};

export default ManageEnquiries;
