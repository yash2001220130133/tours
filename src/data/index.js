// Data exports
import toursData from './tours.json';
import reviewsData from './reviews.json';

export const tours = toursData.tours;
export const categories = toursData.categories;
export const reviews = reviewsData.reviews;
export const reviewStats = reviewsData.stats;
export const awards = reviewsData.awards;

// Helper functions
export const getTourById = (id) => {
    return tours.find(tour => tour.id === id);
};

export const getToursByCategory = (categoryId) => {
    if (categoryId === 'all') return tours;
    return tours.filter(tour =>
        tour.category.toLowerCase().includes(categoryId.toLowerCase())
    );
};

export const getFeaturedTours = (limit = 8) => {
    return tours.filter(tour => tour.featured).slice(0, limit);
};

export const getRelatedTours = (tourId, limit = 4) => {
    const tour = getTourById(tourId);
    if (!tour) return [];
    return tours
        .filter(t => t.category === tour.category && t.id !== tourId)
        .slice(0, limit);
};

export const getReviewsForTour = (tourId) => {
    return reviews.filter(review => review.tourId === tourId);
};

export const searchTours = (query) => {
    const searchQuery = query.toLowerCase();
    return tours.filter(tour =>
        tour.title.toLowerCase().includes(searchQuery) ||
        tour.description.toLowerCase().includes(searchQuery) ||
        tour.category.toLowerCase().includes(searchQuery)
    );
};
