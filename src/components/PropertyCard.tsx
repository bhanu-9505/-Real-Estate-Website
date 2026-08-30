import React, { useState } from 'react';
import { 
  Heart, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Scale, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  Phone
} from 'lucide-react';
import { Property } from '../types';
import { useProperty } from '../context/PropertyContext';

export const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  const { 
    setSelectedProperty, 
    toggleFavorite, 
    isFavorite, 
    addToComparison, 
    removeFromComparison, 
    isInComparison,
    openInquiryModal
  } = useProperty();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const favorited = isFavorite(property.id);
  const inComparison = isInComparison(property.id);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(property.id);
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inComparison) {
      removeFromComparison(property.id);
    } else {
      addToComparison(property);
    }
  };

  const formattedPrice = property.listingType === 'rent'
    ? `$${property.price.toLocaleString()}/mo`
    : `$${property.price.toLocaleString()}`;

  const pricePerSqFt = property.area > 0 ? Math.round(property.price / property.area) : null;

  return (
    <div 
      id={`property-card-${property.id}`}
      onClick={() => setSelectedProperty(property)}
      className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/10 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Carousel Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800 select-none">
        <img
          src={property.images[currentImageIndex] || property.images[0]}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Carousel Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              title="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              title="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-md ${
            property.listingType === 'rent'
              ? 'bg-purple-600 text-white'
              : property.listingType === 'commercial'
              ? 'bg-amber-600 text-white'
              : 'bg-blue-600 text-white'
          }`}>
            {property.listingType === 'buy' ? 'For Sale' : property.listingType === 'rent' ? 'For Rent' : 'Commercial'}
          </span>

          {property.featured && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500/90 backdrop-blur-sm text-white text-[11px] font-bold flex items-center gap-1 shadow-md">
              <Sparkles className="w-3 h-3" />
              <span>Featured</span>
            </span>
          )}

          {property.verified && (
            <span className="px-2 py-1 rounded-full bg-emerald-600/90 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1 shadow-md">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </span>
          )}
        </div>

        {/* Top Right Action Buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          {/* Compare Button */}
          <button
            onClick={handleCompareClick}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
              inComparison
                ? 'bg-indigo-600 text-white ring-2 ring-white shadow-md'
                : 'bg-black/40 hover:bg-black/70 text-white'
            }`}
            title={inComparison ? 'Remove from Comparison' : 'Add to Compare'}
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
              favorited
                ? 'bg-rose-500 text-white ring-2 ring-white shadow-md scale-110'
                : 'bg-black/40 hover:bg-black/70 text-white'
            }`}
            title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Left Price & Dots */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white z-10">
          <div>
            <p className="text-xl sm:text-2xl font-extrabold tracking-tight font-heading drop-shadow-md">
              {formattedPrice}
            </p>
            {pricePerSqFt && property.listingType === 'buy' && (
              <p className="text-[11px] text-slate-200 drop-shadow">
                ${pricePerSqFt}/sq ft
              </p>
            )}
          </div>

          {/* Dots */}
          {property.images.length > 1 && (
            <div className="flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
              {property.images.slice(0, 5).map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    currentImageIndex === i ? 'w-3 bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        
        {/* Title & Location */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {property.propertyType}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {property.constructionStatus}
            </span>
          </div>

          <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg font-heading leading-snug line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {property.title}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span>{property.location.address}, {property.location.city}, {property.location.state}</span>
          </p>
        </div>

        {/* Specs Ribbon */}
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-slate-700 dark:text-slate-300 text-xs border border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-blue-500" />
            <span className="font-semibold">{property.bedrooms > 0 ? `${property.bedrooms} Beds` : 'Studio'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-blue-500" />
            <span className="font-semibold">{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-blue-500" />
            <span className="font-semibold">{property.area.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Card Footer: Agent Pill & Quick Actions */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          {/* Agent info */}
          <div className="flex items-center gap-2 truncate">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <div className="truncate">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{property.agent.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{property.agent.agency}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                openInquiryModal(property);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 hover:bg-blue-100 text-xs font-bold transition-colors flex items-center gap-1"
              title="Schedule a Tour"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tour</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProperty(property);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              Details
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
