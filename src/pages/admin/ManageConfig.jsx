import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { getHeroVideo, updateHeroVideo, getSocialPosts, createSocialPost, deleteSocialPost, getAllPackages } from '../../api/services';
import { Save, Plus, Trash2, Instagram } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';

const ManageConfig = () => {
    const [heroVideo, setHeroVideo] = useState('');
    const [socialPosts, setSocialPosts] = useState([]);
    const [packages, setPackages] = useState([]);
    const { register: registerVideo, handleSubmit: handleVideoSubmit } = useForm();
    const { register: registerPost, handleSubmit: handlePostSubmit, reset: resetPost } = useForm();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const videoRes = await getHeroVideo();
            setHeroVideo(videoRes.data.data.value);

            const socialRes = await getSocialPosts();
            setSocialPosts(socialRes.data.data);

            const pkgRes = await getAllPackages();
            setPackages(pkgRes.data.data.items || pkgRes.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    const onUpdateVideo = async (data) => {
        try {
            await updateHeroVideo(data.url);
            setHeroVideo(data.url);
            toast.success('Hero Video Updated');
        } catch (error) {
            toast.error('Failed to update video');
        }
    };

    const onCreatePost = async (data) => {
        try {
            const formData = new FormData();
            formData.append('instagramUrl', data.instagramUrl);
            formData.append('packageId', data.packageId);
            if (data.photo[0]) {
                formData.append('photo', data.photo[0]);
            }
            await createSocialPost(formData);
            toast.success('Social Post Added');
            resetPost();
            loadData();
        } catch (error) {
            toast.error('Failed to add post');
        }
    };

    const onDeletePost = async (id) => {
        if (window.confirm('Delete this post?')) {
            try {
                await deleteSocialPost(id);
                toast.success('Post deleted');
                loadData();
            } catch (error) {
                toast.error('Failed to delete');
            }
        }
    };

    return (
        <div className="space-y-8 max-w-4xl">
            {/* Hero Video Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><SettingsIcon /> Hero Section Video</h2>
                <div className="mb-4 aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
                    {heroVideo ? (
                        <video src={heroVideo} className="w-full h-full object-cover" controls />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">No Video Set</div>
                    )}
                </div>
                <form onSubmit={handleVideoSubmit(onUpdateVideo)} className="flex gap-4">
                    <input
                        {...registerVideo('url', { required: true })}
                        defaultValue={heroVideo}
                        placeholder="Enter Video URL (e.g., /uploads/... or external)"
                        className="flex-1 border p-2 rounded"
                    />
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded font-bold flex items-center gap-2">
                        <Save size={18} /> Update
                    </button>
                </form>
            </div>

            {/* Social Media Posts */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Instagram /> Social Media Connect</h2>

                {/* Add New Post */}
                <form onSubmit={handlePostSubmit(onCreatePost)} className="bg-gray-50 p-4 rounded-lg mb-8 border border-gray-200">
                    <h3 className="font-semibold mb-4 text-sm text-gray-500 uppercase">Add New Instagram Post</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input {...registerPost('instagramUrl', { required: true })} placeholder="Instagram Link" className="border p-2 rounded" />
                        <select {...registerPost('packageId', { required: true })} className="border p-2 rounded">
                            <option value="">Select Package</option>
                            {Array.isArray(packages) && packages.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                        <input type="file" {...registerPost('photo', { required: true })} className="border p-2 rounded text-sm" />
                    </div>
                    <button type="submit" className="mt-4 w-full bg-pink-600 text-white font-bold py-2 rounded flex justify-center items-center gap-2 hover:bg-pink-700">
                        <Plus size={18} /> Add Social Post
                    </button>
                </form>

                {/* List Posts */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {socialPosts.map(post => (
                        <div key={post.id} className="relative group rounded-lg overflow-hidden aspect-square">
                            <img src={`${post.photo}`} alt="Social" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button onClick={() => onDeletePost(post.id)} className="bg-white text-red-500 p-2 rounded-full">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                            <a href={post.instagramUrl} target="_blank" rel="noreferrer" className="absolute bottom-2 left-2 text-white text-xs bg-black/50 px-2 py-1 rounded">View on IG</a>
                        </div>
                    ))}
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
);

export default ManageConfig;
