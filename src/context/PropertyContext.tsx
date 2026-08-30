import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Property, FilterState, Inquiry } from '../types';
import { api, initStorage } from '../services/api';
import { useAuth } from './AuthContext';

export const INITIAL_FILTERS: FilterState = {
  searchTerm: '',
  listingType: 'all',
  city: 'All Cities',
  propertyType: 'All Types',
  minPrice: 0,
  maxPrice: 10000000,
  bedrooms: 'any',
  bathrooms: 'any',
  minArea: 0,
  maxArea: 10000,
  furnishing: 'all',
  constructionStatus: 'all',
  amenities: [],
  sortBy: 'featured',
  verifiedOnly: false
};

interface PropertyContextType {
  properties: Property[];
  filteredProperties: Property[];
  loading: boolean;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  favorites: string[];
  toggleFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;
  comparisonList: Property[];
  addToComparison: (prop: Property) => void;
  removeFromComparison: (propertyId: string) => void;
  clearComparison: () => void;
  isInComparison: (propertyId: string) => boolean;
  isComparisonModalOpen: boolean;
  setIsComparisonModalOpen: (open: boolean) => void;
  viewMode: 'grid' | 'split' | 'map';
  setViewMode: (mode: 'grid' | 'split' | 'map') => void;
  // Modals
  inquiryProperty: Property | null;
  openInquiryModal: (prop: Property) => void;
  closeInquiryModal: () => void;
  isLoanCalcOpen: boolean;
  loanCalcPreloadPrice: number | null;
  openLoanCalc: (price?: number) => void;
  closeLoanCalc: () => void;
  isAiModalOpen: boolean;
  openAiModal: (initialTab?: 'recommendations' | 'valuation' | 'chat') => void;
  closeAiModal: () => void;
  aiModalTab: 'recommendations' | 'valuation' | 'chat';
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  activeTab: 'explore' | 'map' | 'favorites' | 'agent-dashboard' | 'compare';
  setActiveTab: (tab: 'explore' | 'map' | 'favorites' | 'agent-dashboard' | 'compare') => void;
  refreshProperties: () => Promise<void>;
  userInquiries: Inquiry[];
  refreshInquiries: () => Promise<void>;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('estatehub_favorites');
      return saved ? JSON.parse(saved) : ['prop-1', 'prop-3'];
    }
    return ['prop-1', 'prop-3'];
  });
  const [comparisonList, setComparisonList] = useState<Property[]>([]);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'split' | 'map'>('grid');
  const [activeTab, setActiveTab] = useState<'explore' | 'map' | 'favorites' | 'agent-dashboard' | 'compare'>('explore');

  // Modals
  const [inquiryProperty, setInquiryProperty] = useState<Property | null>(null);
  const [isLoanCalcOpen, setIsLoanCalcOpen] = useState(false);
  const [loanCalcPreloadPrice, setLoanCalcPreloadPrice] = useState<number | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiModalTab, setAiModalTab] = useState<'recommendations' | 'valuation' | 'chat'>('recommendations');
  const [userInquiries, setUserInquiries] = useState<Inquiry[]>([]);

  // Dark mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('estatehub_theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    initStorage();
    loadProperties();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('estatehub_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('estatehub_theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('estatehub_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    refreshInquiries();
  }, [user]);

  const loadProperties = async () => {
    setLoading(true);
    try {
      const data = await api.getProperties();
      setProperties(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const refreshProperties = async () => {
    const data = await api.getProperties();
    setProperties(data);
  };

  const refreshInquiries = async () => {
    if (!user) {
      setUserInquiries([]);
      return;
    }
    try {
      const list = await api.getInquiries(
        user.role === 'agent' ? user.id : undefined,
        user.role === 'buyer' ? user.email : undefined
      );
      setUserInquiries(list);
    } catch (e) {
      console.error(e);
    }
  };

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => {
      if (prev.includes(propertyId)) {
        return prev.filter(id => id !== propertyId);
      } else {
        return [...prev, propertyId];
      }
    });
  };

  const isFavorite = (propertyId: string) => favorites.includes(propertyId);

  const addToComparison = (prop: Property) => {
    if (comparisonList.length >= 4) {
      alert('You can compare up to 4 properties simultaneously.');
      return;
    }
    if (!comparisonList.some(p => p.id === prop.id)) {
      setComparisonList(prev => [...prev, prop]);
    }
  };

  const removeFromComparison = (propertyId: string) => {
    setComparisonList(prev => prev.filter(p => p.id !== propertyId));
  };

  const clearComparison = () => {
    setComparisonList([]);
  };

  const isInComparison = (propertyId: string) => comparisonList.some(p => p.id === propertyId);

  const openInquiryModal = (prop: Property) => {
    setInquiryProperty(prop);
  };

  const closeInquiryModal = () => {
    setInquiryProperty(null);
  };

  const openLoanCalc = (price?: number) => {
    if (price) setLoanCalcPreloadPrice(price);
    setIsLoanCalcOpen(true);
  };

  const closeLoanCalc = () => {
    setIsLoanCalcOpen(false);
    setLoanCalcPreloadPrice(null);
  };

  const openAiModal = (tab: 'recommendations' | 'valuation' | 'chat' = 'recommendations') => {
    setAiModalTab(tab);
    setIsAiModalOpen(true);
  };

  const closeAiModal = () => {
    setIsAiModalOpen(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Filtered properties computation
  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      // Search term
      if (filters.searchTerm) {
        const q = filters.searchTerm.toLowerCase();
        const matches = 
          p.title.toLowerCase().includes(q) ||
          p.location.city.toLowerCase().includes(q) ||
          p.location.address.toLowerCase().includes(q) ||
          p.propertyType.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Listing Type
      if (filters.listingType !== 'all' && p.listingType !== filters.listingType) {
        return false;
      }

      // City
      if (filters.city !== 'All Cities' && p.location.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }

      // Property Type
      if (filters.propertyType !== 'All Types' && p.propertyType.toLowerCase() !== filters.propertyType.toLowerCase()) {
        return false;
      }

      // Price Range
      if (p.price < filters.minPrice || p.price > filters.maxPrice) {
        return false;
      }

      // Bedrooms
      if (filters.bedrooms !== 'any') {
        if (filters.bedrooms === '4+' && p.bedrooms < 4) return false;
        if (filters.bedrooms !== '4+' && p.bedrooms !== parseInt(filters.bedrooms, 10)) return false;
      }

      // Bathrooms
      if (filters.bathrooms !== 'any') {
        if (filters.bathrooms === '3+' && p.bathrooms < 3) return false;
        if (filters.bathrooms !== '3+' && p.bathrooms < parseInt(filters.bathrooms, 10)) return false;
      }

      // Area
      if (p.area < filters.minArea || p.area > filters.maxArea) {
        return false;
      }

      // Furnishing
      if (filters.furnishing !== 'all' && p.furnishing !== filters.furnishing) {
        return false;
      }

      // Status
      if (filters.constructionStatus !== 'all' && p.constructionStatus !== filters.constructionStatus) {
        return false;
      }

      // Verified Only
      if (filters.verifiedOnly && !p.verified) {
        return false;
      }

      // Amenities
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => p.amenities.includes(amenity));
        if (!hasAllAmenities) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (filters.sortBy === 'area-desc') return b.area - a.area;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [properties, filters]);

  return (
    <PropertyContext.Provider
      value={{
        properties,
        filteredProperties,
        loading,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        selectedProperty,
        setSelectedProperty,
        favorites,
        toggleFavorite,
        isFavorite,
        comparisonList,
        addToComparison,
        removeFromComparison,
        clearComparison,
        isInComparison,
        isComparisonModalOpen,
        setIsComparisonModalOpen,
        viewMode,
        setViewMode,
        inquiryProperty,
        openInquiryModal,
        closeInquiryModal,
        isLoanCalcOpen,
        loanCalcPreloadPrice,
        openLoanCalc,
        closeLoanCalc,
        isAiModalOpen,
        openAiModal,
        closeAiModal,
        aiModalTab,
        isDarkMode,
        toggleDarkMode,
        activeTab,
        setActiveTab,
        refreshProperties,
        userInquiries,
        refreshInquiries
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
};
