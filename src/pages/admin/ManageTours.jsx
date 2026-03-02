import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { getTourTypes, createTourType, deleteTourType, getAllPackages } from '../../api/services';
import { Trash2, Plus, X } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ManageTours = () => {
    const [activeTab, setActiveTab] = useState('types'); // 'types' or 'packages'
    const [tourTypes, setTourTypes] = useState([]);
    const [packages, setPackages] = useState([]); // Placeholder for package management if needed
    const [showModal, setShowModal] = useState(false);
    const { register, handleSubmit, reset } = useForm();

    const fetchTourTypes = async () => {
        try {
            const res = await getTourTypes(); // Or getAllTourTypesAdmin if implemented for inactive
            setTourTypes(res.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTourTypes();
    }, []);

    const onSubmitType = async (data) => {
        try {
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('description', data.description);
            if (data.image[0]) {
                formData.append('image', data.image[0]);
            }

            await createTourType(formData);
            toast.success('Tour Type Added');
            setShowModal(false);
            reset();
            fetchTourTypes();
        } catch (error) {
            toast.error('Failed to add tour type');
        }
    };

    const handleDeleteType = async (id) => {
        if (window.confirm('Delete this tour type?')) {
            try {
                await deleteTourType(id);
                toast.success('Deleted successfully');
                fetchTourTypes();
            } catch (error) {
                toast.error('Failed to delete');
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Manage Tours</h2>
                <div className="space-x-4">
                    {/* Buttons to switch tabs if we implement Packages CRUD here too */}
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                        <Plus size={20} /> Add Tour Type
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-semibold text-gray-600">Image</th>
                            <th className="p-4 font-semibold text-gray-600">Name</th>
                            <th className="p-4 font-semibold text-gray-600">Description</th>
                            <th className="p-4 font-semibold text-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {tourTypes.map((type) => (
                            <tr key={type.id} className="hover:bg-gray-50">
                                <td className="p-4">
                                    <img src={`${type.image}`} alt={type.name} className="w-12 h-12 rounded object-cover" />
                                </td>
                                <td className="p-4 font-medium">{type.name}</td>
                                <td className="p-4 text-gray-500 text-sm truncate max-w-xs">{type.description}</td>
                                <td className="p-4">
                                    <button onClick={() => handleDeleteType(type.id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {tourTypes.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-gray-500">No tour types found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
                        <div className="flex justify-between mb-4">
                            <h3 className="text-xl font-bold">Add Tour Type</h3>
                            <button onClick={() => setShowModal(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmitType)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input {...register('name', { required: true })} className="w-full border rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea {...register('description')} className="w-full border rounded-lg p-2" rows="3"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                <input type="file" {...register('image', { required: true })} className="w-full border rounded-lg p-2" />
                            </div>
                            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg">
                                Create Tour Type
                            </button>
                        </form>
                    </div>
                </div>
            )}
            <ToastContainer />
        </div>
    );
};

export default ManageTours;
