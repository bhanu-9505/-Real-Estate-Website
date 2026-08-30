import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Calculator, 
  Heart,
  CheckCircle2
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';

export const Footer: React.FC = () => {
  const { updateFilter, setActiveTab, openLoanCalc, openAiModal } = useProperty();
  const [emailSub, setEmailSub] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub) return;
    setSubSuccess(true);
    setTimeout(() => {
      setSubSuccess(false);
      setEmailSub('');
    }, 3000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight font-heading text-white">
                Estate<span className="text-blue-500">Hub</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              EstateHub is the premier digital marketplace for luxury residential properties, modern penthouses, and prime commercial investments with verified realtor credentials.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Certified Property Escrow & Verified Agents</span>
            </div>
          </div>

          {/* Quick Metro Markets */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Top Metro Markets
            </h4>
            <ul className="space-y-2 text-xs">
              {['Los Angeles', 'New York', 'Miami', 'San Francisco', 'Austin', 'Seattle'].map(city => (
                <li key={city}>
                  <button
                    onClick={() => {
                      updateFilter('city', city);
                      setActiveTab('explore');
                      window.scrollTo({ top: 400, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {city} Properties
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Collections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Luxury Collections
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    updateFilter('propertyType', 'Villa');
                    setActiveTab('explore');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Architectural Villas
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    updateFilter('propertyType', 'Penthouse');
                    setActiveTab('explore');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Skyline Penthouses
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    updateFilter('constructionStatus', 'Ready to Move');
                    setActiveTab('explore');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Ready to Move Estates
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    updateFilter('listingType', 'rent');
                    setActiveTab('explore');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Luxury Rentals
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    updateFilter('listingType', 'commercial');
                    setActiveTab('explore');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Commercial Spaces
                </button>
              </li>
            </ul>
          </div>

          {/* Tools & Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Buyer Resources
            </h4>
            <ul className="space-y-2 text-xs mb-6">
              <li>
                <button
                  onClick={() => openLoanCalc()}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Mortgage EMI Calculator</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => openAiModal('recommendations')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Gemini AI Matchmaker</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => openAiModal('valuation')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Property Valuation Tool</span>
                </button>
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-xs text-white font-bold mb-2">Market Insights Newsletter</p>
              {subSuccess ? (
                <div className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed successfully!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-1.5">
                  <input
                    type="email"
                    required
                    value={emailSub}
                    onChange={e => setEmailSub(e.target.value)}
                    placeholder="Enter email..."
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} EstateHub Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Equal Housing Opportunity</span>
            <span>MLS Listing Standards</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
