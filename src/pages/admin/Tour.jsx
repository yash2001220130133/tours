import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    MapPin, Plus, Edit3, Trash2, Eye, Upload, AlertCircle, CheckCircle2,
    X, ChevronDown, ChevronUp, Power, Calendar, DollarSign, HelpCircle,
    Search, Filter, MoreVertical, Map as MapIcon, Clock, Image as ImageIcon,
    Tag, Briefcase, Info, MessageSquare
} from 'lucide-react';
import {
    getAllPackages, createPackage, updatePackage, deletePackage, togglePackageStatus,
    getAllTourTypesAdmin, addItineraryItem, deleteItineraryItem, updateItineraryItem,
    getPackageItinerary, addPackagePricing, getPackagePricing, updatePackagePricing,
    deletePackagePricing, addPackageFaq, getPackageFaqs, updatePackageFaq, deletePackageFaq,
    getPackageInfos, addPackageInfo, updatePackageInfo, deletePackageInfo, getPackageFullDetails,
    updatePackageIncludes, updatePackageExcludes, updatePackageTerms, updatePackageWhyChooseUs, getPackageFeatures,
    addPackageGallery, getPackageGallery, deletePackageGalleryImage,
    getPackageSchedule, updatePackageSchedule, deletePackageSchedule
} from '../../api/services';

