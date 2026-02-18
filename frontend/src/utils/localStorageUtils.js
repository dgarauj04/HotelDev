import { initialHotels, initialPackages } from '../data/mockData';

// Chaves do localStorage
const KEYS = {
  HOTELS: 'hoteldev_hotels',
  PACKAGES: 'hoteldev_packages',
  REVIEWS: 'hoteldev_reviews',
  INITIALIZED: 'hoteldev_initialized'
};

// Inicializar dados se for a primeira vez
export const initializeData = () => {
  const isInitialized = localStorage.getItem(KEYS.INITIALIZED);
  
  if (!isInitialized) {
    localStorage.setItem(KEYS.HOTELS, JSON.stringify(initialHotels));
    localStorage.setItem(KEYS.PACKAGES, JSON.stringify(initialPackages));
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify([]));
    localStorage.setItem(KEYS.INITIALIZED, 'true');
  }
};

// HOTELS
export const getAllHotels = () => {
  const hotels = localStorage.getItem(KEYS.HOTELS);
  return hotels ? JSON.parse(hotels) : [];
};

export const getHotelById = (id) => {
  const hotels = getAllHotels();
  return hotels.find(hotel => hotel.id === id);
};

export const filterHotels = ({ city, min_price, max_price, min_rating }) => {
  let hotels = getAllHotels();
  
  if (city && city !== 'all') {
    hotels = hotels.filter(h => h.city.toLowerCase() === city.toLowerCase());
  }
  
  if (min_price !== undefined && min_price !== null) {
    hotels = hotels.filter(h => h.price_per_night >= min_price);
  }
  
  if (max_price !== undefined && max_price !== null) {
    hotels = hotels.filter(h => h.price_per_night <= max_price);
  }
  
  if (min_rating !== undefined && min_rating !== null && min_rating > 0) {
    hotels = hotels.filter(h => h.rating >= min_rating);
  }
  
  return hotels;
};

// PACKAGES
export const getAllPackages = () => {
  const packages = localStorage.getItem(KEYS.PACKAGES);
  return packages ? JSON.parse(packages) : [];
};

export const getPackageById = (id) => {
  const packages = getAllPackages();
  return packages.find(pkg => pkg.id === id);
};

export const filterPackages = ({ destination, min_price, max_price, min_rating, max_duration }) => {
  let packages = getAllPackages();
  
  if (destination) {
    packages = packages.filter(p => 
      p.destination.toLowerCase().includes(destination.toLowerCase())
    );
  }
  
  if (min_price !== undefined && min_price !== null) {
    packages = packages.filter(p => p.price >= min_price);
  }
  
  if (max_price !== undefined && max_price !== null) {
    packages = packages.filter(p => p.price <= max_price);
  }
  
  if (min_rating !== undefined && min_rating !== null && min_rating > 0) {
    packages = packages.filter(p => p.rating >= min_rating);
  }
  
  if (max_duration !== undefined && max_duration !== null && max_duration < 30) {
    packages = packages.filter(p => p.duration_days <= max_duration);
  }
  
  return packages;
};

// REVIEWS
export const getAllReviews = () => {
  const reviews = localStorage.getItem(KEYS.REVIEWS);
  return reviews ? JSON.parse(reviews) : [];
};

export const getReviewsByItemId = (itemId) => {
  const reviews = getAllReviews();
  return reviews.filter(review => review.item_id === itemId);
};

export const addReview = (reviewData) => {
  const reviews = getAllReviews();
  const newReview = {
    id: `review-${Date.now()}`,
    ...reviewData,
    created_at: new Date().toISOString()
  };
  reviews.push(newReview);
  localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  return newReview;
};

// Buscar por termo
export const searchHotels = (searchTerm) => {
  const hotels = getAllHotels();
  if (!searchTerm) return hotels;
  
  const term = searchTerm.toLowerCase();
  return hotels.filter(hotel => 
    hotel.name.toLowerCase().includes(term) ||
    hotel.location.toLowerCase().includes(term) ||
    hotel.city.toLowerCase().includes(term) ||
    hotel.country.toLowerCase().includes(term)
  );
};

export const searchPackages = (searchTerm) => {
  const packages = getAllPackages();
  if (!searchTerm) return packages;
  
  const term = searchTerm.toLowerCase();
  return packages.filter(pkg => 
    pkg.name.toLowerCase().includes(term) ||
    pkg.destination.toLowerCase().includes(term)
  );
};