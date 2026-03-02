import api from './axios';

// Auth
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);
export const getMe = () => api.get('/auth/me');

// Packages (Tours)
export const getAllPackages = (params) => api.get('/packages', { params });
export const getPackages = (packageType, page = 1, limit = 10) =>
    api.get('/packages', { params: { page, limit, packageType, isActive: true } });
export const getPackageById = (id) => api.get(`/packages/${id}`);
export const createPackage = (formData) => api.post('/packages', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updatePackage = (id, formData) => api.put(`/packages/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deletePackage = (id) => api.delete(`/packages/${id}`);
export const togglePackageStatus = (id) => api.patch(`/packages/${id}/toggle-status`);
export const getPackageFullDetails = (id) => api.get(`/packages/${id}/full-details`);

// Itinerary
export const addItineraryItem = (packageId, data) => api.post(`/packages/${packageId}/itinerary`, data);
export const deleteItineraryItem = (itineraryId) => api.delete(`/packages/itinerary/${itineraryId}`);
export const updateItineraryItem = (id, data) => api.put(`/packages/itinerary/${id}`, data);
export const getPackageItinerary = (packageId) => api.get(`/packages/${packageId}/itinerary`);

// Schedule (Pick-up & Drop)
export const updatePackageSchedule = (packageId, data) => api.put(`/packages/${packageId}/schedule`, data);
export const getPackageSchedule = (packageId) => api.get(`/packages/${packageId}/schedule`);
export const deletePackageSchedule = (packageId) => api.delete(`/packages/${packageId}/schedule`);

// Pricing
export const addPackagePricing = (packageId, data) => api.post(`/packages/${packageId}/pricing`, data);
export const getPackagePricing = (packageId) => api.get(`/packages/${packageId}/pricing`);
export const updatePackagePricing = (packageId, data) => api.put(`/packages/pricing/${packageId}`, data);
export const deletePackagePricing = (packageId) => api.delete(`/packages/pricing/${packageId}`);
export const getPricingByPackageId = (packageId) => api.get(`/pricing/package/${packageId}`);

// FAQs
export const addPackageFaq = (packageId, data) => api.post(`/packages/${packageId}/faqs`, data);
export const getPackageFaqs = (packageId) => api.get(`/packages/${packageId}/faqs`);
export const updatePackageFaq = (faqId, data) => api.put(`/packages/faqs/${faqId}`, data);
export const deletePackageFaq = (faqId) => api.delete(`/packages/faqs/${faqId}`);

// Package Infos (Includes, Excludes, Terms)
export const getPackageInfos = (packageId, type) => api.get(`/packages/${packageId}/infos`, { params: { type } });
export const addPackageInfo = (packageId, data) => api.post(`/packages/${packageId}/infos`, data);
export const updatePackageInfo = (infoId, data) => api.put(`/packages/infos/${infoId}`, data);
export const deletePackageInfo = (infoId) => api.delete(`/packages/infos/${infoId}`);

// Includes, Excludes, Terms, Why Choose Us
export const updatePackageIncludes = (packageId, data) => api.put(`/packages/${packageId}/includes`, data);
export const updatePackageExcludes = (packageId, data) => api.put(`/packages/${packageId}/excludes`, data);
export const updatePackageTerms = (packageId, data) => api.put(`/packages/${packageId}/terms`, data);
export const updatePackageWhyChooseUs = (packageId, data) => api.put(`/packages/${packageId}/why-choose-us`, data);
export const getPackageFeatures = (packageId) => api.get(`/packages/${packageId}/features`);

// Tour Types
export const getTourTypes = () => api.get('/tour-types');
export const getAllTourTypesAdmin = () => api.get('/tour-types/admin');
export const createTourType = (formData) => api.post('/tour-types', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteTourType = (id) => api.delete(`/tour-types/${id}`);

// Social Posts
export const getSocialPosts = () => api.get('/social-posts');
export const createSocialPost = (formData) => api.post('/social-posts', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteSocialPost = (id) => api.delete(`/social-posts/${id}`);

// Site Config (Hero Video)
export const getHeroVideo = (season = null) => {
    const params = season ? { season } : {};
    return api.get('/config/hero-video', { params });
};
export const updateHeroVideo = (videoData) => api.put('/config/hero-video', videoData);
export const uploadHeroVideo = (season, formData) => api.post(`/config/hero-video/${season}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

// Enquiries
export const createEnquiry = (data) => api.post('/enquiries', data);
export const getEnquiries = () => api.get('/enquiries');
export const replyToEnquiry = (id, data) => api.put(`/enquiries/${id}/reply`, data);

// Bookings
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/my-bookings');

// Gallery
export const addPackageGallery = (packageId, formData) => api.post(`/packages/${packageId}/gallery`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getPackageGallery = (packageId) => api.get(`/packages/${packageId}/gallery`);
export const deletePackageGalleryImage = (imageId) => api.delete(`/packages/gallery/${imageId}`);

// Reviews
export const createReview = (packageId, data) => api.post(`/packages/${packageId}/reviews`, data);
export const getPackageReviews = (packageId) => api.get(`/packages/${packageId}/reviews`);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);

// Payments
export const initiatePayment = (data) => api.post('/payments/initiate', data);
export const verifyPayment = (data) => api.post('/payments/verify', data);
export const createPaymentIntent = (data) => api.post('/payments/create-payment-intent', data);
