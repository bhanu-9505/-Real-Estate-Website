import React from 'react';
import { 
  SlidersHorizontal, 
  RotateCcw, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Home, 
  DollarSign, 
  Bed, 
  Bath, 
  Maximize2, 
  Sofa, 
  Building
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { INITIAL_FILTERS } from '../context/PropertyContext';

const AVAILABLE_AMENITIES = [
  'Infinity Pool',
  'Spa & Sauna',
  'Smart Home Tech',
  'Wine Cellar',
  'Home Theater',
  'Electric Vehicle Charger',
  'Private Keyed Elevator',
  'Private Yacht Dock (90ft)',
  'Solar Panel Array (12kW)',
  'Private Rooftop Deck',
  '24/7 Security System',
  'Outdoor Summer Kitchen'
];

export const FilterSidebar: React.FC<{ isMobile?: boolean; onCloseMobile?: () => void }> = ({ isMobile, onCloseMobile }) => {
  const { filters, setFilters, updateFilter, resetFilters, filteredProperties } = useProperty();

  const propertyTypes = ['All Types', 'Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Single Family', 'Studio', 'Commercial'];
  const cities = ['All Cities', 'Los Angeles', 'New York', 'Miami', 'San Francisco', 'Austin', 'Seattle', 'Denver', 'Chicago'];

  // Check how many filters are currently modified
  const activeFilterCount = Object.keys(filters).filter(key => {
    const k = key as keyof typeof filters;
    if (k === 'amenities') return filters.amenities.length > 0;
    return filters[k] !== INITIAL_FILTERS[k];
  }).length;

  const toggleAmenity = (amenity: string) => {
    if (filters.amenities.includes(amenity)) {
      updateFilter('amenities', filters.amenities.filter(a => a !== amenity));
    } else {
      updateFilter('amenities', [...filters.amenities, amenity]);
    }
  };

  return (
    <aside className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-6 ${
      isMobile ? 'max-h-[85vh] overflow-y-auto' : 'sticky top-24'
    }`}>
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h2 className="font-bold text-slate-900 dark:text-white font-heading text-lg">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            id="reset-filters-btn"
            onClick={resetFilters}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 font-semibold flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Sort By */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Sort Listings
        </label>
        <select
          id="sort-by-select"
          value={filters.sortBy}
          onChange={e => updateFilter('sortBy', e.target.value as any)}
          className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="featured">Featured / Top Picks</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="newest">Newest Listed</option>
          <option value="area-desc">Area: Largest First</option>
        </select>
      </div>

      {/* City / Metro */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Metro Location
        </label>
        <select
          id="filter-city-select"
          value={filters.city}
          onChange={e => updateFilter('city', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          {cities.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Home className="w-3.5 h-3.5" />
          <span>Property Type</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {propertyTypes.map(t => (
            <button
              key={t}
              id={`filter-type-${t.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => updateFilter('propertyType', t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filters.propertyType === t
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          <span className="flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Max Price</span>
          </span>
          <span className="text-blue-600 dark:text-blue-400 font-extrabold text-sm normal-case">
            {filters.maxPrice >= 10000000 ? 'Any ($10M+)' : `$${(filters.maxPrice / 1000).toLocaleString()}k`}
          </span>
        </div>
        <input
          id="filter-price-slider"
          type="range"
          min={100000}
          max={10000000}
          step={100000}
          value={filters.maxPrice}
          onChange={e => updateFilter('maxPrice', Number(e.target.value))}
          className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
          <span>$100k</span>
          <span>$2.5M</span>
          <span>$5M</span>
          <span>$10M+</span>
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Bed className="w-3.5 h-3.5" />
          <span>Bedrooms</span>
        </label>
        <div className="grid grid-cols-5 gap-1">
          {['any', '1', '2', '3', '4+'].map(b => (
            <button
              key={b}
              id={`filter-beds-${b}`}
              onClick={() => updateFilter('bedrooms', b)}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${
                filters.bedrooms === b
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {b === 'any' ? 'Any' : b}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Bath className="w-3.5 h-3.5" />
          <span>Bathrooms</span>
        </label>
        <div className="grid grid-cols-4 gap-1">
          {['any', '1', '2', '3+'].map(b => (
            <button
              key={b}
              id={`filter-baths-${b}`}
              onClick={() => updateFilter('bathrooms', b)}
              className={`py-2 text-xs font-bold rounded-lg transition-all ${
                filters.bathrooms === b
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {b === 'any' ? 'Any' : b}
            </button>
          ))}
        </div>
      </div>

      {/* Furnishing Status */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Sofa className="w-3.5 h-3.5" />
          <span>Furnishing</span>
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['all', 'Furnished', 'Semi-Furnished', 'Unfurnished'].map(f => (
            <button
              key={f}
              id={`filter-furnishing-${f.toLowerCase()}`}
              onClick={() => updateFilter('furnishing', f)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all truncate ${
                filters.furnishing === f
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {f === 'all' ? 'Any Furnishing' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Construction Status */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Building className="w-3.5 h-3.5" />
          <span>Possession Status</span>
        </label>
        <div className="space-y-1.5">
          {['all', 'Ready to Move', 'Under Construction', 'Newly Launched'].map(s => (
            <button
              key={s}
              id={`filter-status-${s.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => updateFilter('constructionStatus', s)}
              className={`w-full px-3 py-2 text-left text-xs font-semibold rounded-lg transition-all flex items-center justify-between ${
                filters.constructionStatus === s
                  ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                  : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent'
              }`}
            >
              <span>{s === 'all' ? 'All Statuses' : s}</span>
              {filters.constructionStatus === s && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
            </button>
          ))}
        </div>
      </div>

      {/* Verified Listings Only Toggle */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Verified Agents Only</span>
          </div>
          <input
            id="filter-verified-toggle"
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={e => updateFilter('verifiedOnly', e.target.checked)}
            className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
          />
        </label>
      </div>

      {/* Amenities Multi-Checklist */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Luxury Amenities ({filters.amenities.length} selected)
        </label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {AVAILABLE_AMENITIES.map(amenity => {
            const checked = filters.amenities.includes(amenity);
            return (
              <label
                key={amenity}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  checked
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{amenity}</span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAmenity(amenity)}
                  className="w-3.5 h-3.5 accent-blue-600 rounded cursor-pointer"
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* Mobile Close Button */}
      {isMobile && onCloseMobile && (
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onCloseMobile}
            className="w-full py-3 bg-blue-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/20"
          >
            Show {filteredProperties.length} Properties
          </button>
        </div>
      )}

    </aside>
  );
};
