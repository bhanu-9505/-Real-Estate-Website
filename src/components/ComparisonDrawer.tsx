import React from 'react';
import { 
  Scale, 
  X, 
  Check, 
  Minus, 
  Bed, 
  Bath, 
  Maximize2, 
  DollarSign, 
  Building, 
  MapPin, 
  Trash2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';

export const ComparisonDrawer: React.FC = () => {
  const { 
    comparisonList, 
    removeFromComparison, 
    clearComparison, 
    isComparisonModalOpen, 
    setIsComparisonModalOpen,
    setSelectedProperty,
    openInquiryModal
  } = useProperty();

  if (comparisonList.length === 0) return null;

  const allAmenities = Array.from(
    new Set(comparisonList.flatMap((p) => p.amenities))
  );

  return (
    <>
      {/* Floating Bottom Drawer Bar */}
      {!isComparisonModalOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 dark:bg-slate-800/95 text-white backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/80 px-4 py-3 flex items-center gap-3 sm:gap-6 animate-in slide-in-from-bottom duration-300 max-w-[95vw]">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold font-heading">Property Comparison</p>
              <p className="text-[11px] text-slate-300">{comparisonList.length} of 4 selected</p>
            </div>
          </div>

          {/* Thumbnails preview */}
          <div className="hidden sm:flex items-center gap-2">
            {comparisonList.map((p) => (
              <div key={p.id} className="relative group">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-12 h-10 rounded-lg object-cover border border-slate-600 group-hover:opacity-80"
                />
                <button
                  onClick={() => removeFromComparison(p.id)}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              id="open-comparison-matrix-btn"
              onClick={() => setIsComparisonModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-1.5"
            >
              <span>Compare Side-by-Side</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={clearComparison}
              className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
              title="Clear all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

      {/* Full Screen Comparison Modal */}
      {isComparisonModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-6xl w-full my-auto overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh]">
            
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
                    Property Comparison Matrix
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Comparing specifications, price efficiency, and amenities for {comparisonList.length} properties
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearComparison}
                  className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsComparisonModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Matrix Table */}
            <div className="overflow-x-auto p-6 flex-1">
              <table className="w-full text-left border-collapse min-w-[650px]">
                
                {/* Header with image and title */}
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="p-3 w-48 text-xs font-bold uppercase text-slate-400">Property</th>
                    {comparisonList.map((p) => (
                      <th key={p.id} className="p-3 min-w-[200px] align-top">
                        <div className="relative rounded-2xl overflow-hidden mb-2 aspect-[16/10] bg-slate-100 dark:bg-slate-800">
                          <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                          <button
                            onClick={() => removeFromComparison(p.id)}
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center text-xs hover:bg-red-600"
                            title="Remove"
                          >
                            ×
                          </button>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">{p.title}</h4>
                        <p className="text-base font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
                          ${p.price.toLocaleString()} {p.listingType === 'rent' ? '/mo' : ''}
                        </p>
                        <div className="flex gap-1.5 mt-2">
                          <button
                            onClick={() => {
                              setIsComparisonModalOpen(false);
                              setSelectedProperty(p);
                            }}
                            className="flex-1 py-1.5 bg-slate-900 dark:bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-600 text-center"
                          >
                            View
                          </button>
                          <button
                            onClick={() => openInquiryModal(p)}
                            className="flex-1 py-1.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 font-bold text-xs rounded-lg hover:bg-blue-100 text-center"
                          >
                            Tour
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                  
                  {/* Price per sqft */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Price / Sq. Ft</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                        {p.area > 0 ? `$${Math.round(p.price / p.area).toLocaleString()}/sqft` : 'N/A'}
                      </td>
                    ))}
                  </tr>

                  {/* Location */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Location</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200">
                        {p.location.city}, {p.location.state}
                      </td>
                    ))}
                  </tr>

                  {/* Type */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Property Type</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200 font-medium">
                        {p.propertyType} ({p.listingType.toUpperCase()})
                      </td>
                    ))}
                  </tr>

                  {/* Bedrooms */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Bedrooms</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                        {p.bedrooms > 0 ? `${p.bedrooms} Beds` : 'Studio'}
                      </td>
                    ))}
                  </tr>

                  {/* Bathrooms */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Bathrooms</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                        {p.bathrooms} Baths
                      </td>
                    ))}
                  </tr>

                  {/* Area */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Living Area</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 font-semibold text-slate-800 dark:text-slate-200">
                        {p.area.toLocaleString()} sq ft
                      </td>
                    ))}
                  </tr>

                  {/* Furnishing */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Furnishing</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200">
                        {p.furnishing}
                      </td>
                    ))}
                  </tr>

                  {/* Status */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Possession Status</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200">
                        {p.constructionStatus}
                      </td>
                    ))}
                  </tr>

                  {/* Year Built */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Year Built</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200">
                        {p.yearBuilt}
                      </td>
                    ))}
                  </tr>

                  {/* Agent */}
                  <tr>
                    <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Listing Agent</td>
                    {comparisonList.map((p) => (
                      <td key={p.id} className="p-3 text-slate-800 dark:text-slate-200">
                        <span className="font-bold">{p.agent.name}</span> ({p.agent.agency})
                      </td>
                    ))}
                  </tr>

                  {/* Amenities section header */}
                  <tr className="bg-slate-50 dark:bg-slate-800/50">
                    <td colSpan={comparisonList.length + 1} className="p-3 font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                      Amenities & Features Breakdown
                    </td>
                  </tr>

                  {/* Amenities matrix */}
                  {allAmenities.slice(0, 10).map((amenity) => (
                    <tr key={amenity}>
                      <td className="p-3 text-slate-600 dark:text-slate-400 font-medium">{amenity}</td>
                      {comparisonList.map((p) => {
                        const hasIt = p.amenities.includes(amenity);
                        return (
                          <td key={p.id} className="p-3">
                            {hasIt ? (
                              <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                                <Check className="w-4 h-4" />
                                <span>Included</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-slate-300 dark:text-slate-600">
                                <Minus className="w-4 h-4" />
                                <span>—</span>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
