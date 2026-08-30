import React from 'react';
import { Search, MapPin, Home, DollarSign, Sparkles, SlidersHorizontal } from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { ListingType } from '../types';

export const HeroSearch: React.FC<{ onOpenFilterDrawer?: () => void }> = ({ onOpenFilterDrawer }) => {
  const { filters, updateFilter, openAiModal, filteredProperties } = useProperty();

  const cities = ['All Cities', 'Los Angeles', 'New York', 'Miami', 'San Francisco', 'Austin', 'Seattle', 'Denver', 'Chicago'];
  const propertyTypes = ['All Types', 'Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Single Family', 'Studio', 'Commercial'];

  const quickTags = [
    { label: '🌊 Waterfront', key: 'searchTerm', value: 'waterfront' },
    { label: '🏊 Infinity Pool', key: 'amenity', value: 'Infinity Pool' },
    { label: '🏙️ Penthouses', key: 'propertyType', value: 'Penthouse' },
    { label: '🔑 Ready to Move', key: 'constructionStatus', value: 'Ready to Move' },
    { label: '✨ Furnished', key: 'furnishing', value: 'Furnished' },
    { label: '💰 Luxury Villas', key: 'propertyType', value: 'Villa' }
  ];

  const handleListingTypeChange = (type: ListingType | 'all') => {
    updateFilter('listingType', type);
  };

  const handleTagClick = (tag: typeof quickTags[0]) => {
    if (tag.key === 'propertyType') {
      updateFilter('propertyType', tag.value);
    } else if (tag.key === 'constructionStatus') {
      updateFilter('constructionStatus', tag.value);
    } else if (tag.key === 'furnishing') {
      updateFilter('furnishing', tag.value);
    } else if (tag.key === 'amenity') {
      if (!filters.amenities.includes(tag.value)) {
        updateFilter('amenities', [...filters.amenities, tag.value]);
      }
    } else {
      updateFilter('searchTerm', tag.value);
    }
  };

  return (
    <div className="relative bg-slate-900 text-white overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 mb-8 shadow-2xl border border-slate-800">
      {/* Background Image with Ambient Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-10000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative max-w-5xl mx-auto px-6 py-12 sm:py-16 text-center">
        
        {/* Top AI Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-6 backdrop-blur-sm shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Discover 100+ Verified Prime Residential & Commercial Estates</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-tight mb-4 max-w-3xl mx-auto">
          Find Your Perfect Sanctuary In World-Class Metros
        </h1>
        <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          Explore architect-designed villas, luxury skyline penthouses, and private estates with interactive maps, 360° virtual tours, and instant agent scheduling.
        </p>

        {/* Search Card Container */}
        <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-2xl border border-slate-200/40 dark:border-slate-800 backdrop-blur-md max-w-4xl mx-auto">
          
          {/* Tab Switcher (Buy / Rent / Commercial) */}
          <div className="flex items-center gap-1 sm:gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
            {[
              { id: 'all', label: 'All Properties' },
              { id: 'buy', label: 'Buy' },
              { id: 'rent', label: 'Rent' },
              { id: 'commercial', label: 'Commercial' }
            ].map(tab => (
              <button
                key={tab.id}
                id={`hero-tab-${tab.id}`}
                onClick={() => handleListingTypeChange(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  filters.listingType === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            
            {/* Search Term / Location Input */}
            <div className="sm:col-span-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                id="hero-search-input"
                type="text"
                value={filters.searchTerm}
                onChange={e => updateFilter('searchTerm', e.target.value)}
                placeholder="Address, neighborhood, keywords..."
                className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* City Dropdown */}
            <div className="sm:col-span-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <MapPin className="w-4 h-4" />
              </div>
              <select
                id="hero-city-select"
                value={filters.city}
                onChange={e => updateFilter('city', e.target.value)}
                className="w-full pl-10 pr-8 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition-all cursor-pointer"
              >
                {cities.map(c => (
                  <option key={c} value={c} className="dark:bg-slate-800 text-slate-900 dark:text-white">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type Dropdown */}
            <div className="sm:col-span-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Home className="w-4 h-4" />
              </div>
              <select
                id="hero-type-select"
                value={filters.propertyType}
                onChange={e => updateFilter('propertyType', e.target.value)}
                className="w-full pl-10 pr-8 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition-all cursor-pointer"
              >
                {propertyTypes.map(t => (
                  <option key={t} value={t} className="dark:bg-slate-800 text-slate-900 dark:text-white">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            <div className="sm:col-span-2 flex gap-2">
              <button
                id="hero-search-submit"
                onClick={() => {
                  const el = document.getElementById('properties-catalog');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>

              {onOpenFilterDrawer && (
                <button
                  id="hero-more-filters-btn"
                  onClick={onOpenFilterDrawer}
                  className="sm:hidden p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  title="Advanced Filters"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>
              )}
            </div>

          </div>

          {/* Quick Filter Tags & AI Advisor Link */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-400 dark:text-slate-500 font-medium mr-1">Trending:</span>
              {quickTags.map((tag, idx) => (
                <button
                  key={idx}
                  id={`quick-tag-${idx}`}
                  onClick={() => handleTagClick(tag)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 transition-colors font-medium"
                >
                  {tag.label}
                </button>
              ))}
            </div>

            <button
              id="ai-quick-advisor-btn"
              onClick={() => openAiModal('recommendations')}
              className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 font-bold hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Matchmaker →</span>
            </button>
          </div>

        </div>

        {/* Live inventory badge */}
        <div className="mt-4 text-xs text-slate-400">
          Showing <span className="font-bold text-white">{filteredProperties.length}</span> luxury properties matching current criteria
        </div>

      </div>
    </div>
  );
};
