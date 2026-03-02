import React, { useState, useEffect } from 'react';
import { Video, Save, AlertCircle, CheckCircle2, Edit3, Eye, X, Play, Link as LinkIcon, Upload, Loader } from 'lucide-react';
import { getHeroVideo, updateHeroVideo, uploadHeroVideo } from '../../api/services';

const HomeBanner = () => {
    const [heroVideoData, setHeroVideoData] = useState(null);
    const [summerUrl, setSummerUrl] = useState('');
    const [winterUrl, setWinterUrl] = useState('');
    const [showEditModal, setShowEditModal] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [previewSeason, setPreviewSeason] = useState('summer');
    const [loading, setLoading] = useState(false);
    const [uploadLoading, setUploadLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadSeason, setUploadSeason] = useState('summer');
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchHeroVideo();
    }, []);

    const fetchHeroVideo = async () => {
        try {
            setLoading(true);
            const response = await getHeroVideo();
            if (response.data.success) {
                const data = response.data.data;
                setHeroVideoData(data);
                // Handle both old format (single value) and new format (summer/winter)
                if (data.value && typeof data.value === 'object') {
                    setSummerUrl(data.value.summer || '');
                    setWinterUrl(data.value.winter || '');
                } else if (data.value && typeof data.value === 'string') {
                    setSummerUrl(data.value);
                    setWinterUrl(data.value);
                }
            }
        } catch (error) {
            console.error('Error fetching hero video:', error);
            setMessage({
                type: 'error',
                text: 'Failed to fetch hero video data'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateVideo = async (e) => {
        e.preventDefault();
        if (!summerUrl.trim() || !winterUrl.trim()) {
            setMessage({
                type: 'error',
                text: 'Please enter valid video URLs for both seasons'
            });
            return;
        }

        try {
            setLoading(true);
            const response = await updateHeroVideo({
                summer: summerUrl,
                winter: winterUrl
            });
            if (response.data.success) {
                setHeroVideoData(response.data.data);
                setShowEditModal(false);
                setMessage({
                    type: 'success',
                    text: 'Hero videos updated successfully!'
                });
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            console.error('Error updating hero video:', error);
            setMessage({
                type: 'error',
                text: 'Failed to update hero videos'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleUploadVideo = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            setMessage({
                type: 'error',
                text: 'Please select a video file'
            });
            return;
        }

        try {
            setUploadLoading(true);
            const formData = new FormData();
            formData.append('video', selectedFile);
            
            const response = await uploadHeroVideo(uploadSeason, formData);
            if (response.data.success) {
                setMessage({
                    type: 'success',
                    text: `${uploadSeason.charAt(0).toUpperCase() + uploadSeason.slice(1)} video uploaded successfully!`
                });
                // Update the URL with the new one from response
                const newUrl = response.data.data.url;
                if (uploadSeason === 'summer') {
                    setSummerUrl(newUrl);
                } else {
                    setWinterUrl(newUrl);
                }
                setSelectedFile(null);
                setShowUploadModal(false);
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            }
        } catch (error) {
            console.error('Error uploading video:', error);
            setMessage({
                type: 'error',
                text: 'Failed to upload video'
            });
        } finally {
            setUploadLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Home Banner</h1>
                    <p className="text-gray-500 mt-1">Manage the hero section background videos for summer and winter seasons.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
                    >
                        <Upload size={18} />
                        Upload Video
                    </button>
                    <button
                        onClick={() => setShowEditModal(true)}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-[#4f5b50] text-white font-semibold rounded-xl hover:bg-[#3d463e] transition-all shadow-lg shadow-[#4f5b50]/20"
                    >
                        <Edit3 size={18} />
                        Update URLs
                    </button>
                </div>
            </div>

            {/* Message Alert */}
            {message.text && (
                <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 ${message.type === 'success'
                        ? 'bg-green-50 text-green-800 border border-green-100'
                        : 'bg-red-50 text-red-800 border border-red-100'
                    }`}>
                    {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="font-medium">{message.text}</span>
                </div>
            )}

            {/* Main Info Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Video Info */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-gray-50 rounded-2xl text-[#4f5b50]">
                            <Video size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Current Configuration</h2>
                            <p className="text-sm text-gray-500">Seasonal video settings</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Configuration Key</p>
                                <p className="text-lg font-bold text-gray-900">{heroVideoData?.key || 'N/A'}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Last Updated</p>
                                <p className="text-lg font-bold text-gray-900">
                                    {heroVideoData ? formatDate(heroVideoData.updatedAt) : 'N/A'}
                                </p>
                            </div>
                        </div>

                        {/* Summer Video */}
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <LinkIcon size={14} />
                                Summer Video URL
                            </p>
                            <p className="text-gray-600 break-all font-medium leading-relaxed text-sm">
                                {summerUrl || 'No summer video configured'}
                            </p>
                        </div>

                        {/* Winter Video */}
                        <div className="p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
                            <p className="text-xs font-bold text-cyan-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <LinkIcon size={14} />
                                Winter Video URL
                            </p>
                            <p className="text-gray-600 break-all font-medium leading-relaxed text-sm">
                                {winterUrl || 'No winter video configured'}
                            </p>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <button
                                onClick={() => {
                                    setPreviewSeason('summer');
                                    setShowPreviewModal(true);
                                }}
                                disabled={!summerUrl}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-50 text-blue-600 border-2 border-blue-200 font-bold rounded-xl hover:bg-blue-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Play size={18} />
                                Preview Summer
                            </button>
                            <button
                                onClick={() => {
                                    setPreviewSeason('winter');
                                    setShowPreviewModal(true);
                                }}
                                disabled={!winterUrl}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-50 text-cyan-600 border-2 border-cyan-200 font-bold rounded-xl hover:bg-cyan-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Play size={18} />
                                Preview Winter
                            </button>
                        </div>
                    </div>
                </div>

                {/* Status & Preview Thumbnail */}
                <div className="bg-[#4f5b50] rounded-3xl p-8 text-white shadow-xl shadow-[#4f5b50]/20 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold tracking-widest uppercase">System Status</span>
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-bold">Live</span>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-2">
                            <Video size={32} className="text-white" />
                        </div>
                        <h3 className="text-xl font-bold">Hero Video is Active</h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Your homepage is currently showcasing the winter banner assets. Changing the URL will instantly update for all visitors.
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/50 text-center">
                        Secure connection via travel-backend-c9n1.onrender.com
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowEditModal(false)}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">Update Hero Video URLs</h3>
                            <button onClick={() => setShowEditModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleUpdateVideo} className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Summer Video URL</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <LinkIcon size={18} />
                                    </div>
                                    <input
                                        type="url"
                                        value={summerUrl}
                                        onChange={(e) => setSummerUrl(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none transition-all placeholder:text-gray-400 font-medium"
                                        placeholder="Enter summer video URL"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Winter Video URL</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                        <LinkIcon size={18} />
                                    </div>
                                    <input
                                        type="url"
                                        value={winterUrl}
                                        onChange={(e) => setWinterUrl(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none transition-all placeholder:text-gray-400 font-medium"
                                        placeholder="Enter winter video URL"
                                        required
                                    />
                                </div>
                            </div>

                            <p className="text-xs text-gray-400 leading-relaxed">
                                Recommended format: Direct .mp4 link from a reliable CDN for optimal performance.
                            </p>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="flex-1 px-6 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-6 py-3 bg-[#4f5b50] text-white font-bold rounded-xl hover:bg-[#3d463e] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {loading && <Loader size={18} className="animate-spin" />}
                                    {loading ? 'Updating...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowUploadModal(false)}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">Upload Hero Video</h3>
                            <button onClick={() => setShowUploadModal(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleUploadVideo} className="p-8 space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Select Season</label>
                                <select
                                    value={uploadSeason}
                                    onChange={(e) => setUploadSeason(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none transition-all font-medium"
                                >
                                    <option value="summer">Summer</option>
                                    <option value="winter">Winter</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Video File (MP4)</label>
                                <div className="relative">
                                    <input
                                        type="file"
                                        accept="video/mp4"
                                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                                        className="w-full px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl outline-none transition-all cursor-pointer file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#4f5b50] file:text-white hover:border-[#4f5b50]"
                                        required
                                    />
                                </div>
                                <p className="mt-3 text-xs text-gray-400 leading-relaxed">
                                    Upload an MP4 video file. Recommended size: Less than 100MB for optimal performance.
                                </p>
                                {selectedFile && (
                                    <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-100">
                                        <p className="text-sm font-medium text-green-800">Selected: {selectedFile.name}</p>
                                        <p className="text-xs text-green-600">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowUploadModal(false);
                                        setSelectedFile(null);
                                    }}
                                    className="flex-1 px-6 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploadLoading || !selectedFile}
                                    className="flex-1 px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {uploadLoading && <Loader size={18} className="animate-spin" />}
                                    {uploadLoading ? 'Uploading...' : 'Upload Video'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Preview Modal */}
            {showPreviewModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowPreviewModal(false)}></div>
                    <div className="relative w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 aspect-video">
                        <button
                            onClick={() => setShowPreviewModal(false)}
                            className="absolute top-6 right-6 z-10 p-2 bg-black/40 text-white hover:bg-black/60 rounded-full backdrop-blur-md transition-all"
                        >
                            <X size={24} />
                        </button>
                        <div className="absolute top-6 left-6 z-10 px-4 py-2 bg-black/40 text-white rounded-full backdrop-blur-md text-sm font-bold">
                            {previewSeason.charAt(0).toUpperCase() + previewSeason.slice(1)} Preview
                        </div>
                        {previewSeason === 'summer' && summerUrl ? (
                            <video
                                src={summerUrl}
                                controls
                                autoPlay
                                className="w-full h-full object-contain"
                            >
                                Your browser does not support the video tag.
                            </video>
                        ) : previewSeason === 'winter' && winterUrl ? (
                            <video
                                src={winterUrl}
                                controls
                                autoPlay
                                className="w-full h-full object-contain"
                            >
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-white/50">
                                No video to preview
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomeBanner;