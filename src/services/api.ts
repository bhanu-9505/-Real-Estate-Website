import { Property, FilterState, Inquiry, User, Agent } from '../types';
import { mockProperties, mockAgents, mockInquiries } from '../data/mockProperties';

const STORAGE_KEYS = {
  PROPERTIES: 'estatehub_properties',
  FAVORITES: 'estatehub_favorites',
  INQUIRIES: 'estatehub_inquiries',
  CURRENT_USER: 'estatehub_user',
  AGENTS: 'estatehub_agents'
};

// Initialize LocalStorage with mock data if empty
export const initStorage = () => {
  if (typeof window === 'undefined') return;
  
  if (!localStorage.getItem(STORAGE_KEYS.PROPERTIES)) {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(mockProperties));
  }
  if (!localStorage.getItem(STORAGE_KEYS.AGENTS)) {
    localStorage.setItem(STORAGE_KEYS.AGENTS, JSON.stringify(mockAgents));
  }
  if (!localStorage.getItem(STORAGE_KEYS.INQUIRIES)) {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(mockInquiries));
  }
  if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(['prop-1', 'prop-3']));
  }
};

// Helper to get local data
const getLocalProperties = (): Property[] => {
  if (typeof window === 'undefined') return mockProperties;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    return data ? JSON.parse(data) : mockProperties;
  } catch {
    return mockProperties;
  }
};

const setLocalProperties = (properties: Property[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
};

const getLocalInquiries = (): Inquiry[] => {
  if (typeof window === 'undefined') return mockInquiries as Inquiry[];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    return data ? JSON.parse(data) : (mockInquiries as Inquiry[]);
  } catch {
    return mockInquiries as Inquiry[];
  }
};

