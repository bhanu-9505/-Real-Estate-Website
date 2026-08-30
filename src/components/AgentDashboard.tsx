import React, { useState } from 'react';
import { 
  Building2, 
  PlusCircle, 
  Inbox, 
  BarChart3, 
  Calendar, 
  Phone, 
  Mail, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Sparkles, 
  Eye, 
  Image as ImageIcon,
  Check,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProperty } from '../context/PropertyContext';
import { Property, Inquiry, ListingType, PropertyType, FurnishingStatus, ConstructionStatus } from '../types';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
];

const DEFAULT_AMENITIES = [
  'Infinity Pool',
  'Spa & Sauna',
  'Smart Home Tech',
  'Wine Cellar',
  'Home Theater',
  'Private Keyed Elevator',
  'Electric Vehicle Charger',
  'Solar Panel Array (12kW)',
  '24/7 Security System',
  'Private Rooftop Deck'
];

export const AgentDashboard: React.FC = () => {
  const { user, switchDemoUser } = useAuth();
  const { properties, refreshProperties, userInquiries, refreshInquiries, setSelectedProperty } = useProperty();

  const [activeTab, setActiveTab] = useState<'listings' | 'new-listing' | 'inquiries'>('listings');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State for new listing
  const [newProp, setNewProp] = useState({
    title: '',
    description: '',
    price: 1250000,
    listingType: 'buy' as ListingType,
    propertyType: 'Villa' as PropertyType,
    address: '450 Ocean Boulevard',
    city: 'Miami',
    state: 'FL',
    zipCode: '33139',
    bedrooms: 4,
    bathrooms: 4,
    area: 3800,
    yearBuilt: 2024,
    furnishing: 'Furnished' as FurnishingStatus,
    constructionStatus: 'Ready to Move' as ConstructionStatus,
    featured: true,
    amenities: ['Infinity Pool', 'Smart Home Tech', 'Wine Cellar', '24/7 Security System'] as string[],
    images: [PRESET_PHOTOS[0], PRESET_PHOTOS[1]] as string[],
    customImageUrl: ''
  });

  // Filter properties belonging to the active user/agent
  const agentProperties = properties.filter(p => {
    if (user?.role === 'agent') {
      return p.agent.id === user.id || p.agent.email === user.email;
    }
    return true; // if demo buyer, show all to let them manage
  });

  const handleCreateProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const agentObj = user?.agentProfile || {
      id: user?.id || 'agent-1',
      name: user?.name || 'Sarah Jenkins',
      email: user?.email || 'sarah.jenkins@estatehub.com',
      phone: user?.phone || '+1 (555) 234-8901',
      avatar: user?.avatar || PRESET_PHOTOS[0],
      rating: 4.9,
      reviewCount: 42,
      agency: 'EstateHub Premier Realty',
      experienceYears: 8,
      activeListingsCount: 6,
      bio: 'Luxury real estate advisor specializing in waterfront estates and prime metropolitan properties.',
      verified: true
    };

    const propertyPayload: Partial<Property> = {
      title: newProp.title || 'Exclusive Luxury Residence',
      description: newProp.description || 'Stunning architectural property featuring bespoke luxury finishes and open concept living.',
      price: Number(newProp.price),
      currency: 'USD',
      listingType: newProp.listingType,
      propertyType: newProp.propertyType,
      location: {
        address: newProp.address,
        city: newProp.city,
        state: newProp.state,
        zipCode: newProp.zipCode,
        country: 'USA',
        lat: 25.7617 + (Math.random() - 0.5) * 0.1,
        lng: -80.1918 + (Math.random() - 0.5) * 0.1
      },
      bedrooms: Number(newProp.bedrooms),
      bathrooms: Number(newProp.bathrooms),
      area: Number(newProp.area),
      yearBuilt: Number(newProp.yearBuilt),
      furnishing: newProp.furnishing,
      constructionStatus: newProp.constructionStatus,
      featured: newProp.featured,
      verified: true,
      images: newProp.images.length > 0 ? newProp.images : [PRESET_PHOTOS[0]],
      amenities: newProp.amenities,
      agentId: agentObj.id,
      agent: agentObj,
      viewsCount: 1,
      parkingSpaces: 2,
      nearbyPlaces: [],
      priceHistory: [{ date: '2025', price: Number(newProp.price) }]
    };

    try {
      await api.createProperty(propertyPayload);
      await refreshProperties();
      confetti({ particleCount: 80, spread: 70 });
      setSuccessMessage('Property listing published successfully!');
      setTimeout(() => {
        setSuccessMessage(null);
        setActiveTab('listings');
      }, 1500);
    } catch (err) {
      console.error(err);
      alert('Failed to publish listing');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!confirm('Are you sure you want to remove this property listing?')) return;
    try {
      await api.deleteProperty(id);
      await refreshProperties();
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateInquiryStatus = async (inquiryId: string, status: Inquiry['status']) => {
    try {
      await api.updateInquiryStatus(inquiryId, status);
      await refreshInquiries();
    } catch (e) {
      console.error(e);
    }
  };

  const filteredInquiries = userInquiries.filter(i => {
    if (inquiryFilter === 'all') return true;
    return i.status === inquiryFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner with Stats & Profile */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'}
            alt="Agent Avatar"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold font-heading">{user?.name || 'Agent Portal'}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-300 text-xs font-bold border border-blue-400/30">
                Licensed Realtor
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              EstateHub Premier Realty • {user?.email}
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
              <span>★ 4.9 Rating (42 reviews)</span>
              <span>•</span>
              <span>8+ Years Experience</span>
            </div>
          </div>
        </div>

        {/* Quick Role Switcher Helper if testing */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          {user?.role !== 'agent' && (
            <button
              onClick={() => switchDemoUser('agent')}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold hover:bg-amber-500/30"
            >
              Switch to Agent Account
            </button>
          )}
          <button
            id="create-new-listing-hero-btn"
            onClick={() => setActiveTab('new-listing')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Listing</span>
          </button>
        </div>

      </div>

      {/* Key Metrics Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Listings</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading mt-1">
            {agentProperties.length}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">100% Verified & Live</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Inquiries</p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-heading mt-1">
            {userInquiries.length}
          </p>
          <p className="text-[11px] text-slate-400 font-medium mt-1">From qualified buyers</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Scheduled Tours</p>
          <p className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 font-heading mt-1">
            {userInquiries.filter(i => i.status === 'confirmed').length}
          </p>
          <p className="text-[11px] text-purple-600 font-semibold mt-1">Confirmed appointments</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Action</p>
          <p className="text-2xl font-extrabold text-amber-500 font-heading mt-1">
            {userInquiries.filter(i => i.status === 'pending').length}
          </p>
          <p className="text-[11px] text-amber-600 font-semibold mt-1">Needs response</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('listings')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
            activeTab === 'listings'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>My Listings ({agentProperties.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
            activeTab === 'inquiries'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>Inquiries & Tour Requests ({userInquiries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('new-listing')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
            activeTab === 'new-listing'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Publish New Property</span>
        </button>
      </div>

      {/* TAB 1: LISTINGS MANAGEMENT */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
              Current Active Portfolios
            </h2>
            <button
              onClick={() => setActiveTab('new-listing')}
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Property</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {agentProperties.map(prop => (
              <div
                key={prop.id}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded uppercase">
                      {prop.listingType}
                    </span>
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded">
                      Active
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-lg font-extrabold text-slate-900 dark:text-white font-heading">
                      ${prop.price.toLocaleString()} {prop.listingType === 'rent' ? '/mo' : ''}
                    </p>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 line-clamp-1">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      📍 {prop.location.address}, {prop.location.city}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {prop.bedrooms > 0 ? `${prop.bedrooms} Beds` : 'Studio'} • {prop.bathrooms} Baths • {prop.area} sqft
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedProperty(prop)}
                    className="px-3 py-1.5 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 font-bold text-xs rounded-lg border border-slate-200 dark:border-slate-600 flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    onClick={() => handleDeleteProperty(prop.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                    title="Delete listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: INQUIRY MANAGEMENT */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          
          {/* Status filters */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
              Buyer Inquiries & Scheduled Walkthroughs
            </h2>

            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              {(['all', 'pending', 'confirmed', 'completed'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setInquiryFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                    inquiryFilter === tab
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredInquiries.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
              <Inbox className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No inquiries found</h3>
              <p className="text-xs text-slate-400">Buyer messages and appointment bookings will show up here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredInquiries.map(inq => (
                <div
                  key={inq.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        inq.status === 'confirmed'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : inq.status === 'completed'
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      }`}>
                        {inq.status}
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {inq.propertyTitle}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {inq.name} • <span className="text-slate-400 font-normal">{inq.email}</span> • <span className="text-slate-400 font-normal">{inq.phone}</span>
                    </p>

                    <p className="text-xs text-slate-600 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                      "{inq.message}"
                    </p>

                    {inq.preferredDate && (
                      <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Requested Visit: {inq.preferredDate} ({inq.preferredTimeSlot || 'Afternoon'})</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 self-end md:self-auto flex-shrink-0">
                    <a
                      href={`mailto:${inq.email}?subject=Regarding inquiry for ${encodeURIComponent(inq.propertyTitle)}`}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                      title="Reply via Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>

                    <a
                      href={`tel:${inq.phone}`}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                      title="Call Buyer"
                    >
                      <Phone className="w-4 h-4" />
                    </a>

                    {inq.status === 'pending' && (
                      <button
                        onClick={() => handleUpdateInquiryStatus(inq.id, 'confirmed')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Confirm Tour
                      </button>
                    )}

                    {inq.status === 'confirmed' && (
                      <button
                        onClick={() => handleUpdateInquiryStatus(inq.id, 'completed')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* TAB 3: CREATE NEW PROPERTY FORM */}
      {activeTab === 'new-listing' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm max-w-4xl mx-auto">
          
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
              Publish New Luxury Listing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Provide comprehensive architectural details, pricing, photography, and amenities.
            </p>
          </div>

          {successMessage && (
            <div className="p-4 mb-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleCreateProperty} className="space-y-6">
            
            {/* Title & Listing Type */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Property Title *
                </label>
                <input
                  type="text"
                  required
                  value={newProp.title}
                  onChange={e => setNewProp(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. The Grand Penthouse at Biscayne Bay"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Listing Type
                </label>
                <select
                  value={newProp.listingType}
                  onChange={e => setNewProp(prev => ({ ...prev, listingType: e.target.value as ListingType }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="buy">For Sale</option>
                  <option value="rent">For Rent</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
            </div>

            {/* Price & Property Type & Year Built */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Price ($) *
                </label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={newProp.price}
                  onChange={e => setNewProp(prev => ({ ...prev, price: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Property Category
                </label>
                <select
                  value={newProp.propertyType}
                  onChange={e => setNewProp(prev => ({ ...prev, propertyType: e.target.value as PropertyType }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Single Family">Single Family</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Year Built
                </label>
                <input
                  type="number"
                  value={newProp.yearBuilt}
                  onChange={e => setNewProp(prev => ({ ...prev, yearBuilt: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Bedrooms, Bathrooms, Area */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Bedrooms
                </label>
                <input
                  type="number"
                  min={0}
                  value={newProp.bedrooms}
                  onChange={e => setNewProp(prev => ({ ...prev, bedrooms: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Bathrooms
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={newProp.bathrooms}
                  onChange={e => setNewProp(prev => ({ ...prev, bathrooms: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Interior Living Area (Sq. Ft)
                </label>
                <input
                  type="number"
                  min={100}
                  value={newProp.area}
                  onChange={e => setNewProp(prev => ({ ...prev, area: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Address & City */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  value={newProp.address}
                  onChange={e => setNewProp(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={newProp.city}
                  onChange={e => setNewProp(prev => ({ ...prev, city: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  State / Zip
                </label>
                <input
                  type="text"
                  value={newProp.state}
                  onChange={e => setNewProp(prev => ({ ...prev, state: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Detailed Property Description
              </label>
              <textarea
                rows={3}
                value={newProp.description}
                onChange={e => setNewProp(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe key architectural elements, views, high-end appliances, and neighborhood prestige..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* High-Resolution Photography Presets */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Select Showcase Photos ({newProp.images.length} selected)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_PHOTOS.map((photoUrl, idx) => {
                  const isSelected = newProp.images.includes(photoUrl);
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (isSelected) {
                          setNewProp(p => ({ ...p, images: p.images.filter(i => i !== photoUrl) }));
                        } else {
                          setNewProp(p => ({ ...p, images: [...p.images, photoUrl] }));
                        }
                      }}
                      className={`relative aspect-[16/10] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                        isSelected ? 'border-blue-600 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={photoUrl} alt="Preset" className="w-full h-full object-cover" />
                      {isSelected && (
                        <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Amenities Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Included Amenities
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DEFAULT_AMENITIES.map(amenity => {
                  const checked = newProp.amenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => {
                        if (checked) {
                          setNewProp(p => ({ ...p, amenities: p.amenities.filter(a => a !== amenity) }));
                        } else {
                          setNewProp(p => ({ ...p, amenities: [...p.amenities, amenity] }));
                        }
                      }}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-left border flex items-center justify-between transition-colors ${
                        checked
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span>{amenity}</span>
                      {checked && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('listings')}
                className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 font-bold text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2"
              >
                {isSubmitting ? 'Publishing...' : 'Publish Listing Online'}
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
};
