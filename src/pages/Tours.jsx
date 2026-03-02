import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    X,
    SlidersHorizontal,
    Calendar,
    Clock,
    DollarSign,
    Star,
    GridIcon,
    List,
    Check,
    Users,
    ChevronDown,
    Map
} from 'lucide-react';
import PageHero from '../components/PageHero';
import TourCard from '../components/TourCard';
import SectionTitle from '../components/SectionTitle';
import PrivateTourModal from '../components/PrivateTourModal';
import toursData from '../data/tours.json';
import BookingWidget from '../components/BookingWidget';
import ImageGallery from '../components/ImageGallery';
import ModernTourCard from '../components/ModernTourCard';

const Tours = ({ defaultCategory = 'all' }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [showPrivateModal, setShowPrivateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(defaultCategory !== 'all' ? defaultCategory : (searchParams.get('category') || 'all'));
    const [selectedSeason, setSelectedSeason] = useState(searchParams.get('season') || 'all');
    const [viewMode, setViewMode] = useState('grid');
    const [priceRange, setPriceRange] = useState([0, 600]);
    const [sortBy, setSortBy] = useState('featured');
    const [tourTypes, setTourTypes] = useState([]);
    const [selectedTourType, setSelectedTourType] = useState(searchParams.get('tourType') || '');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('details');
    const [tours, setTours] = useState([]); // Initialize empty, will load from API
    const [isLoading, setIsLoading] = useState(true);

    // Showcase States
    const sharedTours = useMemo(() => tours.filter(t => t.category === 'Shared Tours' || t.title?.toLowerCase().includes('shared')), [tours]);
    const [activeSharedTourId, setActiveSharedTourId] = useState('');

    // Sync state with URL params
    useEffect(() => {
        const category = searchParams.get('category') || 'all';
        const season = searchParams.get('season') || 'all';
        const tourType = searchParams.get('tourType') || '';

        setSelectedCategory(category);
        setSelectedSeason(season);
        setSelectedTourType(tourType);
    }, [searchParams]);

    useEffect(() => {
        if (sharedTours.length > 0 && !activeSharedTourId) {
            setActiveSharedTourId(sharedTours[0].id);
        }
    }, [sharedTours, activeSharedTourId]);

    const activeSharedTour = useMemo(() =>
        sharedTours.find(t => t.id === activeSharedTourId),
        [sharedTours, activeSharedTourId]
    );

    const categories = [
        { id: 'all', name: 'All Tours' },
        ...tourTypes.map(t => ({ id: t._id, name: t.name })),
        ...toursData.categories.filter(cat => !tourTypes.some(t => t.name === cat.name))
    ];

    const seasons = [
        { id: 'all', name: 'All Seasons' },
        { id: 'winter', name: 'Winter (Dec-Apr)' },
        { id: 'summer', name: 'Summer (May-Oct)' },
        { id: 'year-round', name: 'Year Round' },
    ];

    const sortOptions = [
        { id: 'featured', name: 'Featured' },
        { id: 'price-low', name: 'Price: Low to High' },
        { id: 'price-high', name: 'Price: High to Low' },
        { id: 'rating', name: 'Highest Rated' },
        { id: 'duration', name: 'Duration' },
    ];


    // Fetch Tours from API
    useEffect(() => {
        const loadTours = async () => {
            setIsLoading(true);
            try {
                const { getAllPackages, getTourTypes } = await import('../api/services');
                const { mapPackageToTour } = await import('../utils/mapper');

                // Load Tour Types for names/lookup
                const typesRes = await getTourTypes();
                if (typesRes.data.success) {
                    setTourTypes(typesRes.data.data);
                }

                const params = {
                    isActive: true,
                    page: 1,
                    limit: 20
                };

                // Map frontend season to packageType
                if (selectedSeason !== 'all') params.packageType = selectedSeason;
                // Map tourType ID
                if (selectedTourType) params.tourType = selectedTourType;

                const res = await getAllPackages(params);
                const mappedLocalTours = toursData.tours.map(mapPackageToTour);

                if (res.data.success && res.data.data && ((Array.isArray(res.data.data) && res.data.data.length > 0) || (res.data.data.items && res.data.data.items.length > 0))) {
                    const apiTours = Array.isArray(res.data.data) ? res.data.data : res.data.data.items;
                    const mappedApiTours = apiTours.map(mapPackageToTour).reverse();
                    setTours(mappedApiTours);
                } else if (res.data.success && (!res.data.data || (Array.isArray(res.data.data) && res.data.data.length === 0))) {
                    // API succeeded but returned empty - strictly show empty as per API
                    setTours([]);
                } else {
                    // Fallback to local data only if API fails or isn't structured as expected
                    setTours(mappedLocalTours);
                }
            } catch (error) {
                console.error("Failed to load tours from API, using fallback", error);
                const { mapPackageToTour } = await import('../utils/mapper');
                setTours(toursData.tours.map(mapPackageToTour));
            } finally {
                // Small delay for smooth transition
                setTimeout(() => setIsLoading(false), 500);
            }
        };
        loadTours();
    }, [selectedTourType, selectedSeason]);

    const filteredTours = useMemo(() => {
        // Use the state tours instead of static
        let currentTours = [...tours];
        if (currentTours.length === 0) return [];

        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            currentTours = currentTours.filter(tour =>
                tour.title.toLowerCase().includes(query) ||
                (tour.description && tour.description.toLowerCase().includes(query)) ||
                (tour.category && tour.category.toLowerCase().includes(query))
            );
        }

        // Category filter
        if (selectedCategory !== 'all') {
            currentTours = currentTours.filter(tour =>
                (tour.category && tour.category.toLowerCase().includes(selectedCategory.toLowerCase())) ||
                (tour.tourType === selectedTourType)
            );
        }

        // Season filter
        if (selectedSeason !== 'all') {
            currentTours = currentTours.filter(tour => {
                if (!tour.season) return false;
                const season = Array.isArray(tour.season) ? tour.season.join(' ').toLowerCase() : tour.season.toLowerCase();

                if (selectedSeason === 'winter') return season.includes('dec') || season.includes('jan') || season.includes('feb') || season.includes('mar') || season.includes('apr') || season.includes('winter');
                if (selectedSeason === 'summer') return season.includes('may') || season.includes('jun') || season.includes('jul') || season.includes('aug') || season.includes('sep') || season.includes('oct') || season.includes('summer');
                if (selectedSeason === 'year-round') return season.includes('year') || season.includes('all');
                return true;
            });
        }

        // Price filter
        currentTours = currentTours.filter(tour => tour.price >= priceRange[0] && tour.price <= priceRange[1]);

        // Sorting
        switch (sortBy) {
            case 'price-low':
                currentTours.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                currentTours.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                currentTours.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case 'duration':
                currentTours.sort((a, b) => {
                    const getDuration = (d) => parseInt(String(d).match(/\d+/)?.[0] || 0);
                    return getDuration(a.duration) - getDuration(b.duration);
                });
                break;
            case 'featured':
            default:
                currentTours.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }

        return currentTours;
    }, [tours, searchQuery, selectedCategory, selectedSeason, priceRange, sortBy]);

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedSeason('all');
        setPriceRange([0, 600]);
        setSortBy('featured');
        setSearchParams({});
    };

    const isSharedCategory = defaultCategory === 'Shared Tours';

    if (isSharedCategory && activeSharedTour) {
        return (
            <div className="min-h-screen bg-white">
                <PageHero
                    tag="Premium Experiences"
                    heading={activeSharedTour.title}
                    subheading={activeSharedTour.description}
                    image={activeSharedTour.image}
                    Icon={Calendar}
                    className="h-[60vh] min-h-[500px]"
                />

                <div className="max-w-7xl mx-auto px-6 py-12">
                    {/* Tour Selector */}
                    <div className="flex flex-wrap gap-4 mb-16 justify-center">
                        {sharedTours.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => {
                                    setActiveSharedTourId(t.id);
                                    setActiveTab('details');
                                }}
                                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 border-2 ${activeSharedTourId === t.id
                                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-xl scale-105'
                                    : 'bg-white text-gray-600 border-gray-100 hover:border-[var(--color-primary)]/30 hover:bg-gray-50'
                                    }`}
                            >
                                {t.title.split('–')[0].trim()}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Tabs content */}
                        <div className="lg:col-span-8">
                            <div className="bg-gray-100/50 p-2 rounded-2xl mb-8 flex overflow-x-auto no-scrollbar gap-2 sticky top-24 z-30 backdrop-blur-md border border-white/50">
                                {['details', 'itinerary', 'Booking Terms', 'photos', 'faq'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-3 rounded-xl text-sm font-bold uppercase transition-all whitespace-nowrap ${activeTab === tab
                                            ? 'bg-white text-[var(--color-primary)] shadow-md'
                                            : 'text-gray-500 hover:text-[var(--color-primary)]'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeSharedTourId}-${activeTab}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="min-h-[400px]"
                                >
                                    {activeTab === 'details' && (
                                        <div className="space-y-8">
                                            <div className="prose prose-lg max-w-none text-gray-600">
                                                <p className="text-xl leading-relaxed font-medium text-gray-900 mb-6">
                                                    {activeSharedTour.longDescription}
                                                </p>

                                                <div className="grid md:grid-cols-2 gap-8 mt-12">
                                                    <div className="bg-[var(--color-primary)]/5 p-8 rounded-3xl border border-[var(--color-primary)]/10">
                                                        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                                            <Check className="text-[var(--color-primary)]" />
                                                            What's Included
                                                        </h3>
                                                        <ul className="space-y-4">
                                                            {activeSharedTour.included?.map((item, i) => (
                                                                <li key={i} className="flex gap-3 text-sm font-medium">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] mt-1.5 flex-shrink-0" />
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
                                                        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                                            <Star className="text-amber-500" />
                                                            Why Choose This?
                                                        </h3>
                                                        <ul className="space-y-4">
                                                            {activeSharedTour.whyChoose?.map((item, i) => (
                                                                <li key={i} className="flex gap-3 text-sm font-medium leading-relaxed">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'itinerary' && (
                                        <div className="space-y-12 pl-4">
                                            <div className="relative border-l-2 border-dashed border-[var(--color-primary)]/20 ml-6 space-y-12">
                                                {activeSharedTour.itinerary?.map((step, i) => (
                                                    <div key={i} className="relative pl-12">
                                                        <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-lg">
                                                            {i + 1}
                                                        </div>
                                                        <div className="space-y-2">
                                                            <div className="flex items-center gap-3">
                                                                <h4 className="font-bold text-lg text-gray-900">{step.title}</h4>
                                                                <span className="text-sm font-bold text-[var(--color-primary)]/60 bg-[var(--color-primary)]/5 px-2 py-0.5 rounded-md">
                                                                    {step.time}
                                                                </span>
                                                            </div>
                                                            <p className="text-gray-600 text-sm leading-relaxed max-w-2xl whitespace-pre-line">
                                                                {step.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* {activeTab === 'booking' && (
                                        <div className="bg-gray-50 p-12 rounded-3xl text-center border-2 border-dashed border-gray-200">
                                            <h3 className="text-2xl font-bold mb-4">Ready to Book?</h3>
                                            <p className="text-gray-600 mb-8 max-w-md mx-auto">Use the booking widget on the right to select your date and group size.</p>
                                            <div className="flex justify-center gap-4">
                                                <div className="flex items-center gap-3 text-sm font-bold">
                                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                        <Check size={20} />
                                                    </div>
                                                    Instant Confirmation
                                                </div>
                                            </div>
                                        </div>
                                    )} */}

                                    {activeTab === 'terms' && (
                                        <div className="space-y-6">
                                            <h3 className="text-2xl font-bold mb-6">Booking Terms & Conditions</h3>
                                            <div className="grid gap-4">
                                                {activeSharedTour?.bookingTerms && activeSharedTour.bookingTerms.length > 0 ? (
                                                    activeSharedTour.bookingTerms.map((term, i) => {
                                                        // Handle both string format and object format
                                                        let termHeading = '';
                                                        let termDescriptions = [];

                                                        if (typeof term === 'string') {
                                                            termHeading = term;
                                                            termDescriptions = [];
                                                        } else if (term && typeof term === 'object') {
                                                            termHeading = term.heading || '';
                                                            termDescriptions = Array.isArray(term.description) ? term.description : [];
                                                        }

                                                        return (
                                                            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
                                                                <div className="flex items-start gap-4 mb-3">
                                                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                                                                        {i + 1}
                                                                    </div>
                                                                    <h4 className="font-bold text-gray-900 text-base">{termHeading}</h4>
                                                                </div>
                                                                {termDescriptions.length > 0 && (
                                                                    <ul className="space-y-2 ml-10">
                                                                        {termDescriptions.map((desc, descIdx) => (
                                                                            <li key={descIdx} className="text-gray-600 text-sm leading-relaxed flex items-start gap-3">
                                                                                <span className="text-[var(--color-primary)] font-bold flex-shrink-0">•</span>
                                                                                <span>{String(desc).trim()}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                )}
                                                                {termDescriptions.length === 0 && (
                                                                    <p className="text-gray-500 text-sm ml-10 italic">No detailed description available</p>
                                                                )}
                                                            </div>
                                                        );
                                                    })
                                                ) : (
                                                    <p className="text-gray-500 text-center py-8">No terms available for this tour</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'photos' && (
                                        <div className="rounded-2xl overflow-hidden">
                                            <ImageGallery images={activeSharedTour.gallery} title={activeSharedTour.title} />
                                        </div>
                                    )}

                                    {activeTab === 'faq' && (
                                        <div className="space-y-4">
                                            {activeSharedTour.faqs?.map((faq, i) => (
                                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                                                    <h4 className="font-bold text-gray-900 mb-3 text-lg">{faq.q}</h4>
                                                    <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
                            <BookingWidget tour={activeSharedTour} />

                            <div className="mt-8 bg-[var(--color-primary)] text-white p-8 rounded-3xl shadow-xl">
                                <h4 className="text-xl font-bold mb-4">Tour Highlights</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3 text-sm">
                                        <Clock size={16} className="text-[var(--color-primary-light)]" />
                                        {activeSharedTour.duration} Duration
                                    </li>
                                    {/* <li className="flex items-center gap-3 text-sm">
                                        <Users size={16} className="text-[var(--color-primary-light)]" />
                                        Small Group Settings
                                    </li> */}
                                    <li className="flex items-center gap-3 text-sm">
                                        <DollarSign size={16} className="text-[var(--color-primary-light)]" />
                                        From ${activeSharedTour.price} per person
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const hasActiveFilters = selectedCategory !== 'all' || selectedSeason !== 'all' || priceRange[0] > 0 || priceRange[1] < 600 || searchQuery;

    return (
        <div className="min-h-screen bg-white">
            <PageHero
                tag="Explore Our Adventures"
                heading="All Tours & Activities"
                subheading="Discover your perfect adventure from our collection of carefully curated tours and experiences in Wild Northern Journey National Park."
                image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920"
                Icon={Map}
            />

            {showPrivateModal && <PrivateTourModal onClose={() => setShowPrivateModal(false)} />}


            {/* Results */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Results Count */}
                    <div className="mb-8 flex items-center justify-between">
                        <p className="text-gray-600">
                            Showing <span className="font-bold text-gray-900">{filteredTours.length}</span> tours
                        </p>
                    </div>

                    {/* Tours Grid - Premium Bento Layout (2-3-2 pattern) */}
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 py-10">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className={`bg-gray-100/50 rounded-2xl animate-pulse flex items-center justify-center ${i === 1 ? 'md:col-span-4 h-[500px]' : 'md:col-span-2 h-[350px]'}`}>
                                    <div className="w-10 h-10 border-4 border-[var(--color-primary)]/20 border-t-[var(--color-primary)] rounded-full animate-spin" />
                                </div>
                            ))}
                        </div>
                    ) : filteredTours.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                            <AnimatePresence mode="popLayout">
                                {filteredTours.map((tour, index) => {
                                    // 2-3-2 Pattern (7 items per cycle)
                                    // Row 1: 0(Large-4), 1(Small-2) -> 2 cards
                                    // Row 2: 2(Small-2), 3(Small-2), 4(Small-2) -> 3 cards
                                    // Row 3: 5(Large-4), 6(Small-2) -> 2 cards
                                    const mod = index % 7;
                                    const isLarge = mod === 0 || mod === 5;
                                    const colSpan = isLarge ? 'md:col-span-4' : 'md:col-span-2';

                                    return (
                                        <motion.div
                                            key={tour.id}
                                            layout
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{
                                                duration: 0.7,
                                                delay: (index % 7) * 0.1,
                                                ease: [0.22, 1, 0.36, 1]
                                            }}
                                            className={`${colSpan}`}
                                        >
                                            <ModernTourCard
                                                tour={tour}
                                                index={index}
                                                isLarge={isLarge}
                                            />
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full 
                            flex items-center justify-center">
                                <Search size={40} className="text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">No tours found</h3>
                            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                We couldn't find any tours matching your criteria. Try adjusting your filters or search terms.
                            </p>
                            <button
                                onClick={clearFilters}
                                className="px-6 py-3 bg-[#1b4267] text-white font-bold rounded-lg
                          hover:bg-[#0f2d47] transition-colors"
                            >
                                Clear All Filters
                            </button>
                        </motion.div>
                    )}
                </div>
            </section>
        </div >
    );
};

export default Tours;