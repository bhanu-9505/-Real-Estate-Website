import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PropertyProvider, useProperty } from './context/PropertyContext';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { FilterSidebar } from './components/FilterSidebar';
import { PropertyCard } from './components/PropertyCard';
import { InteractiveMap } from './components/InteractiveMap';
import { PropertyDetailsModal } from './components/PropertyDetailsModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { AgentDashboard } from './components/AgentDashboard';
import { LoanCalculatorModal } from './components/LoanCalculatorModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { InquiryModal } from './components/InquiryModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { 
  LayoutGrid, 
  Columns, 
  MapPin, 
  SlidersHorizontal, 
  Heart, 
  Building2, 
  Search, 
  RotateCcw,
  Sparkles,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

const MainContent: React.FC = () => {
  const { 
    properties, 
    filteredProperties, 
    loading, 
    activeTab, 
    setActiveTab, 
    viewMode, 
    setViewMode, 
    favorites, 
    resetFilters,
    filters,
    updateFilter,
    openAiModal
  } = useProperty();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors flex flex-col justify-between">
      
      {/* Top Navigation */}
      <div>
        <Navbar />

        {/* TAB 1: EXPLORE / MAIN LISTINGS */}
        {activeTab === 'explore' && (
          <main>
            {/* Hero Search Section */}
            <HeroSearch onOpenFilterDrawer={() => setIsMobileFilterOpen(true)} />

            {/* Properties Catalog Container */}
            <div id="properties-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              
              {/* Header Bar: Results Counter, View Mode Switcher, Sort */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
                      {filters.city !== 'All Cities' ? `${filters.city} Real Estate` : 'Featured Luxury Listings'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
                      {filteredProperties.length} Properties
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Verified properties for sale and rent with 360° virtual tours
                  </p>
                </div>

                {/* Controls: Mobile Filters Button, Layout Switchers */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  
                  {/* Mobile Filters Trigger */}
                  <button
                    id="mobile-filter-drawer-btn"
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-sm"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                    <span>Filter ({filteredProperties.length})</span>
                  </button>

                  {/* View Mode Buttons (Grid vs Split vs Map) */}
                  <div className="flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
                    <button
                      id="view-mode-grid-btn"
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                        viewMode === 'grid'
                          ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                      title="Grid View"
                    >
                      <LayoutGrid className="w-4 h-4" />
                      <span className="hidden md:inline">Grid</span>
                    </button>

                    <button
                      id="view-mode-split-btn"
                      onClick={() => setViewMode('split')}
                      className={`p-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                        viewMode === 'split'
                          ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                      title="Split View with Live Map"
                    >
                      <Columns className="w-4 h-4" />
                      <span className="hidden md:inline">Split</span>
                    </button>

                    <button
                      id="view-mode-map-btn"
                      onClick={() => setViewMode('map')}
                      className={`p-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                        viewMode === 'map'
                          ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                      title="Map View"
                    >
                      <MapPin className="w-4 h-4" />
                      <span className="hidden md:inline">Map</span>
                    </button>
                  </div>

                </div>
              </div>

              {/* Main Content Layout: Sidebar + Properties */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Desktop Filter Sidebar (3 cols) */}
                <div className="hidden lg:block lg:col-span-3">
                  <FilterSidebar />
                </div>

                {/* Properties Output (9 cols) */}
                <div className="lg:col-span-9">
                  
                  {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="animate-pulse bg-white dark:bg-slate-900 rounded-2xl h-80 border border-slate-200 dark:border-slate-800" />
                      ))}
                    </div>
                  ) : filteredProperties.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                        <Search className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
                        No properties found matching your criteria
                      </h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Try expanding your price range, choosing "All Cities", or clearing amenity filters to see more results.
                      </p>
                      <div className="flex justify-center gap-3 pt-2">
                        <button
                          onClick={resetFilters}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md"
                        >
                          Reset All Filters
                        </button>
                        <button
                          onClick={() => openAiModal('recommendations')}
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Ask AI Matchmaker</span>
                        </button>
                      </div>
                    </div>
                  ) : viewMode === 'grid' ? (
                    /* Grid Mode */
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredProperties.map(prop => (
                        <PropertyCard key={prop.id} property={prop} />
                      ))}
                    </div>
                  ) : viewMode === 'split' ? (
                    /* Split Mode (Side by Side Map + List) */
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                      <div className="xl:col-span-6 space-y-4 max-h-[85vh] overflow-y-auto pr-2 scrollbar-thin">
                        {filteredProperties.map(prop => (
                          <PropertyCard key={prop.id} property={prop} />
                        ))}
                      </div>
                      <div className="xl:col-span-6 sticky top-24">
                        <InteractiveMap properties={filteredProperties} height="700px" />
                      </div>
                    </div>
                  ) : (
                    /* Map Only Mode */
                    <div className="space-y-4">
                      <InteractiveMap properties={filteredProperties} height="650px" />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        {filteredProperties.slice(0, 3).map(prop => (
                          <PropertyCard key={prop.id} property={prop} />
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>
          </main>
        )}

        {/* TAB 2: FULL INTERACTIVE MAP VIEW */}
        {activeTab === 'map' && (
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
                  Interactive Metro Map Explorer
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pan, zoom, and select custom price pins to preview luxury listings with precise GPS locations.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('explore')}
                className="px-4 py-2 bg-slate-900 dark:bg-blue-600 text-white font-bold text-xs rounded-xl"
              >
                Back to Catalog View
              </button>
            </div>

            <InteractiveMap properties={filteredProperties} height="720px" />
          </main>
        )}

        {/* TAB 3: SAVED FAVORITES */}
        {activeTab === 'favorites' && (
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-rose-500 fill-current" />
                  <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
                    Saved Favorite Properties
                  </h1>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Properties you have bookmarked for quick comparison and tour scheduling.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold">
                {favoriteProperties.length} Saved
              </span>
            </div>

            {favoriteProperties.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
                <Heart className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">
                  You haven't saved any properties yet
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Click the heart icon on any listing card or detail view to save your top favorite homes here.
                </p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
                >
                  Explore Properties Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteProperties.map(prop => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </main>
        )}

        {/* TAB 4: AGENT PORTAL */}
        {activeTab === 'agent-dashboard' && (
          <main>
            <AgentDashboard />
          </main>
        )}

      </div>

      {/* Global Modals & Drawers */}
      <PropertyDetailsModal />
      <ComparisonDrawer />
      <LoanCalculatorModal />
      <AiAssistantModal />
      <InquiryModal />
      <AuthModal />

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-end animate-in fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full p-5 overflow-y-auto">
            <FilterSidebar isMobile onCloseMobile={() => setIsMobileFilterOpen(false)} />
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <PropertyProvider>
        <MainContent />
      </PropertyProvider>
    </AuthProvider>
  );
}

export default App;
