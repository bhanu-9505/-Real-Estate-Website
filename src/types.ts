export type ListingType = 'buy' | 'rent' | 'commercial';

export type PropertyType = 
  | 'Apartment'
  | 'Villa'
  | 'Townhouse'
  | 'Penthouse'
  | 'Studio'
  | 'Commercial'
  | 'Single Family';

export type FurnishingStatus = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type ConstructionStatus = 'Ready to Move' | 'Under Construction' | 'Newly Launched';

export interface LocationInfo {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  lat: number;
  lng: number;
  neighborhoodOverview?: string;
}

export interface NearbyPlace {
  id: string;
  type: 'school' | 'hospital' | 'metro' | 'shopping' | 'park' | 'airport' | 'restaurant';
  name: string;
  distance: string;
  rating?: number;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  agency: string;
  experienceYears: number;
  activeListingsCount: number;
  bio: string;
  verified: boolean;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  propertyType: PropertyType;
  listingType: ListingType;
  location: LocationInfo;
  bedrooms: number;
  bathrooms: number;
  area: number; // in sq ft
  yearBuilt: number;
  furnishing: FurnishingStatus;
  constructionStatus: ConstructionStatus;
  images: string[];
  videoUrl?: string;
  virtualTour360Url?: string;
  amenities: string[];
  nearbyPlaces: NearbyPlace[];
  priceHistory: PricePoint[];
  featured: boolean;
  verified: boolean;
  agentId: string;
  agent: Agent;
  viewsCount: number;
  parkingSpaces: number;
  hoaFee?: number;
  propertyTaxYearly?: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'buyer' | 'agent';
  avatar?: string;
  savedFavorites: string[];
  agentProfile?: Agent;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyPrice: number;
  propertyImage: string;
  propertyLocation: string;
  agentId: string;
  agentName: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  preferredVisitDate: string;
  preferredTimeSlot: string;
  message: string;
  status: 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
  type: 'tour' | 'info' | 'offer';
  createdAt: string;
}

export interface FilterState {
  searchTerm: string;
  listingType: ListingType | 'all';
  city: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string; // 'any', '1', '2', '3', '4+'
  bathrooms: string; // 'any', '1', '2', '3+'
  minArea: number;
  maxArea: number;
  furnishing: string;
  constructionStatus: string;
  amenities: string[];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'area-desc';
  verifiedOnly: boolean;
}

export interface LoanCalculation {
  homePrice: number;
  downPayment: number;
  downPaymentPercent: number;
  loanAmount: number;
  interestRate: number;
  loanTermYears: number;
  monthlyPrincipalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyHOA: number;
  totalMonthlyPayment: number;
  totalLoanPayment: number;
  totalInterestPaid: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'ai';
  text: string;
  timestamp: string;
  propertySuggestion?: Property;
}
