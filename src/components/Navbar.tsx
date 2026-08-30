import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  Heart, 
  Scale, 
  Calculator, 
  Sparkles, 
  Moon, 
  Sun, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown, 
  CheckCircle2, 
  Briefcase,
  Layers,
  Inbox
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { 
    filters, 
    updateFilter, 
    favorites, 
    comparisonList, 
    activeTab, 
    setActiveTab, 
    openLoanCalc, 
    openAiModal, 
    isDarkMode, 
    toggleDarkMode,
    setIsComparisonModalOpen,
    userInquiries
  } = useProperty();

  const { user, logout, openAuthModal, switchDemoUser } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const pendingInquiriesCount = userInquiries.filter(i => i.status === 'pending').length;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            id="brand-logo"
            onClick={() => { setActiveTab('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight font-heading text-slate-900 dark:text-white">
                Estate<span className="text-blue-600 dark:text-blue-400">Hub</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest font-semibold text-slate-400 dark:text-slate-500">
                Luxury & Modern Real Estate
              </span>
            </div>
          </div>

          {/* Center Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              id="nav-explore"
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'explore'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Explore</span>
            </button>

            <button
              id="nav-map"
              onClick={() => setActiveTab('map')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'map'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Map View</span>
            </button>

            <button
              id="nav-favorites"
              onClick={() => setActiveTab('favorites')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 relative ${
                activeTab === 'favorites'
                  ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center ml-0.5">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              id="nav-compare"
              onClick={() => setIsComparisonModalOpen(true)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 relative"
            >
              <Scale className="w-4 h-4" />
              <span>Compare</span>
              {comparisonList.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center ml-0.5 animate-pulse">
                  {comparisonList.length}
                </span>
              )}
            </button>

            <button
              id="nav-loan-calc"
              onClick={() => openLoanCalc()}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>EMI Calc</span>
            </button>

            <button
              id="nav-ai-advisor"
              onClick={() => openAiModal('recommendations')}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>AI Advisor</span>
            </button>

            <button
              id="nav-agent-dashboard"
              onClick={() => setActiveTab('agent-dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 relative ${
                activeTab === 'agent-dashboard'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Agent Portal</span>
              {pendingInquiriesCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[11px] font-bold flex items-center justify-center ml-0.5">
                  {pendingInquiriesCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Icons & Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* User Profile / Auth Button */}
            {user ? (
              <div className="relative">
                <button
                  id="user-profile-btn"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-white dark:border-slate-900"
                  />
                  <div className="text-left hidden sm:block">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight flex items-center gap-1">
                      {user.name.split(' ')[0]}
                      {user.role === 'agent' && (
                        <span className="text-[10px] bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-semibold px-1.5 py-0.2 rounded">
                          Agent
                        </span>
                      )}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsUserDropdownOpen(false)} 
                    />
                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-700/60 mb-1">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Signed In As</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verified {user.role === 'agent' ? 'Licensed Agent' : 'Buyer'} Account</span>
                        </div>
                      </div>

                      {/* Demo Quick Switcher */}
                      <div className="p-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl mb-2 text-xs">
                        <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Switch Demo Role:</p>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            onClick={() => { switchDemoUser('buyer'); setIsUserDropdownOpen(false); }}
                            className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              user.role === 'buyer'
                                ? 'bg-blue-600 text-white border-blue-600 font-bold'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            Buyer (Alex)
                          </button>
                          <button
                            onClick={() => { switchDemoUser('agent'); setIsUserDropdownOpen(false); }}
                            className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              user.role === 'agent'
                                ? 'bg-blue-600 text-white border-blue-600 font-bold'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            Agent (Sarah)
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => { setActiveTab('favorites'); setIsUserDropdownOpen(false); }}
                        className="w-full px-3 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg flex items-center gap-2"
                      >
                        <Heart className="w-4 h-4 text-rose-500" />
                        <span>Saved Properties ({favorites.length})</span>
                      </button>

                      <button
                        onClick={() => { setActiveTab('agent-dashboard'); setIsUserDropdownOpen(false); }}
                        className="w-full px-3 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg flex items-center gap-2"
                      >
                        <Briefcase className="w-4 h-4 text-blue-500" />
                        <span>Agent Dashboard & Inquiries</span>
                      </button>

                      <div className="border-t border-slate-100 dark:border-slate-700/60 my-1 pt-1">
                        <button
                          onClick={() => { logout(); setIsUserDropdownOpen(false); }}
                          className="w-full px-3 py-2 text-left text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                id="sign-in-btn"
                onClick={() => openAuthModal('login')}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Hamburger Menu */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2">
          <button
            onClick={() => { setActiveTab('explore'); setIsMobileMenuOpen(false); }}
            className={`w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm flex items-center gap-3 ${
              activeTab === 'explore' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span>Explore Properties</span>
          </button>

          <button
            onClick={() => { setActiveTab('map'); setIsMobileMenuOpen(false); }}
            className={`w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm flex items-center gap-3 ${
              activeTab === 'map' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <MapPin className="w-5 h-5" />
            <span>Interactive Map</span>
          </button>

          <button
            onClick={() => { setActiveTab('favorites'); setIsMobileMenuOpen(false); }}
            className={`w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm flex items-center justify-between ${
              activeTab === 'favorites' ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5" />
              <span>Saved Favorites</span>
            </div>
            {favorites.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-xs font-bold">
                {favorites.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setIsComparisonModalOpen(true); setIsMobileMenuOpen(false); }}
            className="w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm text-slate-700 dark:text-slate-300 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Scale className="w-5 h-5" />
              <span>Compare Properties</span>
            </div>
            {comparisonList.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                {comparisonList.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { openLoanCalc(); setIsMobileMenuOpen(false); }}
            className="w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm text-slate-700 dark:text-slate-300 flex items-center gap-3"
          >
            <Calculator className="w-5 h-5 text-emerald-500" />
            <span>Home Loan EMI Calculator</span>
          </button>

          <button
            onClick={() => { openAiModal('recommendations'); setIsMobileMenuOpen(false); }}
            className="w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 flex items-center gap-3"
          >
            <Sparkles className="w-5 h-5" />
            <span>AI Property Advisor & Valuation</span>
          </button>

          <button
            onClick={() => { setActiveTab('agent-dashboard'); setIsMobileMenuOpen(false); }}
            className={`w-full px-3 py-2.5 rounded-xl text-left font-semibold text-sm flex items-center justify-between ${
              activeTab === 'agent-dashboard' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5" />
              <span>Agent Management Portal</span>
            </div>
            {pendingInquiriesCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-xs font-bold">
                {pendingInquiriesCount}
              </span>
            )}
          </button>
        </div>
      )}
    </header>
  );
};
