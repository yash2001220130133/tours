import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    Users,
    Calendar,
    Star,
    Check,
    MapPin,
    ArrowLeft,
    Share2,
    Heart,
    ChevronDown,
    ChevronUp,
    X,
    Mountain,
    DollarSign
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageGallery from '../components/ImageGallery';
import BookingWidget from '../components/BookingWidget';
import TourCard from '../components/TourCard';
import SectionHeading from '../components/SectionHeading';
import SectionTitle from '../components/SectionTitle';
import AddReviewModal from '../components/AddReviewModal';
import toursData from '../data/tours.json';
import reviewsData from '../data/reviews.json';

const TourDetails = () => {
    const { id } = useParams();
    const [tour, setTour] = useState(null);
    const [isLiked, setIsLiked] = useState(false);
    const [activeTab, setActiveTab] = useState('details');
    const [expandedItinerary, setExpandedItinerary] = useState(0);

    const [showReviewModal, setShowReviewModal] = useState(false);
    const [reviews, setReviews] = useState([]);
    const [relatedTours, setRelatedTours] = useState([]);

    useEffect(() => {
        const loadTourData = async () => {
            // First check local JSON
            let foundTour = toursData.tours.find(t => t.id === id);

            if (!foundTour) {
                // Fetch from API
                try {
                    const { getPackageFullDetails, getPackageReviews, getPackagePricing } = await import('../api/services');
                    const { mapPackageToTour } = await import('../utils/mapper');

                    const res = await getPackageFullDetails(id);
                    if (res.data.data) {
                        const packageData = res.data.data;
                        foundTour = mapPackageToTour(packageData);

                        // Fetch dynamic pricing
                        try {
                            const pricingRes = await getPackagePricing(id);
                            if (pricingRes.data.success && pricingRes.data.data && pricingRes.data.data.length > 0) {
                                const pricing = pricingRes.data.data[0];
                                if (pricing.tourType === 'shared') {
                                    foundTour.pricing = [{
                                        adultPrice: pricing.sharedPricing.adult,
                                        childPrice: pricing.sharedPricing.child
                                    }];
                                }
                            }
                        } catch (e) { console.error("Pricing load error", e); }
                        // Also fetch reviews
                        try {
                            const reviewRes = await getPackageReviews(id);
                            if (reviewRes.data.data) {
                                // Transform backend reviews to frontend format if needed
                                const backendReviews = reviewRes.data.data.map(r => ({
                                    id: r.id,
                                    author: r.user.name,
                                    location: r.user.address?.city || 'Verified User',
                                    rating: r.rating,
                                    date: new Date(r.createdAt).toLocaleDateString(),
                                    title: 'Review',
                                    content: r.comment
                                }));
                                setReviews(backendReviews);
                            }
                        } catch (e) { console.error("Reviews load error", e); }
                    }
                } catch (error) {
                    console.error("Tour fetch error", error);
                }
            } else {
                // Load JSON reviews
                setReviews(reviewsData.reviews.filter(r => r.tourId === id));
            }

            setTour(foundTour);

            // Find related tours based on category
            if (foundTour) {
                const related = toursData.tours
                    .filter(t => t.category === foundTour.category && t.id !== foundTour.id)
                    .slice(0, 4);
                setRelatedTours(related);
            }
        };

        loadTourData();
        window.scrollTo(0, 0);
    }, [id]);

    // Loading state when tour is not yet loaded
    if (!tour) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-32">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading tour details...</p>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'details', label: 'Details', icon: <Star size={16} /> },
        { id: 'itinerary', label: 'Itinerary', icon: <MapPin size={16} /> },
        // { id: 'booking', label: 'Booking', icon: <Clock size={16} /> },
        { id: 'terms', label: 'Booking Terms', icon: <Check size={16} /> },
        { id: 'photos', label: 'Photos', icon: <Share2 size={16} /> },
        { id: 'faq', label: 'FAQs', icon: <Users size={16} /> },
    ];

    return (
        <div className="min-h-screen bg-white font-sans relative overflow-hidden">
            {/* Background Decorative Gradients like TrustedPartners */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[120px]" />
                <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px]" />
                <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[80px]" />
            </div>

            <PageHero
                tag={tour.category}
                heading={tour.title}
                subheading={tour.description}
                image={tour.image}
                Icon={Mountain}
                className="h-[60vh] min-h-[500px]"
            />
            {/* Note for the passangers */}
            <div className="max-w-7xl mx-auto px-6 pt-10 pb-2">
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                    <span className="font-semibold text-gray-500">Capacity note —</span>{" "}
                    SUV: up to 4 guests with luggage, or 6–7 without.{" "}
                    Van: up to 10 guests with luggage, or 14 without.
                </p>
            </div>
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-8">
                        {/* Tabs Navigation - Modern Style matching Tours.jsx */}
                        <div className="bg-gray-100/50 p-2 rounded-2xl mb-8 flex overflow-x-auto no-scrollbar gap-2 sticky top-24 z-30 backdrop-blur-md border border-white/50">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-3 rounded-xl text-sm font-bold uppercase transition-all whitespace-nowrap ${activeTab === tab.id
                                        ? 'bg-white text-[var(--color-primary)] shadow-md'
                                        : 'text-gray-500 hover:text-[var(--color-primary)]'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${id}-${activeTab}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="min-h-0"
                            >
                                {activeTab === 'details' && (
                                    <div className="space-y-8">
                                        {/* Long Description */}
                                        <div className="max-w-none">
                                            <div className="space-y-6 mb-10">
                                                {(tour.longDescription || "").split('\n\n').map((para, i) => (
                                                    <p key={i} className="text-lg md:text-xl leading-relaxed text-gray-700 font-medium">
                                                        {para}
                                                    </p>
                                                ))}
                                            </div>

                                            {/* Premium Pricing Information Bar */}
                                            <div className="bg-blue-50/50 border border-blue-100/50 p-6 rounded-2xl mb-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
                                                <div className="flex items-center gap-6 w-full lg:w-auto">
                                                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-500">
                                                        <DollarSign size={28} />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900">Pricing Information</h4>
                                                        <p className="text-sm text-gray-500 font-medium">Dynamic rates based on group size</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-12 w-full lg:w-auto justify-around lg:justify-end">
                                                    <div className="text-center">
                                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black mb-1">Adult</p>
                                                        <p className="text-4xl font-black text-gray-900 leading-none">
                                                            <span className="text-lg align-top mr-1 font-bold">$</span>
                                                            {tour.pricing?.[0]?.adultPrice || tour.price || '0'}
                                                        </p>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black mb-1">Child</p>
                                                        <p className="text-4xl font-black text-gray-900 leading-none">
                                                            <span className="text-lg align-top mr-1 font-bold">$</span>
                                                            {tour.pricing?.[0]?.childPrice || tour.price || '0'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="bg-white px-6 py-4 rounded-2xl border border-blue-100 shadow-sm w-full lg:w-auto">
                                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 text-center">Requirement</p>
                                                    <p className="text-sm font-bold text-gray-900 text-center flex items-center justify-center gap-2">
                                                        <Users size={14} className="text-blue-400" />
                                                        Min 2 People
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Feature Cards Grid */}
                                            {/* Experience Overview Panel - Compact Layout */}
                                            <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                                                {/* Why Choose This - Horizontal Banner */}
                                                <div className="p-6 md:p-8 bg-amber-50/50 border-b border-amber-100/50">
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <div className="bg-amber-100 p-2 rounded-lg">
                                                            <Star className="text-amber-600 fill-amber-600" size={20} />
                                                        </div>
                                                        <h3 className="text-xl font-bold text-gray-900">Why this tour is special</h3>
                                                    </div>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                                                        {(tour.whyChoose || []).map((item, i) => (
                                                            <div key={i} className="flex items-start gap-3">
                                                                <Star size={14} className="text-amber-500 fill-amber-500 mt-1 flex-shrink-0" />
                                                                <span className="text-gray-700 text-sm font-medium leading-relaxed">{item}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Inclusions Split */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                                                    {/* Included */}
                                                    <div className="p-6 md:p-8">
                                                        <div className="flex items-center gap-3 mb-6">
                                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                                                                <Check size={16} className="text-emerald-600" strokeWidth={3} />
                                                            </div>
                                                            <h3 className="text-lg font-bold text-gray-900">What's Included</h3>
                                                        </div>
                                                        <ul className="grid grid-cols-1 gap-3">
                                                            {(tour.included || []).map((item, i) => (
                                                                <li key={i} className="flex items-start gap-3 text-sm">
                                                                    <Check size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                                                    <span className="text-gray-600 font-medium">{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {/* Excluded */}
                                                    <div className="p-6 md:p-8 bg-gray-50/50">
                                                        <div className="flex items-center gap-3 mb-6">
                                                            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                                                                <X size={16} className="text-rose-500" strokeWidth={3} />
                                                            </div>
                                                            <h3 className="text-lg font-bold text-gray-900">What's Excluded</h3>
                                                        </div>
                                                        <ul className="space-y-3">
                                                            {(tour.excluded || []).map((item, i) => (
                                                                <li key={i} className="flex items-start gap-3 text-sm">
                                                                    <X size={16} className="text-rose-400 mt-0.5 flex-shrink-0" />
                                                                    <span className="text-gray-500">{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'itinerary' && (
                                    <div className="space-y-12 pl-4">
                                        <div className="relative border-l-2 border-dashed border-[var(--color-primary)]/20 ml-6 space-y-12 pb-8">
                                            {(tour.itinerary || []).map((step, i) => (
                                                <div key={i} className="relative pl-12">
                                                    <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-lg">
                                                        {step.type === 'pickup' ? '📍' : step.type === 'drop' ? '🏁' : i + 1}
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-3">
                                                            <h4 className="font-bold text-lg text-gray-900">{step.title}</h4>
                                                            {step.time && (
                                                                <span className="text-sm font-bold text-[var(--color-primary)]/60 bg-[var(--color-primary)]/5 px-2 py-0.5 rounded-md">
                                                                    {step.time}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Route info for pickup */}
                                                        {step.type === 'pickup' && step.route && (
                                                            <p className="text-sm font-semibold text-[var(--color-primary)] mb-4">
                                                                Route: {step.route}
                                                            </p>
                                                        )}

                                                        {/* Description for pickup/drop */}
                                                        {(step.type === 'pickup' || step.type === 'drop') && step.description && (
                                                            <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-4">
                                                                {step.description}
                                                            </p>
                                                        )}

                                                        {/* Locations list for pickup and drop */}
                                                        {(step.type === 'pickup' || step.type === 'drop') && step.locations && step.locations.length > 0 && (
                                                            <div className="mt-4 space-y-3">
                                                                {step.locations.map((location, locIndex) => (
                                                                    <div key={locIndex} className="bg-white p-4 rounded-lg border border-gray-200 flex gap-4 items-start">
                                                                        <div className="flex-shrink-0 mt-1">
                                                                            <MapPin size={18} className="text-[var(--color-primary)]" />
                                                                        </div>
                                                                        <div className="flex-grow">
                                                                            <p className="font-bold text-gray-900">{location.city}</p>
                                                                            <p className="text-sm text-gray-600">{location.time}</p>
                                                                            {location.location && (
                                                                                <p className="text-xs text-gray-500 mt-1">{location.location}</p>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        {/* Regular itinerary description */}
                                                        {step.type === 'itinerary' && (
                                                            <p className="text-gray-600 text-sm leading-relaxed max-w-2xl whitespace-pre-line">
                                                                {step.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'booking' && (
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
                                )}

                                {activeTab === 'terms' && (
                                    <div className="space-y-6">
                                        <h3 className="text-2xl font-bold mb-6">Booking Terms & Conditions</h3>
                                        <div className="grid gap-4">
                                            {(tour.bookingTerms || []).map((term, i) => {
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
                                            })}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'photos' && (
                                    <div className="rounded-2xl overflow-hidden">
                                        <ImageGallery images={tour.gallery} title={tour.title} />
                                    </div>
                                )}

                                {activeTab === 'faq' && (
                                    <div className="space-y-4">
                                        {(tour.faqs || [
                                            { q: "What should I wear?", a: "We recommend dressing in layers. Weather in the Rockies can change quickly. Comfortable walking shoes are a must." },
                                            { q: "Is pick-up included?", a: "Yes, we offer complimentary pick-up from most major hotels in Banff and Lake Louise. Please clarify your location during booking." },
                                            { q: "Are meals included?", a: "Light snacks and water are provided on most tours. Full-day tours usually include a lunch break, but the cost of lunch is typically not included unless specified." },
                                            { q: "Is this tour suitable for children?", a: `Yes, this tour is rated for ${tour.ageRange}. We have child seats available upon request.` }
                                        ]).map((faq, i) => (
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

                    {/* Right Column - Sidebar */}
                    <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
                        <BookingWidget tour={tour} />

                        <div className="mt-8 bg-[var(--color-primary)] text-white p-8 rounded-3xl shadow-xl">
                            <h4 className="text-xl font-bold mb-4">Tour Highlights</h4>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-sm">
                                    <Clock size={16} className="text-[var(--color-primary-light)]" />
                                    {tour.duration} Duration
                                </li>
                                <li className="flex items-center gap-3 text-sm">
                                    <Users size={16} className="text-[var(--color-primary-light)]" />
                                    {tour.ageRange} Settings
                                </li>
                                <li className="flex items-center gap-3 text-sm">
                                    <DollarSign size={16} className="text-[var(--color-primary-light)]" />
                                    Adult: ${tour.pricing?.[0]?.adultPrice || tour.price || '0'} | Child: ${tour.pricing?.[0]?.childPrice || tour.price || '0'}
                                </li>
                                <li className="flex items-center gap-3 text-sm border-t border-white/10 pt-3 mt-1">
                                    <Check size={16} className="text-[var(--color-primary-light)]" />
                                    Minimum 2 people required
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Related Tours */}
                {relatedTours && relatedTours.length > 0 && (
                    <section className="mt-24">
                        <SectionHeading
                            tag="You May Also Like"
                            title={<>Similar <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Tours</span></>}
                            subtitle="Explore more adventures in the same category."
                            align="center"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
                            {relatedTours.map((relTour, index) => (
                                <TourCard key={relTour.id} tour={relTour} index={index} />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {showReviewModal && <AddReviewModal packageId={tour.id} onClose={() => setShowReviewModal(false)} onSuccess={() => window.location.reload()} />}
        </div>
    );
};

export default TourDetails;