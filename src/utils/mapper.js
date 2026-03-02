export const mapPackageToTour = (pkg) => {
    // Helper to get price from pricing array or rate object
    const getPrice = () => {
        if (pkg.pricing && pkg.pricing.length > 0) {
            return pkg.pricing[0].adultPrice || pkg.pricing[0].price || 0;
        }
        return pkg.rate ? pkg.rate.adult : 0;
    };

    // Build complete itinerary with pickup, itinerary items, and drop-off
    const buildCompleteItinerary = () => {
        const itinerary = [];

        // Add pickup section
        if (pkg.schedule && pkg.schedule.pickup) {
            itinerary.push({
                type: 'pickup',
                title: pkg.schedule.pickup.heading || 'Morning Pick-Ups',
                description: pkg.schedule.pickup.description || '',
                route: pkg.schedule.pickup.route || '',
                locations: pkg.schedule.pickup.locations || []
            });
        }

        // Add itinerary items
        if (pkg.itinerary && pkg.itinerary.length > 0) {
            const sortedItinerary = pkg.itinerary.sort((a, b) => a.order - b.order);
            sortedItinerary.forEach((item) => {
                itinerary.push({
                    type: 'itinerary',
                    title: item.title,
                    description: item.description,
                    order: item.order
                });
            });
        }

        // Add drop-off section
        if (pkg.schedule && pkg.schedule.drop) {
            itinerary.push({
                type: 'drop',
                title: pkg.schedule.drop.heading || 'Return Journey',
                description: '',
                locations: pkg.schedule.drop.locations || []
            });
        }

        return itinerary;
    };

    return {
        id: pkg.id || pkg._id,
        title: pkg.name,
        description: pkg.description,
        longDescription: pkg.description,
        image: pkg.image ? (pkg.image.startsWith('http') ? pkg.image : `https://travel-backend-c9n1.onrender.com${pkg.image}`) : '',
        gallery: (pkg.gallery || []).map(g => (typeof g === 'object' ? g.imageUrl : g)).filter(g => g),
        duration: pkg.duration ? (pkg.duration.includes('Day') ? pkg.duration : `${pkg.duration} Days`) : '1 Day',
        ageRange: pkg.allowedAgeGroup ? `${pkg.allowedAgeGroup.min}-${pkg.allowedAgeGroup.max} Years` : 'All Ages',
        season: pkg.season ? (Array.isArray(pkg.season) ? pkg.season.join(', ') : pkg.season) : (Array.isArray(pkg.packageType) ? pkg.packageType.join(', ') : (pkg.packageType || 'Year Round')),
        price: getPrice(),
        pricing: pkg.pricing || [],
        currency: 'USD',
        rating: 4.8,
        reviewCount: 0,
        category: Array.isArray(pkg.packageType) ? pkg.packageType.join(', ') : (pkg.packageType || 'Shared Tours'),
        tourType: pkg.tourType,
        featured: pkg.isActive,
        highlights: pkg.includes || [],
        included: pkg.includes || [],
        excluded: pkg.excludes || [],
        itinerary: buildCompleteItinerary(),
        schedule: pkg.schedule,
        bookingTerms: (pkg.terms || []).map(t => {
            // Handle both old format (strings) and new format (objects)
            if (typeof t === 'string') {
                // Old format: just a string, convert to object with empty description
                return { heading: t, description: [] };
            }
            // New format: already an object
            return {
                heading: t.heading || '',
                description: Array.isArray(t.description) ? t.description : (t.description ? [t.description] : [])
            };
        }),
        whyChoose: (pkg.whyChooseUs || []).map(w => `${w.heading}: ${w.description}`),
        faqs: (pkg.faqs || []).map(f => ({
            q: f.question,
            a: f.answer
        }))
    };
};
