import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Scale, 
  Share2, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  DollarSign, 
  Phone, 
  Mail, 
  Compass, 
  Video, 
  School, 
  Activity, 
  Train, 
  ShoppingBag, 
  Trees, 
  Plane, 
  ChevronLeft, 
  ChevronRight, 
  Maximize, 
  Calculator, 
  TrendingUp, 
  Car,
  CheckCircle2,
  Clock,
  Send
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { InteractiveMap } from './InteractiveMap';
import confetti from 'canvas-confetti';

export const PropertyDetailsModal: React.FC = () => {
  const { 
    selectedProperty, 
    setSelectedProperty, 
    toggleFavorite, 
    isFavorite, 
    addToComparison, 
    isInComparison, 
    removeFromComparison,
    openInquiryModal,
    openLoanCalc,
    openAiModal
  } = useProperty();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeMediaTab, setActiveMediaTab] = useState<'photos' | 'virtual360' | 'video' | 'map'>('photos');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!selectedProperty) return null;

  const prop = selectedProperty;
  const favorited = isFavorite(prop.id);
  const inComparison = isInComparison(prop.id);

  const formattedPrice = prop.listingType === 'rent'
    ? `$${prop.price.toLocaleString()}/month`
    : `$${prop.price.toLocaleString()}`;

  const pricePerSqFt = prop.area > 0 ? Math.round(prop.price / prop.area) : 0;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const getNearbyIcon = (type: string) => {
    switch (type) {
      case 'school': return <School className="w-4 h-4 text-blue-500" />;
      case 'hospital': return <Activity className="w-4 h-4 text-red-500" />;
      case 'metro': return <Train className="w-4 h-4 text-emerald-500" />;
      case 'shopping': return <ShoppingBag className="w-4 h-4 text-purple-500" />;
      case 'park': return <Trees className="w-4 h-4 text-green-500" />;
      case 'airport': return <Plane className="w-4 h-4 text-sky-500" />;
      default: return <MapPin className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      {/* Modal Card Container */}
      <div 
        id="property-details-container"
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full my-auto overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh]"
      >
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
                {prop.propertyType}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {prop.constructionStatus}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white font-heading truncate mt-0.5">
              {prop.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Share */}
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
              title="Share listing"
            >
              <Share2 className="w-4 h-4" />
              {copiedLink && (
                <span className="absolute -bottom-8 right-0 bg-black text-white text-[10px] px-2 py-1 rounded shadow whitespace-nowrap">
                  Link copied!
                </span>
              )}
            </button>

            {/* Compare */}
            <button
              onClick={() => inComparison ? removeFromComparison(prop.id) : addToComparison(prop)}
              className={`p-2.5 rounded-xl border transition-colors ${
                inComparison
                  ? 'bg-indigo-600 border-indigo-600 text-white font-bold'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={inComparison ? 'In Comparison' : 'Add to Compare'}
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* Favorite */}
            <button
              onClick={() => toggleFavorite(prop.id)}
              className={`p-2.5 rounded-xl border transition-colors ${
                favorited
                  ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/40 dark:border-rose-900'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
            </button>

            {/* Close */}
            <button
              id="close-details-modal-btn"
              onClick={() => setSelectedProperty(null)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-8 flex-1">
          
          {/* Media View (Gallery / 360 / Video / Map) */}
          <div className="space-y-3">
            
            {/* Tab switchers for Media */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveMediaTab('photos')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeMediaTab === 'photos'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <span>Photos ({prop.images.length})</span>
              </button>

              <button
                onClick={() => setActiveMediaTab('virtual360')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeMediaTab === 'virtual360'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-300'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>360° Virtual Tour</span>
              </button>

              <button
                onClick={() => setActiveMediaTab('video')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeMediaTab === 'video'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>Video Walkthrough</span>
              </button>

              <button
                onClick={() => setActiveMediaTab('map')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeMediaTab === 'map'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Interactive Map</span>
              </button>
            </div>

            {/* Media Content Display */}
            {activeMediaTab === 'photos' && (
              <div className="space-y-2">
                <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900 group">
                  <img
                    src={prop.images[activeImageIndex] || prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Previous / Next */}
                  {prop.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImageIndex((prev) => (prev - 1 + prop.images.length) % prop.images.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setActiveImageIndex((prev) => (prev + 1) % prop.images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {activeImageIndex + 1} / {prop.images.length}
                  </div>
                </div>

                {/* Thumbnails strip */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {prop.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeImageIndex === idx ? 'border-blue-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeMediaTab === 'virtual360' && (
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center p-6 text-white group">
                <img
                  src={prop.virtualTour360Url || prop.images[0]}
                  alt="360 Tour"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
                <div className="relative z-10 max-w-md space-y-3 bg-slate-900/85 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
                  <div className="w-12 h-12 rounded-full bg-purple-600/30 border border-purple-400 flex items-center justify-center mx-auto text-purple-300 animate-spin-slow">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">360° Interactive Virtual Walkthrough</h3>
                  <p className="text-xs text-slate-300">
                    Step inside {prop.title}. Drag and rotate to explore room-by-room with spatial audio & 4K photorealistic fidelity.
                  </p>
                  <button
                    onClick={() => {
                      confetti({ particleCount: 50, spread: 60 });
                      alert('Entering high-definition 360° virtual tour mode...');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/30 transition-all"
                  >
                    Launch Fullscreen 360° Tour
                  </button>
                </div>
              </div>
            )}

            {activeMediaTab === 'video' && (
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=0"
                  title="Real Estate Property Walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {activeMediaTab === 'map' && (
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <InteractiveMap properties={[prop]} singleProperty={prop} height="360px" />
              </div>
            )}

          </div>

          {/* Pricing & Key Stats Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="col-span-2 sm:col-span-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Listing Price</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-heading">
                {formattedPrice}
              </p>
              {pricePerSqFt > 0 && prop.listingType === 'buy' && (
                <p className="text-xs text-slate-500 dark:text-slate-400">${pricePerSqFt.toLocaleString()} / sq ft</p>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bedrooms</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                <Bed className="w-4 h-4 text-blue-500" />
                <span>{prop.bedrooms > 0 ? prop.bedrooms : 'Studio'}</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bathrooms</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                <Bath className="w-4 h-4 text-blue-500" />
                <span>{prop.bathrooms}</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Living Area</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                <Maximize2 className="w-4 h-4 text-blue-500" />
                <span>{prop.area.toLocaleString()} sqft</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Year Built</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span>{prop.yearBuilt}</span>
              </p>
            </div>
          </div>

          {/* Main Details Grid (Description & Agent Sidebar) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* About Property */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
                  Property Overview
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                  {prop.description}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{prop.location.address}, {prop.location.city}, {prop.location.state} {prop.location.zipCode}</span>
                </div>
              </div>

              {/* Amenities Grid */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
                  Features & Amenities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {prop.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Places */}
              {prop.nearbyPlaces && prop.nearbyPlaces.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
                    Nearby Schools, Hospitals & Transit
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prop.nearbyPlaces.map((place) => (
                      <div
                        key={place.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-lg bg-white dark:bg-slate-700 shadow-sm">
                            {getNearbyIcon(place.type)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{place.name}</p>
                            <p className="text-slate-400 capitalize">{place.type}</p>
                          </div>
                        </div>
                        <div className="text-right font-semibold text-blue-600 dark:text-blue-400">
                          {place.distance}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Price History & Trends */}
              {prop.priceHistory && prop.priceHistory.length > 0 && (
                <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white font-heading">
                        Historical Value Appreciation
                      </h4>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      +11.2% Overall Growth
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-2">
                    {prop.priceHistory.map((ph, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                        <p className="text-[10px] font-semibold text-slate-400">{ph.date}</p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">${(ph.price / 1000).toLocaleString()}k</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sidebar: Agent Contact & Action Box (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Agent Card */}
              <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={prop.agent.avatar}
                    alt={prop.agent.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-white dark:border-slate-700 shadow-md"
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <h4 className="font-bold text-slate-900 dark:text-white text-base font-heading">
                        {prop.agent.name}
                      </h4>
                      {prop.agent.verified && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{prop.agent.agency}</p>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5">
                      <span>★ {prop.agent.rating}</span>
                      <span className="text-slate-400 font-normal">({prop.agent.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                  {prop.agent.bio}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <button
                    id="schedule-tour-btn"
                    onClick={() => openInquiryModal(prop)}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Private Walkthrough</span>
                  </button>

                  <button
                    id="contact-agent-btn"
                    onClick={() => openInquiryModal(prop)}
                    className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold text-xs border border-slate-200 dark:border-slate-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-blue-500" />
                    <span>Send Message / Inquire</span>
                  </button>

                  <a
                    href={`tel:${prop.agent.phone}`}
                    className="w-full py-2 rounded-xl text-center text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{prop.agent.phone}</span>
                  </a>
                </div>
              </div>

              {/* Instant Loan Estimator Widget */}
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    <Calculator className="w-4 h-4 text-emerald-600" />
                    <span>Mortgage Estimator</span>
                  </div>
                  <span className="text-[10px] bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded-full font-bold">
                    6.5% APR
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Est. monthly payment with 20% down on this property is approx. <span className="font-bold text-emerald-700 dark:text-emerald-300">${Math.round(prop.price * 0.0055).toLocaleString()}/mo</span>.
                </p>
                <button
                  onClick={() => openLoanCalc(prop.price)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
                >
                  Customize Loan Breakdown →
                </button>
              </div>

              {/* AI Second Opinion */}
              <div className="bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-purple-800 dark:text-purple-300">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>AI Valuation & Advice</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Ask our Gemini-powered advisor to evaluate this property's neighborhood appreciation and rental yields.
                </p>
                <button
                  onClick={() => openAiModal('chat')}
                  className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl transition-colors shadow-sm"
                >
                  Ask AI About This Property
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
