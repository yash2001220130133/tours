import React, { useState, useEffect } from 'react';
import { Tags, Plus, Edit3, Trash2, Eye, Upload, AlertCircle, CheckCircle2, X, MoreVertical, Search, Filter } from 'lucide-react';
import { getAllTourTypesAdmin, createTourType, deleteTourType } from '../../api/services';

const TourTypes = () => {
    const [tourTypes, setTourTypes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        isActive: true,
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        fetchTourTypes();
    }, []);

    const fetchTourTypes = async () => {
        try {
            setLoading(true);
            const response = await getAllTourTypesAdmin();
            if (response.data.success) {
                setTourTypes(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching tour types:', error);
            setMessage({
                type: 'error',
                text: 'Failed to fetch tour types'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                image: file
            }));

            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreateTourType = async (e) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.description.trim() || !formData.image) {
            setMessage({
                type: 'error',
                text: 'Please fill all fields and select an image'
            });
            return;
        }

        try {
            setLoading(true);
            const formDataToSend = new FormData();
            formDataToSend.append('name', formData.name);
            formDataToSend.append('description', formData.description);
            formDataToSend.append('isActive', formData.isActive);
            formDataToSend.append('image', formData.image);

            const response = await createTourType(formDataToSend);
            if (response.data.success) {
                setMessage({
                    type: 'success',
                    text: 'Tour type created successfully!'
                });
                setShowCreateModal(false);
                resetForm();
                fetchTourTypes();
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            console.error('Error creating tour type:', error);
            setMessage({
                type: 'error',
                text: 'Failed to create tour type'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteTourType = async (id) => {
        try {
            setLoading(true);
            const response = await deleteTourType(id);
            if (response.data.success) {
                setMessage({
                    type: 'success',
                    text: 'Tour type deleted successfully!'
                });
                fetchTourTypes();
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            console.error('Error deleting tour type:', error);
            setMessage({
                type: 'error',
                text: 'Failed to delete tour type'
            });
        } finally {
            setLoading(false);
            setDeleteConfirm(null);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            isActive: true,
            image: null
        });
        setImagePreview(null);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Tour Types</h1>
                    <p className="text-gray-500 mt-1">Manage your tour categories and public listings.</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-[#4f5b50] text-white font-semibold rounded-xl hover:bg-[#3d463e] transition-all shadow-lg shadow-[#4f5b50]/20"
                >
                    <Plus size={18} />
                    Add Tour Type
                </button>
            </div>

            {/* Message Alert */}
            {message.text && (
                <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 ${message.type === 'success'
                        ? 'bg-green-50 text-green-800 border border-green-100'
                        : 'bg-red-50 text-red-800 border border-red-100'
                    }`}>
                    {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="font-medium">{message.text}</span>
                    <button onClick={() => setMessage({ type: '', text: '' })} className="ml-auto p-1 hover:bg-black/5 rounded-full transition-colors">
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Table Card */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search tour types..."
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-2xl outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-3 text-gray-400 hover:text-[#4f5b50] hover:bg-gray-50 rounded-xl transition-all border border-gray-100">
                            <Filter size={18} />
                        </button>
                        <div className="h-10 w-px bg-gray-100 mx-2"></div>
                        <p className="text-sm font-bold text-gray-500">
                            Showing <span className="text-gray-900">{tourTypes.length}</span> Tour Types
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">ID</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Tour Type</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Description</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Created</th>
                                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {tourTypes.map((type) => (
                                <tr key={type._id} className="group hover:bg-gray-50/50 transition-all duration-200">
                                    <td className="px-8 py-5 text-sm font-medium text-gray-400">
                                        #{type._id.slice(-6)}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-14 w-14 rounded-2xl overflow-hidden bg-gray-100 border-2 border-white shadow-sm flex-shrink-0">
                                                <img
                                                    src={`https://travel-backend-c9n1.onrender.com${type.image}`}
                                                    alt={type.name}
                                                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                                                    onError={(e) => {
                                                        e.target.src = 'https://via.placeholder.com/150?text=Tour';
                                                    }}
                                                />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{type.name}</p>
                                                <p className="text-xs text-gray-400 font-medium">Category</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <p className="text-sm text-gray-600 line-clamp-1 max-w-xs font-medium" title={type.description}>
                                            {type.description}
                                        </p>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${type.isActive
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-red-100 text-red-700'
                                            }`}>
                                            {type.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-sm font-medium text-gray-500">
                                        {formatDate(type.createdAt)}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => setDeleteConfirm(type)}
                                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                            <div className="h-6 w-px bg-gray-100 mx-1"></div>
                                            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {loading && (
                    <div className="p-12 flex flex-col items-center justify-center text-gray-400">
                        <div className="h-8 w-8 border-4 border-[#4f5b50]/10 border-t-[#4f5b50] rounded-full animate-spin mb-4"></div>
                        <p className="text-sm font-medium">Fetching tour data...</p>
                    </div>
                )}

                {!loading && tourTypes.length === 0 && (
                    <div className="p-12 text-center text-gray-400">
                        <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
                            <Tags size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">No Tour Types Found</h3>
                        <p className="text-sm max-w-xs mx-auto leading-relaxed">
                            Start adding categories to categorize your tours for your visitors.
                        </p>
                    </div>
                )}
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Add New Tour Type</h3>
                                <p className="text-xs text-gray-400 font-medium">Populate the fields below to create a listing.</p>
                            </div>
                            <button onClick={() => setShowCreateModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="max-h-[80vh] overflow-y-auto p-8 pt-6">
                            <form onSubmit={handleCreateTourType} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Tour Type Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none transition-all placeholder:text-gray-400 font-medium"
                                            placeholder="e.g., Adventure Explorer"
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows="4"
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none transition-all placeholder:text-gray-400 font-medium resize-none leading-relaxed"
                                            placeholder="Describe this tour category in detail..."
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Listing Image</label>
                                        <div className={`mt-1 flex flex-col items-center justify-center px-6 py-10 border-2 border-dashed rounded-[1.5rem] transition-all ${imagePreview ? 'border-[#4f5b50] bg-[#4f5b50]/5' : 'border-gray-200 hover:border-[#4f5b50]'
                                            }`}>
                                            {imagePreview ? (
                                                <div className="relative group">
                                                    <img src={imagePreview} alt="Preview" className="h-48 w-48 object-cover rounded-2xl shadow-md" />
                                                    <button
                                                        type="button"
                                                        onClick={() => { setImagePreview(null); setFormData(prev => ({ ...prev, image: null })); }}
                                                        className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="text-center group cursor-pointer" onClick={() => document.getElementById('image-upload').click()}>
                                                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400 transition-colors group-hover:text-[#4f5b50] group-hover:bg-[#4f5b50]/10">
                                                        <Upload size={28} />
                                                    </div>
                                                    <p className="text-sm font-bold text-gray-700">Click to upload image</p>
                                                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                                                </div>
                                            )}
                                            <input
                                                id="image-upload"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="hidden"
                                                required={!imagePreview}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <div className="relative inline-block w-10 h-6">
                                            <input
                                                type="checkbox"
                                                name="isActive"
                                                id="isActive"
                                                checked={formData.isActive}
                                                onChange={handleInputChange}
                                                className="opacity-0 w-0 h-0 peer"
                                            />
                                            <label htmlFor="isActive" className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-300 transition-all rounded-full peer-checked:bg-[#4f5b50] before:content-[''] before:absolute before:h-4 before:w-4 before:left-1 before:bottom-1 before:bg-white before:transition-all before:rounded-full peer-checked:before:translate-x-4"></label>
                                        </div>
                                        <p className="text-sm font-bold text-gray-700">Make this category active on the website</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4 sticky bottom-0 bg-white border-t border-gray-50 -mx-8 -mb-8 p-8">
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="flex-1 px-6 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 px-6 py-3 bg-[#4f5b50] text-white font-bold rounded-xl hover:bg-[#3d463e] transition-all shadow-lg shadow-[#4f5b50]/20 disabled:opacity-50"
                                    >
                                        {loading ? 'Processing...' : 'Create Category'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)}></div>
                    <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-8 text-center">
                            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Trash2 size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Tour Type?</h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-8">
                                This action cannot be undone. Are you sure you want to delete <span className="font-bold text-gray-900 font-italic">"{deleteConfirm.name}"</span>?
                            </p>
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => handleDeleteTourType(deleteConfirm._id)}
                                    disabled={loading}
                                    className="w-full px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
                                >
                                    {loading ? 'Deleting...' : 'Yes, Delete Category'}
                                </button>
                                <button
                                    onClick={() => setDeleteConfirm(null)}
                                    className="w-full px-6 py-3 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TourTypes;