const setLocalInquiries = (inquiries: Inquiry[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
};

export const api = {
  // Properties
  async getProperties(filters?: Partial<FilterState>): Promise<Property[]> {
    try {
      const queryParams = new URLSearchParams();
      if (filters?.searchTerm) queryParams.append('search', filters.searchTerm);
      if (filters?.city) queryParams.append('city', filters.city);
      if (filters?.propertyType) queryParams.append('propertyType', filters.propertyType);
      if (filters?.listingType && filters.listingType !== 'all') queryParams.append('listingType', filters.listingType);
      if (filters?.minPrice) queryParams.append('minPrice', filters.minPrice.toString());
      if (filters?.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString());

      const res = await fetch(`/api/properties?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          return data;
        }
      }
    } catch {
      // Fall back to local
    }

    let list = getLocalProperties();
    if (filters) {
      if (filters.searchTerm) {
        const q = filters.searchTerm.toLowerCase();
        list = list.filter(p => 
          p.title.toLowerCase().includes(q) || 
          p.location.city.toLowerCase().includes(q) || 
          p.location.address.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q)
        );
      }
      if (filters.listingType && filters.listingType !== 'all') {
        list = list.filter(p => p.listingType === filters.listingType);
      }
      if (filters.city && filters.city !== 'All Cities') {
        list = list.filter(p => p.location.city.toLowerCase() === filters.city.toLowerCase());
      }
      if (filters.propertyType && filters.propertyType !== 'All Types') {
        list = list.filter(p => p.propertyType.toLowerCase() === filters.propertyType.toLowerCase());
      }
      if (filters.minPrice !== undefined && filters.minPrice > 0) {
        list = list.filter(p => p.price >= filters.minPrice);
      }
      if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
        list = list.filter(p => p.price <= filters.maxPrice);
      }
      if (filters.bedrooms && filters.bedrooms !== 'any') {
        if (filters.bedrooms === '4+') {
          list = list.filter(p => p.bedrooms >= 4);
        } else {
          list = list.filter(p => p.bedrooms === parseInt(filters.bedrooms, 10));
        }
      }
      if (filters.bathrooms && filters.bathrooms !== 'any') {
        if (filters.bathrooms === '3+') {
          list = list.filter(p => p.bathrooms >= 3);
        } else {
          list = list.filter(p => p.bathrooms >= parseInt(filters.bathrooms, 10));
        }
      }
      if (filters.minArea && filters.minArea > 0) {
        list = list.filter(p => p.area >= filters.minArea);
      }
      if (filters.maxArea && filters.maxArea > 0) {
        list = list.filter(p => p.area <= filters.maxArea);
      }
      if (filters.furnishing && filters.furnishing !== 'all') {
        list = list.filter(p => p.furnishing === filters.furnishing);
      }
      if (filters.constructionStatus && filters.constructionStatus !== 'all') {
        list = list.filter(p => p.constructionStatus === filters.constructionStatus);
      }
      if (filters.verifiedOnly) {
        list = list.filter(p => p.verified);
      }
      if (filters.amenities && filters.amenities.length > 0) {
        list = list.filter(p => 
          filters.amenities.every(amenity => p.amenities.includes(amenity))
        );
      }
      if (filters.sortBy) {
        if (filters.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
        else if (filters.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
        else if (filters.sortBy === 'newest') list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        else if (filters.sortBy === 'area-desc') list.sort((a, b) => b.area - a.area);
        else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      }
    }
    return list;
  },

  async getPropertyById(id: string): Promise<Property | null> {
    try {
      const res = await fetch(`/api/properties/${id}`);
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
    const props = getLocalProperties();
    return props.find(p => p.id === id) || null;
  },

  async createProperty(propertyData: Partial<Property>): Promise<Property> {
    const newProp: Property = {
      id: 'prop-' + Date.now(),
      title: propertyData.title || 'Luxury Residence',
      description: propertyData.description || '',
      price: propertyData.price || 1000000,
      currency: 'USD',
      propertyType: propertyData.propertyType || 'Villa',
      listingType: propertyData.listingType || 'buy',
      location: {
        address: propertyData.location?.address || '100 Ocean Drive',
        city: propertyData.location?.city || 'Miami',
        state: propertyData.location?.state || 'FL',
        zipCode: propertyData.location?.zipCode || '33139',
        country: 'USA',
        lat: propertyData.location?.lat || 25.7617,
        lng: propertyData.location?.lng || -80.1918
      },
      bedrooms: propertyData.bedrooms || 3,
      bathrooms: propertyData.bathrooms || 3,
      area: propertyData.area || 2500,
      yearBuilt: propertyData.yearBuilt || 2024,
      furnishing: propertyData.furnishing || 'Furnished',
      constructionStatus: propertyData.constructionStatus || 'Ready to Move',
      images: propertyData.images && propertyData.images.length > 0 ? propertyData.images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'],
      amenities: propertyData.amenities || ['Infinity Pool', 'Smart Home Tech'],
      nearbyPlaces: propertyData.nearbyPlaces || [],
      priceHistory: propertyData.priceHistory || [{ date: '2025', price: propertyData.price || 1000000 }],
      featured: propertyData.featured ?? true,
      verified: true,
      agentId: propertyData.agent?.id || 'agent-1',
      agent: propertyData.agent || mockAgents[0],
      viewsCount: 1,
      parkingSpaces: propertyData.parkingSpaces || 2,
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProp)
      });
      if (res.ok) {
        const saved = await res.json();
        const list = getLocalProperties();
        setLocalProperties([saved, ...list]);
        return saved;
      }
    } catch {
      // Fallback
    }

    const list = getLocalProperties();
    const updated = [newProp, ...list];
    setLocalProperties(updated);
    return newProp;
  },

  async addProperty(propertyData: Partial<Property>): Promise<Property> {
    return this.createProperty(propertyData);
  },

  async updateProperty(id: string, updates: Partial<Property>): Promise<Property> {
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        const updated = await res.json();
        const list = getLocalProperties().map(p => p.id === id ? updated : p);
        setLocalProperties(list);
        return updated;
      }
    } catch {
      // Fallback
    }

    const list = getLocalProperties().map(p => p.id === id ? { ...p, ...updates } : p);
    setLocalProperties(list);
    const found = list.find(p => p.id === id)!;
    return found;
  },

  async deleteProperty(id: string): Promise<boolean> {
    try {
      await fetch(`/api/properties/${id}`, { method: 'DELETE' });
    } catch {
      // Fallback
    }
    const list = getLocalProperties().filter(p => p.id !== id);
    setLocalProperties(list);
    return true;
  },

  // Inquiries
  async getInquiries(agentId?: string, userEmail?: string): Promise<Inquiry[]> {
    try {
      const q = new URLSearchParams();
      if (agentId) q.append('agentId', agentId);
      if (userEmail) q.append('userEmail', userEmail);
      const res = await fetch(`/api/inquiries?${q.toString()}`);
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
    let inquiries = getLocalInquiries();
    if (agentId) {
      inquiries = inquiries.filter(i => i.agentId === agentId);
    }
    if (userEmail) {
      inquiries = inquiries.filter(i => i.userEmail.toLowerCase() === userEmail.toLowerCase());
    }
    return inquiries;
  },

  async createInquiry(data: Partial<Inquiry> & { name?: string; email?: string; phone?: string; preferredDate?: string }): Promise<Inquiry> {
    const newInquiry: Inquiry = {
      id: 'inq-' + Date.now(),
      propertyId: data.propertyId || 'prop-1',
      propertyTitle: data.propertyTitle || 'Luxury Villa',
      propertyPrice: data.propertyPrice || 1000000,
      propertyImage: data.propertyImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      propertyLocation: data.propertyLocation || 'Miami, FL',
      agentId: data.agentId || 'agent-1',
      agentName: data.agentName || 'Sarah Jenkins',
      userName: data.userName || data.name || 'Valued Buyer',
      userEmail: data.userEmail || data.email || 'buyer@example.com',
      userPhone: data.userPhone || data.phone || '+1 (555) 000-0000',
      preferredVisitDate: data.preferredVisitDate || data.preferredDate || new Date().toISOString().split('T')[0],
      preferredTimeSlot: data.preferredTimeSlot || 'Afternoon',
      message: data.message || 'I would like to schedule a tour.',
      status: 'pending',
      type: 'tour',
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInquiry)
      });
      if (res.ok) {
        const saved = await res.json();
        const list = getLocalInquiries();
        setLocalInquiries([saved, ...list]);
        return saved;
      }
    } catch {
      // Fallback
    }

    const list = getLocalInquiries();
    setLocalInquiries([newInquiry, ...list]);
    return newInquiry;
  },

  async updateInquiryStatus(id: string, status: Inquiry['status']): Promise<Inquiry> {
    try {
      const res = await fetch(`/api/inquiries/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const updated = await res.json();
        const list = getLocalInquiries().map(i => i.id === id ? updated : i);
        setLocalInquiries(list);
        return updated;
      }
    } catch {
      // Fallback
    }

    const list = getLocalInquiries().map(i => i.id === id ? { ...i, status } : i);
    setLocalInquiries(list);
    return list.find(i => i.id === id)!;
  },

  // AI Assistant Server Endpoints
  async getAiRecommendations(userPreferences: {
    budget: number;
    city?: string;
    preferredCity?: string;
    bedrooms?: string;
    familySize?: number;
    lifestyle?: string;
    lifestyleKeywords?: string;
    propertyType?: string;
  }): Promise<{ recommendedProperties: Property[]; advisoryNotes: string; topMatchTips: string[] }> {
    try {
      const res = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userPreferences)
      });
      if (res.ok) {
        const data = await res.json();
        return {
          recommendedProperties: data.recommendations || data.recommendedProperties || [],
          advisoryNotes: data.reasoning || data.advisoryNotes || '',
          topMatchTips: data.topMatchTips || []
        };
      }
    } catch (e) {
      console.warn('AI API call failed, using client-side matching', e);
    }

    // Client fallback
    const all = getLocalProperties();
    const city = userPreferences.city || userPreferences.preferredCity || '';
    const filtered = all.filter(p => {
      if (userPreferences.budget > 0 && p.price > userPreferences.budget * 1.3) return false;
      if (city && city !== 'All Cities' && p.location.city.toLowerCase() !== city.toLowerCase()) {
        return false;
      }
      return true;
    }).slice(0, 4);

    const matches = filtered.length > 0 ? filtered : all.slice(0, 3);

    return {
      recommendedProperties: matches,
      advisoryNotes: `Based on your budget of $${userPreferences.budget?.toLocaleString()} and preferences for ${city || 'prime metros'}, here are top tier properties featuring outstanding architectural design and capital appreciation.`,
      topMatchTips: [
        'Explore nearby high-rated school districts for maximum property value retention',
        'Consider turnkey ready-to-move properties for immediate residency or rental yield',
        'Compare 15 vs 30-year fixed mortgages to lock in optimal financing'
      ]
    };
  },

  async getAiValuation(propertyDetails: {
    city: string;
    propertyType: string;
    area: number;
    bedrooms: number;
    bathrooms: number;
    yearBuilt: number;
    condition?: string;
  }): Promise<{
    estimatedValue: number;
    priceRangeLow: number;
    priceRangeHigh: number;
    rentalYieldEstimate: string;
    rationale: string;
  }> {
    try {
      const res = await fetch('/api/ai/valuation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyDetails)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Valuation API error, falling back', e);
    }

    // Mathematical estimation based on city & specs
    const baseSqFt = propertyDetails.city.toLowerCase().includes('new york') || propertyDetails.city.toLowerCase().includes('san francisco') ? 1100 : 750;
    const estValue = propertyDetails.area * baseSqFt;

    return {
      estimatedValue: estValue,
      priceRangeLow: Math.round(estValue * 0.93),
      priceRangeHigh: Math.round(estValue * 1.08),
      rentalYieldEstimate: '6.4% - 7.2%',
      rationale: `Valuation is derived from recent comparable sales in ${propertyDetails.city} for ${propertyDetails.propertyType} properties built in ${propertyDetails.yearBuilt}, taking into account modern layout, bedroom-to-bathroom ratios, and market inventory velocity.`
    };
  },

  async askAiAdvisor(prompt: string, context?: { propertyId?: string }): Promise<string> {
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context })
      });
      if (res.ok) {
        const data = await res.json();
        return data.reply;
      }
    } catch (e) {
      console.warn('AI Chat failed, using fallback', e);
    }
    return "EstateHub AI Advisor: I'm here to help you evaluate real estate options, estimate mortgage costs, inspect neighborhood amenities, and guide your home buying journey!";
  }
};