const Tour = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const viewFromUrl = searchParams.get('view') || 'tours';

    // State
    const [activeView, setActiveView] = useState(viewFromUrl);
    const [tours, setTours] = useState([]);
    const [tourTypes, setTourTypes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Modals
    const [modals, setModals] = useState({
        createTour: false,
        editTour: false,
        itinerary: false,
        pricing: false,
        faq: false,
        delete: false,
        includes: false,
        excludes: false,
        terms: false,
        whyChooseUs: false,
        gallery: false,
        schedule: false
    });

    // Data for modals/forms
    const [selectedTour, setSelectedTour] = useState(null);
    const [editingItem, setEditingItem] = useState(null);
    const [expandedTours, setExpandedTours] = useState({});
    const [viewData, setViewData] = useState({
        itineraries: {},
        pricing: {},
        faqs: {},
        includes: {},
        excludes: {},
        terms: {},
        whyChooseUs: {},
        gallery: {},
        features: {},
        schedule: {}
    });
    const [fullTourData, setFullTourData] = useState(null);
    const [filter, setFilter] = useState({
        search: '',
        season: '',
        type: ''
    });

    // Form states
    const [tourForm, setTourForm] = useState({
        name: '',
        description: '',
        packageType: 'summer',
        tourType: '',
        duration: 1,
        image: null,
        isActive: true
    });

    const [itineraryForm, setItineraryForm] = useState({
        order: 0,
        title: '',
        description: ''
    });

    const [pricingForm, setPricingForm] = useState({
        adultPrice: 0,
        childPrice: 0,
        infantPrice: 0,
        currency: 'USD',
        description: ''
    });

    const [faqForm, setFaqForm] = useState({
        question: '',
        answer: ''
    });

    const [infoForm, setInfoForm] = useState({
        type: 'include',
        title: '',
        text: '',
        items: []
    });

    const [includesExcludesForm, setIncludesExcludesForm] = useState({
        items: [],
        newItem: ''
    });

    const [termsForm, setTermsForm] = useState({
        items: [],
        newHeading: '',
        newDescription: ['']
    });

    const [whyChooseUsForm, setWhyChooseUsForm] = useState({
        items: [],
        newHeading: '',
        newDescription: ''
    });

    const [galleryForm, setGalleryForm] = useState({
        previews: []
    });

    const [scheduleForm, setScheduleForm] = useState({
        pickup: {
            heading: '',
            description: '',
            route: '',
            locations: [{ city: '', time: '', location: '' }]
        },
        drop: {
            heading: '',
            locations: [{ city: '', time: '' }]
        }
    });

    const [imagePreview, setImagePreview] = useState(null);

    // Initial load
    useEffect(() => {
        fetchInitialData();
    }, []);

    // Sync view with URL
    useEffect(() => {
        const viewFromUrl = new URLSearchParams(location.search).get('view') || 'tours';
        setActiveView(viewFromUrl);
        // Reset expanded states when view changes to avoid stale or unexpected expanded rows
        setExpandedTours({});
    }, [location.search]);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [toursRes, typesRes] = await Promise.all([
                getAllPackages({ limit: 100 }),
                getAllTourTypesAdmin()
            ]);
            if (toursRes.data.success) setTours(toursRes.data.data);
            if (typesRes.data.success) setTourTypes(typesRes.data.data);
        } catch (error) {
            console.error('Data fetch error:', error);
            showUserMessage('error', 'Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const refreshViewData = async (view, tourId) => {
        if (view === 'tours' || !tourId) return;

        try {
            const newData = { ...viewData };
            if (view === 'itinerary') {
                const res = await getPackageItinerary(tourId);
                if (res.data.success) newData.itineraries[tourId] = res.data.data;
            } else if (view === 'pricing') {
                const res = await getPackagePricing(tourId);
                if (res.data.success) newData.pricing[tourId] = res.data.data;
            } else if (view === 'faqs') {
                const res = await getPackageFaqs(tourId);
                if (res.data.success) newData.faqs[tourId] = res.data.data;
            } else if (view === 'gallery') {
                const res = await getPackageGallery(tourId);
                if (res.data.success) newData.gallery[tourId] = res.data.data;
            } else if (['includes', 'excludes', 'terms', 'whyChooseUs'].includes(view)) {
                const res = await getPackageFeatures(tourId);
                if (res.data.success) {
                    const features = res.data.data;
                    newData.includes[tourId] = features.includes || [];
                    newData.excludes[tourId] = features.excludes || [];
                    newData.terms[tourId] = features.terms || [];
                    newData.whyChooseUs[tourId] = features.whyChooseUs || [];
                    newData.features[tourId] = features;
                }
            } else if (view === 'schedule') {
                const res = await getPackageSchedule(tourId);
                if (res.data.success) newData.schedule[tourId] = res.data.data;
            }
            setViewData(newData);
        } catch (e) {
            console.error(`Error refreshing ${view} data for ${tourId}:`, e);
        }
    };

    // Helper: Show Message
    const showUserMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 4000);
    };

    // --- Package Handlers ---
    const handleTourSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const fd = new FormData();
            Object.keys(tourForm).forEach(key => {
                if (tourForm[key] !== null) fd.append(key, tourForm[key]);
            });

            const res = modals.editTour
                ? await updatePackage(selectedTour._id, fd)
                : await createPackage(fd);

            if (res.data.success) {
                showUserMessage('success', `Tour ${modals.editTour ? 'updated' : 'created'} successfully`);
                setModals({ ...modals, createTour: false, editTour: false });
                fetchInitialData();
            }
        } catch (err) {
            showUserMessage('error', 'Operation failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteTour = async () => {
        setLoading(true);
        try {
            const res = await deletePackage(selectedTour._id);
            if (res.data.success) {
                showUserMessage('success', 'Tour deleted');
                setModals({ ...modals, delete: false });
                fetchInitialData();
            }
        } catch (err) {
            showUserMessage('error', 'Delete failed');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (tour) => {
        try {
            const res = await togglePackageStatus(tour._id);
            if (res.data.success) {
                showUserMessage('success', `Tour ${tour.isActive ? 'deactivated' : 'activated'}`);
                fetchInitialData();
            }
        } catch (err) {
            showUserMessage('error', 'Status toggle failed');
        }
    };

    // --- Sub-item Handlers (Itinerary, Pricing, FAQ) ---
    const handleSubSubmit = async (e, type) => {
        e.preventDefault();
        setLoading(true);
        try {
            let res;
            if (type === 'itinerary') {
                res = editingItem
                    ? await updateItineraryItem(editingItem._id, itineraryForm)
                    : await addItineraryItem(selectedTour._id, itineraryForm);
            } else if (type === 'pricing') {
                res = editingItem
                    ? await updatePackagePricing(selectedTour._id, pricingForm)
                    : await addPackagePricing(selectedTour._id, pricingForm);
            } else if (type === 'faq') {
                res = editingItem
                    ? await updatePackageFaq(editingItem._id, faqForm)
                    : await addPackageFaq(selectedTour._id, faqForm);
            } else if (type === 'includes') {
                res = await updatePackageIncludes(selectedTour._id, { includes: includesExcludesForm.items });
            } else if (type === 'excludes') {
                res = await updatePackageExcludes(selectedTour._id, { excludes: includesExcludesForm.items });
            } else if (type === 'terms') {
                // Transform terms to match API format: description should be array
                const termsData = termsForm.items.map(term => ({
                    heading: term.heading,
                    description: Array.isArray(term.description) ? term.description : [term.description]
                }));
                res = await updatePackageTerms(selectedTour._id, { terms: termsData });
            } else if (type === 'whyChooseUs') {
                res = await updatePackageWhyChooseUs(selectedTour._id, { whyChooseUs: whyChooseUsForm.items });
            } else if (type === 'gallery') {
                if (galleryForm.files.length === 0) {
                    showUserMessage('error', 'Please select images to upload');
                    setLoading(false);
                    return;
                }
                const formData = new FormData();
                galleryForm.files.forEach(file => {
                    formData.append('gallery', file);
                });
                res = await addPackageGallery(selectedTour._id, formData);
            } else if (type === 'schedule') {
                res = await updatePackageSchedule(selectedTour._id, scheduleForm);
            }

            if (res.data.success) {
                showUserMessage('success', 'Saved successfully');
                const viewMap = { include: 'includes', exclude: 'excludes', term: 'terms', itinerary: 'itinerary', pricing: 'pricing', faq: 'faqs' };
                setModals({ ...modals, [type === 'include' || type === 'exclude' || type === 'term' ? `${type}s` : type]: false });
                if (type === 'gallery') {
                    setGalleryForm({ files: [], previews: [] });
                }
                refreshViewData(activeView);
            }
        } catch (err) {
            showUserMessage('error', 'Save failed');
            console.error('Submit error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubDelete = async (id, type, tourId) => {
        if (!window.confirm('Are you sure?')) return;
        setLoading(true);
        try {
            let res;
            if (type === 'itinerary') res = await deleteItineraryItem(id);
            else if (type === 'pricing') res = await deletePackagePricing(id);
            else if (type === 'faq') res = await deletePackageFaq(id);
            else if (type === 'gallery') res = await deletePackageGalleryImage(id);
            else if (type === 'schedule') res = await deletePackageSchedule(id);
            else if (['include', 'exclude', 'term'].includes(type)) res = await deletePackageInfo(id);

            if (res.data.success) {
                showUserMessage('success', 'Deleted');
                refreshViewData(activeView, tourId || id);
            }
        } catch (err) {
            showUserMessage('error', 'Delete failed');
        } finally {
            setLoading(false);
        }
    };

    const handleShowFullDetails = async (tour) => {
        setLoading(true);
        try {
            const res = await getPackageFullDetails(tour._id);
            if (res.data.success) {
                setFullTourData(res.data.data);
                setModals(prev => ({ ...prev, fullDetails: true }));
            }
        } catch (err) {
            showUserMessage('error', 'Failed to fetch details');
        } finally {
            setLoading(false);
        }
    };

    // --- Helpers ---
    const toggleExpand = async (id) => {
        const isExpanding = !expandedTours[id];
        setExpandedTours(prev => ({ ...prev, [id]: isExpanding }));

        if (isExpanding) {
            await refreshViewData(activeView, id);
        }
    };

    const resetForms = () => {
        setTourForm({ name: '', description: '', packageType: 'summer', tourType: '', duration: 1, image: null, isActive: true });
        setItineraryForm({ order: 0, title: '', description: '' });
        setPricingForm({ adultPrice: 0, childPrice: 0, infantPrice: 0, currency: 'USD', description: '' });
        setFaqForm({ question: '', answer: '' });
        setInfoForm({ type: 'include', title: '', text: '', items: [] });
        setIncludesExcludesForm({ items: [], newItem: '' });
        setTermsForm({ items: [], newHeading: '', newDescription: [''] });
        setWhyChooseUsForm({ items: [], newHeading: '', newDescription: '' });
        setGalleryForm({ files: [], previews: [] });
        setScheduleForm({
            pickup: {
                heading: '',
                description: '',
                route: '',
                locations: [{ city: '', time: '', location: '' }]
            },
            drop: {
                heading: '',
                locations: [{ city: '', time: '' }]
            }
        });
        setImagePreview(null);
        setEditingItem(null);
    };

    // --- UI Components ---
    const StatusBadge = ({ active }) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {active ? 'Active' : 'Inactive'}
        </span>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 capitalize">
                        {activeView === 'tours' ? 'All Packages' : activeView}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        {activeView === 'tours' ? 'Create and manage your travel packages.' : `Manage ${activeView} for each package.`}
                    </p>
                </div>
                {activeView === 'tours' && (
                    <button onClick={() => { resetForms(); setModals({ ...modals, createTour: true }); }} className="flex items-center justify-center gap-2 px-6 py-3 bg-[#4f5b50] text-white font-semibold rounded-xl hover:bg-[#3d463e] transition-all shadow-lg shadow-[#4f5b50]/20">
                        <Plus size={18} />
                        Create Package
                    </button>
                )}
            </div>

            {/* Alert */}
            {message.text && (
                <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 ${message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-100' : 'bg-red-50 text-red-800 border border-red-100'}`}>
                    {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="font-medium">{message.text}</span>
                </div>
            )}

            {/* Main Content */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search packages..."
                            value={filter.search}
                            onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-2xl outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Season:</span>
                            <select
                                value={filter.season}
                                onChange={(e) => setFilter({ ...filter, season: e.target.value })}
                                className="px-4 py-2 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl text-sm font-bold outline-none cursor-pointer"
                            >
                                <option value="">All Seasons</option>
                                <option value="summer">Summer</option>
                                <option value="winter">Winter</option>
                                <option value="year-round">Year Round</option>
                            </select>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Type:</span>
                            <select
                                value={filter.type}
                                onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                                className="px-4 py-2 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl text-sm font-bold outline-none cursor-pointer"
                            >
                                <option value="">All Types</option>
                                {tourTypes.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {activeView === 'tours' ? (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Package</th>
                                    <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Type</th>
                                    <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Duration</th>
                                    <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {tours
                                    .filter(t =>
                                        t.name.toLowerCase().includes(filter.search.toLowerCase()) &&
                                        (filter.season === '' || t.packageType === filter.season) &&
                                        (filter.type === '' || t.tourType === filter.type)
                                    )
                                    .map(tour => (
                                        <tr key={tour._id} className="group hover:bg-gray-50/50 transition-all duration-200">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-14 w-14 rounded-2xl overflow-hidden bg-gray-100 border-2 border-white shadow-sm flex-shrink-0">
                                                        <img src={tour.image && tour.image.startsWith('http') ? tour.image : tour.image ? `https://travel-backend-c9n1.onrender.com${tour.image}` : `https://via.placeholder.com/100?text=${tour.name.charAt(0)}`} alt={tour.name} className="h-full w-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 line-clamp-1">{tour.name}</p>
                                                        <p className="text-xs text-gray-400 font-medium">{tourTypes.find(t => t._id === tour.tourType)?.name || 'N/A'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="capitalize text-sm font-medium text-gray-600">{tour.packageType}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                                                    <Clock size={14} className="text-[#4f5b50]" />
                                                    {tour.formattedDuration}
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <StatusBadge active={tour.isActive} />
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => handleShowFullDetails(tour)} className="p-2 text-gray-400 hover:text-[#4f5b50] hover:bg-[#4f5b50]/5 rounded-xl transition-all"><Eye size={18} /></button>
                                                    <button onClick={() => {
                                                        setSelectedTour(tour);
                                                        setTourForm({ ...tour, image: null });
                                                        setImagePreview(tour.image ? `https://travel-backend-c9n1.onrender.com${tour.image}` : null);
                                                        setModals({ ...modals, editTour: true });
                                                    }} className="p-2 text-gray-400 hover:text-[#4f5b50] hover:bg-[#4f5b50]/5 rounded-xl transition-all"><Edit3 size={18} /></button>
                                                    <button onClick={() => handleToggleStatus(tour)} className={`p-2 rounded-xl transition-all ${tour.isActive ? 'text-orange-400 hover:bg-orange-50' : 'text-green-400 hover:bg-green-50'}`}><Power size={18} /></button>
                                                    <button onClick={() => { setSelectedTour(tour); setModals({ ...modals, delete: true }); }} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="p-8 space-y-6">
                            {tours.map(tour => (
                                <div key={tour._id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                    <div className="p-6 flex items-center justify-between bg-gray-50/50">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-[#4f5b50] text-white flex items-center justify-center font-bold">
                                                {tour.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{tour.name}</h3>
                                                <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{tour.packageType} • {tour.formattedDuration}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => {
                                                    setSelectedTour(tour);
                                                    resetForms();
                                                    // Pre-populate existing items for features
                                                    if (activeView === 'includes') {
                                                        const existing = viewData.includes[tour._id] || [];
                                                        setIncludesExcludesForm(prev => ({ ...prev, items: existing }));
                                                    } else if (activeView === 'excludes') {
                                                        const existing = viewData.excludes[tour._id] || [];
                                                        setIncludesExcludesForm(prev => ({ ...prev, items: existing }));
                                                    } else if (activeView === 'terms') {
                                                        const existing = viewData.terms[tour._id] || [];
                                                        setTermsForm(prev => ({ ...prev, items: existing }));
                                                    } else if (activeView === 'whyChooseUs') {
                                                        const existing = viewData.whyChooseUs[tour._id] || [];
                                                        setWhyChooseUsForm(prev => ({ ...prev, items: existing }));
                                                    } else if (activeView === 'gallery') {
                                                        setGalleryForm({ files: [], previews: [] });
                                                    } else if (activeView === 'schedule') {
                                                        const existing = viewData.schedule[tour._id];
                                                        if (existing) {
                                                            setScheduleForm({
                                                                pickup: existing.pickup || { heading: '', description: '', route: '', locations: [{ city: '', time: '', location: '' }] },
                                                                drop: existing.drop || { heading: '', locations: [{ city: '', time: '' }] }
                                                            });
                                                        } else {
                                                            setScheduleForm({
                                                                pickup: { heading: '', description: '', route: '', locations: [{ city: '', time: '', location: '' }] },
                                                                drop: { heading: '', locations: [{ city: '', time: '' }] }
                                                            });
                                                        }
                                                    }

                                                    const viewMap = { itinerary: 'itinerary', pricing: 'pricing', faqs: 'faq', includes: 'includes', excludes: 'excludes', terms: 'terms', whyChooseUs: 'whyChooseUs', gallery: 'gallery', schedule: 'schedule' };
                                                    setModals({ ...modals, [viewMap[activeView]]: true });
                                                }}
                                                className="px-4 py-2 bg-[#4f5b50] text-white text-xs font-bold rounded-xl hover:bg-[#3d463e] transition-all flex items-center gap-2"
                                            >
                                                <Plus size={14} /> Add {
                                                    activeView === 'itinerary' ? 'Itinerary' :
                                                        activeView === 'pricing' ? 'Pricing' :
                                                            activeView === 'faqs' ? 'FAQ' :
                                                                activeView === 'includes' ? 'Include' :
                                                                    activeView === 'excludes' ? 'Exclude' :
                                                                        activeView === 'terms' ? 'Term' :
                                                                            activeView === 'whyChooseUs' ? 'Reason' :
                                                                                activeView === 'gallery' ? 'Image' :
                                                                                    activeView === 'schedule' ? 'Schedule' : 'Tour'
                                                }
                                            </button>
                                            <button onClick={() => toggleExpand(tour._id)} className="p-2 text-gray-400 hover:text-gray-600 transition-all">
                                                {expandedTours[tour._id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                            </button>
                                        </div>
                                    </div>

                                    {expandedTours[tour._id] && (
                                        <div className="p-6 bg-white animate-in slide-in-from-top-2 duration-300">
                                            {activeView === 'itinerary' && (
                                                <div className="space-y-4">
                                                    {(viewData.itineraries[tour._id] || []).map(item => (
                                                        <div key={item._id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 relative group">
                                                            <div className="w-10 h-10 rounded-full bg-white border-2 border-[#4f5b50] text-[#4f5b50] flex items-center justify-center font-bold shrink-0">
                                                                {item.order}
                                                            </div>
                                                            <div className="flex-1">
                                                                <h4 className="font-bold text-gray-900">{item.title}</h4>
                                                                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.description}</p>
                                                            </div>
                                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button onClick={() => { setSelectedTour(tour); setEditingItem(item); setItineraryForm(item); setModals({ ...modals, itinerary: true }); }} className="p-2 text-gray-400 hover:text-[#4f5b50] transition-all"><Edit3 size={14} /></button>
                                                                <button onClick={() => handleSubDelete(item._id, 'itinerary')} className="p-2 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={14} /></button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {(!viewData.itineraries[tour._id] || viewData.itineraries[tour._id].length === 0) && (
                                                        <p className="text-center text-sm text-gray-400 py-4 font-medium italic">No itinerary items added yet.</p>
                                                    )}
                                                </div>
                                            )}

                                            {activeView === 'pricing' && (
                                                <div className="space-y-4">
                                                    {viewData.pricing[tour._id] && viewData.pricing[tour._id].length > 0 ? (
                                                        viewData.pricing[tour._id].map(price => (
                                                            <div key={price._id} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-wrap gap-8 items-center group">
                                                                <div className="space-y-1">
                                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Adult</span>
                                                                    <p className="text-xl font-bold text-gray-900">{price.currency} {price.adultPrice}</p>
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Child</span>
                                                                    <p className="text-xl font-bold text-gray-900">{price.currency} {price.childPrice}</p>
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Infant</span>
                                                                    <p className="text-xl font-bold text-gray-900">{price.currency} {price.infantPrice}</p>
                                                                </div>
                                                                <div className="ml-auto flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => { setSelectedTour(tour); setEditingItem(price); setPricingForm(price); setModals({ ...modals, pricing: true }); }} className="p-2 text-gray-400 hover:text-[#4f5b50] transition-all"><Edit3 size={16} /></button>
                                                                    <button onClick={() => handleSubDelete(tour._id, 'pricing')} className="p-2 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <p className="text-center text-sm text-gray-400 py-4 font-medium italic">No pricing information available.</p>
                                                    )}
                                                </div>
                                            )}

                                            {activeView === 'faqs' && (
                                                <div className="space-y-4">
                                                    {(viewData.faqs[tour._id] || []).map(faq => (
                                                        <div key={faq._id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 group relative">
                                                            <h4 className="font-bold text-gray-900 flex items-center gap-2">
                                                                <HelpCircle size={14} className="text-[#4f5b50]" />
                                                                {faq.question}
                                                            </h4>
                                                            <p className="text-sm text-gray-500 mt-2 pl-6 leading-relaxed border-l-2 border-gray-200">{faq.answer}</p>
                                                            <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <button onClick={() => { setSelectedTour(tour); setEditingItem(faq); setFaqForm(faq); setModals({ ...modals, faq: true }); }} className="p-2 text-gray-400 hover:text-[#4f5b50] transition-all"><Edit3 size={14} /></button>
                                                                <button onClick={() => handleSubDelete(faq._id, 'faq')} className="p-2 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={14} /></button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {(!viewData.faqs[tour._id] || viewData.faqs[tour._id].length === 0) && (
                                                        <p className="text-center text-sm text-gray-400 py-4 font-medium italic">No FAQs added for this tour.</p>
                                                    )}
                                                </div>
                                            )}

                                            {['includes', 'excludes', 'terms', 'whyChooseUs'].includes(activeView) && (
                                                <div className="space-y-4">
                                                    {activeView === 'includes' || activeView === 'excludes' ? (
                                                        (viewData[activeView][tour._id] || []).map((item, idx) => (
                                                            <div key={idx} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 group relative">
                                                                <h4 className="font-bold text-gray-900">{item}</h4>
                                                                <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => {
                                                                        setSelectedTour(tour);
                                                                        setIncludesExcludesForm({ items: viewData[activeView][tour._id] || [], newItem: '' });
                                                                        setModals({ ...modals, [activeView]: true });
                                                                    }} className="p-2 text-gray-400 hover:text-[#4f5b50] transition-all"><Edit3 size={14} /></button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        (viewData[activeView][tour._id] || []).map(info => (
                                                            <div key={info._id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 group relative">
                                                                <h4 className="font-bold text-gray-900">{info.heading}</h4>
                                                                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{Array.isArray(info.description) ? info.description.join(' ') : info.description}</p>
                                                                <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => {
                                                                        setSelectedTour(tour);
                                                                        if (activeView === 'terms') {
                                                                            setTermsForm({ items: viewData[activeView][tour._id] || [], newHeading: '', newDescription: '' });
                                                                        } else if (activeView === 'whyChooseUs') {
                                                                            setWhyChooseUsForm({ items: viewData[activeView][tour._id] || [], newHeading: '', newDescription: '' });
                                                                        }
                                                                        setModals({ ...modals, [activeView]: true });
                                                                    }} className="p-2 text-gray-400 hover:text-[#4f5b50] transition-all"><Edit3 size={14} /></button>
                                                                </div>
                                                            </div>
                                                        ))
                                                    )}
                                                    {(!viewData[activeView][tour._id] || viewData[activeView][tour._id].length === 0) && (
                                                        <p className="text-center text-sm text-gray-400 py-4 font-medium italic">No items added yet.</p>
                                                    )}
                                                </div>
                                            )}

                                            {activeView === 'gallery' && (
                                                <div className="space-y-4">
                                                    {(viewData.gallery[tour._id] || []).length > 0 ? (
                                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                                            {(viewData.gallery[tour._id] || []).map(image => (
                                                                <div key={image._id} className="relative group rounded-2xl overflow-hidden aspect-square bg-gray-100">
                                                                    <img src={image.imageUrl} alt="Gallery" className="w-full h-full object-cover" />
                                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                                                                        <button
                                                                            onClick={() => handleSubDelete(image._id, 'gallery')}
                                                                            className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                                                                        >
                                                                            <Trash2 size={14} />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="text-center text-sm text-gray-400 py-8 font-medium italic">No gallery images uploaded yet.</p>
                                                    )}
                                                </div>
                                            )}

                                            {activeView === 'schedule' && (
                                                <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
                                                    {viewData.schedule[tour._id] ? (
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                            {/* Pickup Info */}
                                                            <div className="bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100 space-y-6">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                                                                            <MapPin size={20} />
                                                                        </div>
                                                                        <h4 className="font-bold text-gray-900 text-lg">
                                                                            {viewData.schedule[tour._id].pickup?.heading || 'Pickup Information'}
                                                                        </h4>
                                                                    </div>
                                                                    <button
                                                                        onClick={() => {
                                                                            if (window.confirm('Are you sure you want to delete this schedule?')) {
                                                                                handleSubDelete(tour._id, 'schedule');
                                                                            }
                                                                        }}
                                                                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                                                    >
                                                                        <Trash2 size={18} />
                                                                    </button>
                                                                </div>

                                                                <div className="p-4 bg-white/60 rounded-2xl border border-gray-100">
                                                                    <p className="text-sm text-gray-600 leading-relaxed font-medium italic">"{viewData.schedule[tour._id].pickup?.description}"</p>
                                                                </div>

                                                                <div className="space-y-3">
                                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-1">Pickup Locations</p>
                                                                    {viewData.schedule[tour._id].pickup?.locations?.map((loc, idx) => (
                                                                        <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                                                                            <div className="flex items-center gap-3">
                                                                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#4f5b50] font-bold text-xs shrink-0">{idx + 1}</div>
                                                                                <div>
                                                                                    <p className="font-bold text-sm text-gray-900">{loc.city}</p>
                                                                                    <p className="text-xs text-gray-400 font-medium">{loc.location}</p>
                                                                                </div>
                                                                            </div>
                                                                            <div className="px-3 py-1 bg-[#4f5b50]/5 text-[#4f5b50] rounded-lg font-bold text-xs">
                                                                                {loc.time}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Drop Info */}
                                                            <div className="bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100 space-y-6">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                                                                        <MapPin size={20} />
                                                                    </div>
                                                                    <h4 className="font-bold text-gray-900 text-lg">
                                                                        {viewData.schedule[tour._id].drop?.heading || 'Drop Information'}
                                                                    </h4>
                                                                </div>

                                                                <div className="space-y-3">
                                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-1">Return Locations</p>
                                                                    {viewData.schedule[tour._id].drop?.locations?.map((loc, idx) => (
                                                                        <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                                                                            <div className="flex items-center gap-3">
                                                                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#4f5b50] font-bold text-xs shrink-0">{idx + 1}</div>
                                                                                <p className="font-bold text-sm text-gray-900">{loc.city}</p>
                                                                            </div>
                                                                            <div className="px-3 py-1 bg-[#4f5b50]/5 text-[#4f5b50] rounded-lg font-bold text-xs">
                                                                                {loc.time}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-center justify-center py-12 px-6 bg-gray-50/50 rounded-[2rem] border border-dashed border-gray-200">
                                                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-300 mb-4">
                                                                <Clock size={32} />
                                                            </div>
                                                            <h5 className="font-bold text-gray-900 text-lg">No schedule yet</h5>
                                                            <p className="text-sm text-gray-500 text-center max-w-xs mt-2">Add pick-up and drop-off information to help your guests plan their journey.</p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* --- Modals --- */}

            {/* Includes/Excludes Modal */}
            {(modals.includes || modals.excludes) && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, includes: false, excludes: false })}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 capitalize">Manage {activeView} for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, activeView)} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Add Item</label>
                                    <div className="flex gap-2">
                                        <input type="text" value={includesExcludesForm.newItem} onChange={(e) => setIncludesExcludesForm({ ...includesExcludesForm, newItem: e.target.value })} onKeyPress={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (includesExcludesForm.newItem.trim()) { setIncludesExcludesForm({ items: [...includesExcludesForm.items, includesExcludesForm.newItem.trim()], newItem: '' }); } } }} className="flex-1 px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder={`Add item...`} />
                                        <button type="button" onClick={() => { if (includesExcludesForm.newItem.trim()) { setIncludesExcludesForm({ items: [...includesExcludesForm.items, includesExcludesForm.newItem.trim()], newItem: '' }); } }} className="px-4 py-3 bg-gray-100 text-[#4f5b50] rounded-xl hover:bg-gray-200 transition-all font-bold">Add</button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Items ({includesExcludesForm.items.length})</label>
                                    <div className="space-y-2 max-h-64 overflow-y-auto">
                                        {includesExcludesForm.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 group hover:bg-gray-100 transition-all">
                                                <span className="font-medium text-gray-700">{item}</span>
                                                <button type="button" onClick={() => setIncludesExcludesForm({ ...includesExcludesForm, items: includesExcludesForm.items.filter((_, i) => i !== idx) })} className="p-1 text-gray-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ))}
                                        {includesExcludesForm.items.length === 0 && (
                                            <p className="text-sm text-gray-400 text-center py-4 italic">No items added yet</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-gray-50 mt-8">
                                    <button type="button" onClick={() => setModals({ ...modals, includes: false, excludes: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Terms Modal */}
            {modals.terms && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, terms: false })}></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Manage Terms for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'terms')} className="space-y-5 max-h-[70vh] overflow-y-auto">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Heading</label>
                                    <input type="text" value={termsForm.newHeading} onChange={(e) => setTermsForm({ ...termsForm, newHeading: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder="e.g., Cancellation Policy" />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description Points (Add Multiple)</label>
                                    <div className="space-y-2 mb-3">
                                        {termsForm.newDescription?.map((desc, idx) => (
                                            <div key={idx} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={desc}
                                                    onChange={(e) => {
                                                        const updated = [...termsForm.newDescription];
                                                        updated[idx] = e.target.value;
                                                        setTermsForm({ ...termsForm, newDescription: updated });
                                                    }}
                                                    className="flex-1 px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium"
                                                    placeholder={`Description point ${idx + 1}...`}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const updated = termsForm.newDescription.filter((_, i) => i !== idx);
                                                        setTermsForm({ ...termsForm, newDescription: updated });
                                                    }}
                                                    className="p-3 text-gray-400 hover:text-red-500 bg-gray-50 hover:bg-red-50 rounded-xl transition-all"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setTermsForm({ ...termsForm, newDescription: [...(termsForm.newDescription || []), ''] })}
                                        className="w-full px-4 py-2 border-2 border-dashed border-gray-200 text-gray-600 rounded-xl hover:border-[#4f5b50] hover:text-[#4f5b50] transition-all font-bold text-sm"
                                    >
                                        + Add Description Point
                                    </button>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (termsForm.newHeading && termsForm.newDescription?.length > 0 && termsForm.newDescription.some(d => d.trim())) {
                                                setTermsForm({
                                                    items: [...termsForm.items, {
                                                        heading: termsForm.newHeading,
                                                        description: termsForm.newDescription.filter(d => d.trim())
                                                    }],
                                                    newHeading: '',
                                                    newDescription: ['']
                                                });
                                            } else {
                                                alert('Please fill in heading and at least one description point');
                                            }
                                        }}
                                        className="px-4 py-2 bg-gray-100 text-[#4f5b50] rounded-xl hover:bg-gray-200 transition-all font-bold text-sm"
                                    >
                                        Add Term
                                    </button>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Added Terms ({termsForm.items.length})</label>
                                    <div className="space-y-3 max-h-48 overflow-y-auto">
                                        {termsForm.items.map((item, idx) => (
                                            <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-100 group hover:bg-gray-100 transition-all">
                                                <div className="flex items-start justify-between mb-2">
                                                    <h5 className="font-bold text-gray-900 text-sm">{item.heading}</h5>
                                                    <button type="button" onClick={() => setTermsForm({ ...termsForm, items: termsForm.items.filter((_, i) => i !== idx) })} className="p-1 text-gray-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                                <ul className="space-y-1">
                                                    {(item.description || []).map((desc, descIdx) => (
                                                        <li key={descIdx} className="text-xs text-gray-600 flex items-start gap-2">
                                                            <span className="text-gray-400 mt-0.5">•</span>
                                                            <span>{desc}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                        {termsForm.items.length === 0 && (
                                            <p className="text-sm text-gray-400 text-center py-4 italic">No terms added yet</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-gray-50 mt-8">
                                    <button type="button" onClick={() => setModals({ ...modals, terms: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Save Terms</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Why Choose Us Modal */}
            {modals.whyChooseUs && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, whyChooseUs: false })}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Why Choose This Tour for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'whyChooseUs')} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Heading</label>
                                    <input type="text" value={whyChooseUsForm.newHeading} onChange={(e) => setWhyChooseUsForm({ ...whyChooseUsForm, newHeading: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder="e.g., Expert Guides" />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
                                    <textarea value={whyChooseUsForm.newDescription} onChange={(e) => setWhyChooseUsForm({ ...whyChooseUsForm, newDescription: e.target.value })} rows="3" className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium resize-none" placeholder="Why this is a great reason to choose..." />
                                </div>

                                <div className="flex gap-2">
                                    <button type="button" onClick={() => { if (whyChooseUsForm.newHeading && whyChooseUsForm.newDescription) { setWhyChooseUsForm({ items: [...whyChooseUsForm.items, { heading: whyChooseUsForm.newHeading, description: whyChooseUsForm.newDescription }], newHeading: '', newDescription: '' }); } }} className="px-4 py-2 bg-gray-100 text-[#4f5b50] rounded-xl hover:bg-gray-200 transition-all font-bold text-sm">Add Reason</button>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Added Reasons ({whyChooseUsForm.items.length})</label>
                                    <div className="space-y-3 max-h-64 overflow-y-auto">
                                        {whyChooseUsForm.items.map((item, idx) => (
                                            <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-100 group hover:bg-gray-100 transition-all">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <h5 className="font-bold text-gray-900 text-sm">{item.heading}</h5>
                                                        <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                                                    </div>
                                                    <button type="button" onClick={() => setWhyChooseUsForm({ ...whyChooseUsForm, items: whyChooseUsForm.items.filter((_, i) => i !== idx) })} className="p-1 text-gray-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {whyChooseUsForm.items.length === 0 && (
                                            <p className="text-sm text-gray-400 text-center py-4 italic">No reasons added yet</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-gray-50 mt-8">
                                    <button type="button" onClick={() => setModals({ ...modals, whyChooseUs: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Save Reasons</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Gallery Modal */}
            {modals.gallery && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, gallery: false })}></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Manage Gallery for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'gallery')} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Upload Images</label>
                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-[#4f5b50] transition-colors cursor-pointer"
                                        onClick={() => document.getElementById('galleryFileInput').click()}>
                                        <ImageIcon size={32} className="mx-auto mb-2 text-gray-400" />
                                        <p className="font-bold text-gray-900">Click to upload images</p>
                                        <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                        <input
                                            id="galleryFileInput"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={(e) => {
                                                const files = Array.from(e.target.files);
                                                const previews = files.map(file => URL.createObjectURL(file));
                                                setGalleryForm({ files, previews });
                                            }}
                                            className="hidden"
                                        />
                                    </div>
                                </div>

                                {galleryForm.previews.length > 0 && (
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Preview ({galleryForm.previews.length} images)</label>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-64 overflow-y-auto">
                                            {galleryForm.previews.map((preview, idx) => (
                                                <div key={idx} className="relative group">
                                                    <img src={preview} alt={`Preview ${idx}`} className="w-full h-32 object-cover rounded-lg" />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newFiles = galleryForm.files.filter((_, i) => i !== idx);
                                                            const newPreviews = galleryForm.previews.filter((_, i) => i !== idx);
                                                            setGalleryForm({ files: newFiles, previews: newPreviews });
                                                        }}
                                                        className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-3 pt-4 border-t border-gray-50 mt-8">
                                    <button type="button" onClick={() => setModals({ ...modals, gallery: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" disabled={galleryForm.files.length === 0} className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20 disabled:opacity-50 disabled:cursor-not-allowed">Upload Images</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}


            {/* Full Details Modal */}
            {modals.fullDetails && fullTourData && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals(prev => ({ ...prev, fullDetails: false }))}></div>
                    <div className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-[#4f5b50] text-white flex items-center justify-center font-bold">
                                    {fullTourData.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{fullTourData.name}</h3>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{fullTourData.packageType} • {fullTourData.formattedDuration}</p>
                                </div>
                            </div>
                            <button onClick={() => setModals(prev => ({ ...prev, fullDetails: false }))} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl transition-all"><X size={20} /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 space-y-12">
                            {/* Hero */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="rounded-[2rem] overflow-hidden border-4 border-white shadow-xl aspect-video bg-gray-100">
                                    <img src={fullTourData.image} className="w-full h-full object-cover" alt={fullTourData.name} />
                                </div>
                                <div className="space-y-4 pt-4">
                                    <div className="inline-flex px-4 py-2 bg-green-50 text-green-700 rounded-full text-xs font-bold uppercase tracking-widest mb-2 border border-green-100">
                                        Overview
                                    </div>
                                    <p className="text-gray-600 leading-relaxed text-lg">{fullTourData.description}</p>
                                    <div className="flex items-center gap-6 pt-4 border-t border-gray-50 mt-4">
                                        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                            <Calendar size={18} className="text-[#4f5b50]" />
                                            Created: {new Date(fullTourData.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                            <Tag size={18} className="text-[#4f5b50]" />
                                            ID: {fullTourData.id}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
                                {/* Itinerary */}
                                <div className="space-y-6">
                                    <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        <MapIcon size={20} className="text-[#4f5b50]" />
                                        Daily Route
                                    </h4>
                                    <div className="space-y-4">
                                        {fullTourData.itinerary.map(item => (
                                            <div key={item._id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                                                <div className="w-8 h-8 rounded-full bg-[#4f5b50] text-white flex items-center justify-center font-bold text-sm shrink-0">
                                                    {item.order}
                                                </div>
                                                <div>
                                                    <h5 className="font-bold text-gray-900">{item.title}</h5>
                                                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Pricing & FAQs */}
                                <div className="space-y-12">
                                    <div className="space-y-6">
                                        <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                            <DollarSign size={20} className="text-[#4f5b50]" />
                                            Pricing Model
                                        </h4>
                                        <div className="p-6 bg-[#4f5b50]/5 border-2 border-dashed border-[#4f5b50]/20 rounded-3xl grid grid-cols-3 gap-4">
                                            {fullTourData.pricing[0] ? (
                                                <>
                                                    <div className="text-center">
                                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Adult</span>
                                                        <p className="text-lg font-black text-gray-900">{fullTourData.pricing[0].currency} {fullTourData.pricing[0].adultPrice}</p>
                                                    </div>
                                                    <div className="text-center">
                                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Child</span>
                                                        <p className="text-lg font-black text-gray-900">{fullTourData.pricing[0].currency} {fullTourData.pricing[0].childPrice}</p>
                                                    </div>
                                                    <div className="text-center">
                                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Infant</span>
                                                        <p className="text-lg font-black text-gray-900">{fullTourData.pricing[0].currency} {fullTourData.pricing[0].infantPrice}</p>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="col-span-3 text-center py-4 text-gray-400 font-medium italic">Not set</div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                            <HelpCircle size={20} className="text-[#4f5b50]" />
                                            FAQs
                                        </h4>
                                        <div className="space-y-3">
                                            {fullTourData.faqs.map(faq => (
                                                <div key={faq._id} className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                                                    <h5 className="font-bold text-gray-900 text-sm">{faq.question}</h5>
                                                    <p className="text-xs text-gray-500 mt-2 leading-relaxed">{faq.answer}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Includes/Excludes/Terms */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-100">
                                <div>
                                    <h4 className="font-bold text-[#4f5b50] flex items-center gap-2 mb-4 uppercase tracking-widest text-xs">
                                        <CheckCircle2 size={16} /> Includes
                                    </h4>
                                    <div className="space-y-3">
                                        {fullTourData.includes.map((inc, idx) => (
                                            <div key={idx} className="text-sm">
                                                <p className="font-bold text-gray-900">{inc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-red-400 flex items-center gap-2 mb-4 uppercase tracking-widest text-xs">
                                        <AlertCircle size={16} /> Excludes
                                    </h4>
                                    <div className="space-y-3">
                                        {fullTourData.excludes.map((exc, idx) => (
                                            <div key={idx} className="text-sm">
                                                <p className="font-bold text-gray-900">{exc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-400 flex items-center gap-2 mb-4 uppercase tracking-widest text-xs">
                                        <Info size={16} /> Policy & Terms
                                    </h4>
                                    <div className="space-y-3">
                                        {fullTourData.terms.map(t => (
                                            <div key={t._id} className="text-sm">
                                                <p className="font-bold text-gray-900">{t.heading}</p>
                                                <p className="text-gray-500 text-xs mt-1">{t.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Tour Creation / Edit Modal */}
            {(modals.createTour || modals.editTour) && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, createTour: false, editTour: false })}></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">{modals.editTour ? 'Edit' : 'Create'} Travel Package</h3>
                            <button onClick={() => setModals({ ...modals, createTour: false, editTour: false })} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleTourSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Package Name</label>
                                    <input type="text" value={tourForm.name} onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none font-medium transition-all" placeholder="e.g., Ultimate Banff Experience" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Tour Type</label>
                                    <select value={tourForm.tourType} onChange={(e) => setTourForm({ ...tourForm, tourType: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none font-medium transition-all appearance-none" required>
                                        <option value="">Select Type</option>
                                        {tourTypes.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Season</label>
                                    <select value={tourForm.packageType} onChange={(e) => setTourForm({ ...tourForm, packageType: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none font-medium transition-all appearance-none">
                                        <option value="summer">Summer</option>
                                        <option value="winter">Winter</option>
                                        <option value="year-round">Year Round</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Detailed Description</label>
                                    <textarea value={tourForm.description} onChange={(e) => setTourForm({ ...tourForm, description: e.target.value })} rows="4" className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none font-medium transition-all resize-none" placeholder="Describe the journey..." required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Duration (Days)</label>
                                    <input type="number" value={tourForm.duration} onChange={(e) => setTourForm({ ...tourForm, duration: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] focus:bg-white rounded-xl outline-none font-medium transition-all" required min="1" />
                                </div>
                                <div className="flex items-center gap-3 pt-8">
                                    <div className="relative inline-block w-10 h-6">
                                        <input type="checkbox" id="tourActive" checked={tourForm.isActive} onChange={(e) => setTourForm({ ...tourForm, isActive: e.target.checked })} className="opacity-0 w-0 h-0 peer" />
                                        <label htmlFor="tourActive" className="absolute cursor-pointer inset-0 bg-gray-300 rounded-full peer-checked:bg-[#4f5b50] transition-all before:content-[''] before:absolute before:h-4 before:w-4 before:left-1 before:bottom-1 before:bg-white before:rounded-full peer-checked:before:translate-x-4 before:transition-all"></label>
                                    </div>
                                    <span className="text-sm font-bold text-gray-700">Display Live</span>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Hero Image</label>
                                    <div onClick={() => document.getElementById('tour-img').click()} className="cursor-pointer px-6 py-10 border-2 border-dashed border-gray-200 hover:border-[#4f5b50] rounded-[1.5rem] flex flex-col items-center gap-4 transition-all">
                                        {imagePreview ? (
                                            <img src={imagePreview} className="h-32 w-48 object-cover rounded-xl shadow-md" alt="Preview" />
                                        ) : (
                                            <div className="text-center">
                                                <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                                                <p className="text-sm font-bold text-gray-700">Upload Image</p>
                                            </div>
                                        )}
                                        <input id="tour-img" type="file" onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setTourForm({ ...tourForm, image: file });
                                                const r = new FileReader(); r.onload = (ev) => setImagePreview(ev.target.result); r.readAsDataURL(file);
                                            }
                                        }} className="hidden" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4 sticky bottom-0 bg-white -mx-8 -mb-8 p-8 border-t border-gray-50">
                                <button type="button" onClick={() => setModals({ ...modals, createTour: false, editTour: false })} className="flex-1 px-6 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all">Cancel</button>
                                <button type="submit" className="flex-1 px-6 py-3 bg-[#4f5b50] text-white font-bold rounded-xl hover:bg-[#3d463e] transition-all shadow-lg shadow-[#4f5b50]/20">Save Package</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Itinerary Modal */}
            {modals.itinerary && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, itinerary: false })}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">{editingItem ? 'Edit' : 'Add'} Itinerary for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'itinerary')} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Order (Day Number)</label>
                                    <input type="number" value={itineraryForm.order} onChange={(e) => setItineraryForm({ ...itineraryForm, order: parseInt(e.target.value) || 0 })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-bold" required min="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Title</label>
                                    <input type="text" value={itineraryForm.title} onChange={(e) => setItineraryForm({ ...itineraryForm, title: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder="Day highlight..." required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
                                    <textarea value={itineraryForm.description} onChange={(e) => setItineraryForm({ ...itineraryForm, description: e.target.value })} rows="4" className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium resize-none" placeholder="What happens on this day?" required />
                                </div>
                                <div className="flex gap-3 pt-6">
                                    <button type="button" onClick={() => setModals({ ...modals, itinerary: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Save Itinerary</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Pricing Modal */}
            {modals.pricing && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, pricing: false })}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">{editingItem ? 'Update' : 'Set'} Pricing for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'pricing')} className="space-y-6">
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Adult</label>
                                        <input type="number" value={pricingForm.adultPrice} onChange={(e) => setPricingForm({ ...pricingForm, adultPrice: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-bold" required min="0" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Child</label>
                                        <input type="number" value={pricingForm.childPrice} onChange={(e) => setPricingForm({ ...pricingForm, childPrice: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-bold" required min="0" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Infant</label>
                                        <input type="number" value={pricingForm.infantPrice} onChange={(e) => setPricingForm({ ...pricingForm, infantPrice: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-bold" required min="0" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Currency</label>
                                        <input type="text" value={pricingForm.currency} onChange={(e) => setPricingForm({ ...pricingForm, currency: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-bold text-center" placeholder="USD" required />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Context</label>
                                        <input type="text" value={pricingForm.description} onChange={(e) => setPricingForm({ ...pricingForm, description: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder="Early bird, Seasonal..." />
                                    </div>
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <button type="button" onClick={() => setModals({ ...modals, pricing: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Apply Pricing</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* FAQ Modal */}
            {modals.faq && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, faq: false })}></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">{editingItem ? 'Edit' : 'Add'} FAQ for {selectedTour?.name}</h3>
                            <form onSubmit={(e) => handleSubSubmit(e, 'faq')} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Question</label>
                                    <input type="text" value={faqForm.question} onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium" placeholder="Is this tour safe for kids?" required />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Answer</label>
                                    <textarea value={faqForm.answer} onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })} rows="4" className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none font-medium resize-none leading-relaxed" placeholder="Provide a detailed answer..." required />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <button type="button" onClick={() => setModals({ ...modals, faq: false })} className="flex-1 px-4 py-3 border-2 border-gray-100 text-gray-600 font-bold rounded-xl transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#4f5b50] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4f5b50]/20">Save Question</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {modals.delete && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, delete: false })}></div>
                    <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="p-8 text-center">
                            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Trash2 size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Package?</h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-8">Are you sure you want to remove <span className="font-bold text-gray-900">"{selectedTour?.name}"</span>? This action is permanent.</p>
                            <div className="flex flex-col gap-3">
                                <button onClick={handleDeleteTour} className="w-full px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">Yes, Confirm Delete</button>
                                <button onClick={() => setModals({ ...modals, delete: false })} className="w-full px-6 py-3 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-all">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Schedule Modal */}
            {modals.schedule && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModals({ ...modals, schedule: false })}></div>
                    <div className="relative w-full max-w-4xl bg-[#f8f7f2] rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-8 border-b border-gray-200 bg-white flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-gray-900 leading-tight">Pick-up & Drop Details</h3>
                                <p className="text-gray-500 font-medium text-sm mt-1">{selectedTour?.name}</p>
                            </div>
                            <button onClick={() => setModals({ ...modals, schedule: false })} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all"><X size={24} /></button>
                        </div>

                        <form onSubmit={(e) => handleSubSubmit(e, 'schedule')} className="flex-1 overflow-y-auto p-8 space-y-12">
                            {/* Pickup Section */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-sm">
                                        <MapPin size={20} />
                                    </div>
                                    <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight">Pick-up Information</h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Heading</label>
                                        <input
                                            type="text"
                                            value={scheduleForm.pickup.heading}
                                            onChange={(e) => setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, heading: e.target.value } })}
                                            className="w-full px-5 py-4 bg-white border-2 border-transparent focus:border-[#4f5b50] rounded-2xl outline-none font-bold text-gray-700 shadow-sm"
                                            placeholder="e.g., Pick-up Service"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Route</label>
                                        <input
                                            type="text"
                                            value={scheduleForm.pickup.route}
                                            onChange={(e) => setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, route: e.target.value } })}
                                            className="w-full px-5 py-4 bg-white border-2 border-transparent focus:border-[#4f5b50] rounded-2xl outline-none font-bold text-gray-700 shadow-sm"
                                            placeholder="e.g., Highway 1 Route"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Description</label>
                                    <textarea
                                        value={scheduleForm.pickup.description}
                                        onChange={(e) => setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, description: e.target.value } })}
                                        className="w-full px-5 py-4 bg-white border-2 border-transparent focus:border-[#4f5b50] rounded-2xl outline-none font-bold text-gray-700 shadow-sm min-h-[100px] resize-none"
                                        placeholder="Brief description about the pickup service..."
                                    />
                                </div>

                                <div className="space-y-4 pt-4">
                                    <div className="flex items-center justify-between px-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pickup Locations</label>
                                        <button
                                            type="button"
                                            onClick={() => setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, locations: [...scheduleForm.pickup.locations, { city: '', time: '', location: '' }] } })}
                                            className="text-[10px] font-bold text-[#4f5b50] hover:text-[#3d463e] uppercase tracking-widest flex items-center gap-1"
                                        >
                                            <Plus size={12} /> Add Location
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {scheduleForm.pickup.locations.map((loc, idx) => (
                                            <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-wrap lg:flex-nowrap gap-4 items-end animate-in fade-in slide-in-from-right-4 duration-300">
                                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 flex-1 w-full">
                                                    <div className="sm:col-span-4 space-y-1">
                                                        <label className="text-[9px] font-bold text-gray-300 uppercase block pl-1">City</label>
                                                        <input
                                                            type="text"
                                                            value={loc.city}
                                                            onChange={(e) => {
                                                                const updated = [...scheduleForm.pickup.locations];
                                                                updated[idx].city = e.target.value;
                                                                setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, locations: updated } });
                                                            }}
                                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none text-sm font-bold"
                                                            placeholder="City"
                                                        />
                                                    </div>
                                                    <div className="sm:col-span-3 space-y-1">
                                                        <label className="text-[9px] font-bold text-gray-300 uppercase block pl-1">Time</label>
                                                        <input
                                                            type="text"
                                                            value={loc.time}
                                                            onChange={(e) => {
                                                                const updated = [...scheduleForm.pickup.locations];
                                                                updated[idx].time = e.target.value;
                                                                setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, locations: updated } });
                                                            }}
                                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none text-sm font-bold"
                                                            placeholder="00:00 AM"
                                                        />
                                                    </div>
                                                    <div className="sm:col-span-5 space-y-1">
                                                        <label className="text-[9px] font-bold text-gray-300 uppercase block pl-1">Location / Details</label>
                                                        <input
                                                            type="text"
                                                            value={loc.location}
                                                            onChange={(e) => {
                                                                const updated = [...scheduleForm.pickup.locations];
                                                                updated[idx].location = e.target.value;
                                                                setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, locations: updated } });
                                                            }}
                                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none text-sm font-bold"
                                                            placeholder="e.g., Main Entrance"
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    disabled={scheduleForm.pickup.locations.length <= 1}
                                                    onClick={() => {
                                                        const updated = scheduleForm.pickup.locations.filter((_, i) => i !== idx);
                                                        setScheduleForm({ ...scheduleForm, pickup: { ...scheduleForm.pickup, locations: updated } });
                                                    }}
                                                    className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <hr className="border-gray-200" />

                            {/* Drop Section */}
                            <section className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
                                        <MapPin size={20} />
                                    </div>
                                    <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight">Drop-off Information</h4>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Heading</label>
                                    <input
                                        type="text"
                                        value={scheduleForm.drop.heading}
                                        onChange={(e) => setScheduleForm({ ...scheduleForm, drop: { ...scheduleForm.drop, heading: e.target.value } })}
                                        className="w-full px-5 py-4 bg-white border-2 border-transparent focus:border-[#4f5b50] rounded-2xl outline-none font-bold text-gray-700 shadow-sm"
                                        placeholder="e.g., Complimentary Drop-off"
                                    />
                                </div>

                                <div className="space-y-4 pt-4">
                                    <div className="flex items-center justify-between px-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Drop-off Locations</label>
                                        <button
                                            type="button"
                                            onClick={() => setScheduleForm({ ...scheduleForm, drop: { ...scheduleForm.drop, locations: [...scheduleForm.drop.locations, { city: '', time: '' }] } })}
                                            className="text-[10px] font-bold text-[#4f5b50] hover:text-[#3d463e] uppercase tracking-widest flex items-center gap-1"
                                        >
                                            <Plus size={12} /> Add Location
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {scheduleForm.drop.locations.map((loc, idx) => (
                                            <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-wrap lg:flex-nowrap gap-4 items-end animate-in fade-in slide-in-from-right-4 duration-300">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 w-full">
                                                    <div className="space-y-1">
                                                        <label className="text-[9px] font-bold text-gray-300 uppercase block pl-1">City</label>
                                                        <input
                                                            type="text"
                                                            value={loc.city}
                                                            onChange={(e) => {
                                                                const updated = [...scheduleForm.drop.locations];
                                                                updated[idx].city = e.target.value;
                                                                setScheduleForm({ ...scheduleForm, drop: { ...scheduleForm.drop, locations: updated } });
                                                            }}
                                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none text-sm font-bold"
                                                            placeholder="City"
                                                        />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <label className="text-[9px] font-bold text-gray-300 uppercase block pl-1">Time</label>
                                                        <input
                                                            type="text"
                                                            value={loc.time}
                                                            onChange={(e) => {
                                                                const updated = [...scheduleForm.drop.locations];
                                                                updated[idx].time = e.target.value;
                                                                setScheduleForm({ ...scheduleForm, drop: { ...scheduleForm.drop, locations: updated } });
                                                            }}
                                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:border-[#4f5b50] rounded-xl outline-none text-sm font-bold"
                                                            placeholder="00:00 AM"
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    disabled={scheduleForm.drop.locations.length <= 1}
                                                    onClick={() => {
                                                        const updated = scheduleForm.drop.locations.filter((_, i) => i !== idx);
                                                        setScheduleForm({ ...scheduleForm, drop: { ...scheduleForm.drop, locations: updated } });
                                                    }}
                                                    className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* Footer Buttons */}
                            <div className="flex gap-4 pt-8 sticky bottom-0 bg-[#f8f7f2]">
                                <button type="button" onClick={() => setModals({ ...modals, schedule: false })} className="flex-1 px-8 py-5 border-2 border-gray-200 text-gray-600 font-black uppercase tracking-widest rounded-2xl hover:bg-gray-100 transition-all">Cancel</button>
                                <button type="submit" className="flex-[2] px-8 py-5 bg-[#4f5b50] text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-[#4f5b50]/20 hover:scale-[1.02] active:scale-[0.98] transition-all">Save Schedule</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tour;