import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  DollarSign, 
  TrendingUp, 
  Home, 
  MessageSquare, 
  CheckCircle2, 
  Compass, 
  Building, 
  Bot, 
  User as UserIcon,
  Loader2
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';
import { api } from '../services/api';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AiAssistantModal: React.FC = () => {
  const { isAiModalOpen, closeAiModal, aiModalTab, properties, setSelectedProperty } = useProperty();

  const [activeTab, setActiveTab] = useState<'recommendations' | 'valuation' | 'chat'>(aiModalTab || 'recommendations');

  // Matchmaker form state
  const [matchBudget, setMatchBudget] = useState(2000000);
  const [matchCity, setMatchCity] = useState('Los Angeles');
  const [matchBeds, setMatchBeds] = useState('3+');
  const [matchLifestyle, setMatchLifestyle] = useState('Luxury modern villa with swimming pool and panoramic skyline or ocean views');
  const [matchingLoading, setMatchingLoading] = useState(false);
  const [matchingResult, setMatchingResult] = useState<any | null>(null);

  // Valuation form state
  const [valCity, setValCity] = useState('Miami');
  const [valType, setValType] = useState('Villa');
  const [valArea, setValArea] = useState(3800);
  const [valBeds, setValBeds] = useState(4);
  const [valBaths, setValBaths] = useState(4);
  const [valYear, setValYear] = useState(2024);
  const [valCondition, setValCondition] = useState('Brand New Construction');
  const [valLoading, setValLoading] = useState(false);
  const [valResult, setValResult] = useState<any | null>(null);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I'm your Gemini AI Real Estate Consultant. I can help you analyze property investments, estimate rental yields, evaluate mortgage strategies, or find the ideal neighborhood for your lifestyle. How can I assist you today?",
      timestamp: 'Just now'
    }
  ]);
  const [inputChat, setInputChat] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  if (!isAiModalOpen) return null;

  const handleMatchmakerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMatchingLoading(true);
    setMatchingResult(null);

    try {
      const res = await api.getAiRecommendations({
        budget: matchBudget,
        city: matchCity,
        bedrooms: matchBeds,
        lifestyle: matchLifestyle
      });
      setMatchingResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setMatchingLoading(false);
    }
  };

  const handleValuationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValLoading(true);
    setValResult(null);

    try {
      const res = await api.getAiValuation({
        city: valCity,
        propertyType: valType,
        area: valArea,
        bedrooms: valBeds,
        bathrooms: valBaths,
        yearBuilt: valYear,
        condition: valCondition
      });
      setValResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setValLoading(false);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputChat;
    if (!text.trim() || chatLoading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputChat('');
    setChatLoading(true);

    try {
      const reply = await api.askAiAdvisor(text);
      const aiMsg: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setChatLoading(false);
    }
  };

  const quickChatPrompts = [
    'How do I calculate cap rate and cash-on-cash return?',
    'What should I look for in a condo HOA agreement?',
    'What are the closing costs when buying a luxury home?',
    'Is 20% down payment required in 2025?'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      <div 
        id="ai-assistant-container"
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full my-auto overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-purple-50/50 dark:bg-purple-950/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
                  Gemini AI Real Estate Advisor
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 text-[10px] font-extrabold uppercase">
                  Powered by Gemini 2.5
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Property matching, automated valuations, and market intelligence.
              </p>
            </div>
          </div>

          <button
            onClick={closeAiModal}
            className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'recommendations'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>AI Property Matchmaker</span>
          </button>

          <button
            onClick={() => setActiveTab('valuation')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'valuation'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Market Valuation Estimator</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'chat'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Advisor Chat</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 flex-1">
          
          {/* TAB 1: MATCHMAKER */}
          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <form onSubmit={handleMatchmakerSubmit} className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Max Budget ($)
                    </label>
                    <input
                      type="number"
                      step={50000}
                      value={matchBudget}
                      onChange={e => setMatchBudget(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Target City
                    </label>
                    <select
                      value={matchCity}
                      onChange={e => setMatchCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                    >
                      <option value="Los Angeles">Los Angeles, CA</option>
                      <option value="New York">New York, NY</option>
                      <option value="Miami">Miami, FL</option>
                      <option value="San Francisco">San Francisco, CA</option>
                      <option value="Austin">Austin, TX</option>
                      <option value="Seattle">Seattle, WA</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Bedrooms
                    </label>
                    <select
                      value={matchBeds}
                      onChange={e => setMatchBeds(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                    >
                      <option value="1">1 Bedroom</option>
                      <option value="2">2 Bedrooms</option>
                      <option value="3+">3+ Bedrooms</option>
                      <option value="4+">4+ Luxury Bedrooms</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Lifestyle & Priorities
                  </label>
                  <input
                    type="text"
                    value={matchLifestyle}
                    onChange={e => setMatchLifestyle(e.target.value)}
                    placeholder="e.g. Near top schools, gated security, private pool, walkability..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={matchingLoading}
                  className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-500/30 flex items-center justify-center gap-2"
                >
                  {matchingLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analyzing Current Market Data with Gemini...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Find AI Recommended Properties</span>
                    </>
                  )}
                </button>
              </form>

              {/* Matchmaker Results */}
              {matchingResult && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/60">
                    <h3 className="text-sm font-bold text-purple-900 dark:text-purple-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span>AI Advisory Insight</span>
                    </h3>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                      {matchingResult.advisoryNotes || 'Based on current inventory, here are high-potential listings that match your lifestyle criteria.'}
                    </p>
                  </div>

                  {matchingResult.recommendedProperties && matchingResult.recommendedProperties.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Top Matched Properties ({matchingResult.recommendedProperties.length})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {matchingResult.recommendedProperties.map((p: any) => (
                          <div
                            key={p.id}
                            onClick={() => {
                              const found = properties.find(item => item.id === p.id);
                              if (found) {
                                closeAiModal();
                                setSelectedProperty(found);
                              }
                            }}
                            className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-purple-500 cursor-pointer transition-all flex items-center gap-3 shadow-sm hover:shadow-md"
                          >
                            <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80'} alt={p.title} className="w-20 h-16 rounded-xl object-cover" />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{p.title}</p>
                              <p className="text-xs font-extrabold text-blue-600 dark:text-blue-400">${p.price?.toLocaleString()}</p>
                              <p className="text-[11px] text-slate-400 truncate">📍 {p.location?.city} • {p.bedrooms} Beds • {p.area} sqft</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VALUATION */}
          {activeTab === 'valuation' && (
            <div className="space-y-6">
              <form onSubmit={handleValuationSubmit} className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      City Location
                    </label>
                    <input
                      type="text"
                      value={valCity}
                      onChange={e => setValCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Property Category
                    </label>
                    <select
                      value={valType}
                      onChange={e => setValType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    >
                      <option value="Villa">Villa</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Single Family">Single Family</option>
                      <option value="Townhouse">Townhouse</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Area (Sq. Ft)
                    </label>
                    <input
                      type="number"
                      value={valArea}
                      onChange={e => setValArea(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Bedrooms
                    </label>
                    <input
                      type="number"
                      value={valBeds}
                      onChange={e => setValBeds(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Bathrooms
                    </label>
                    <input
                      type="number"
                      step={0.5}
                      value={valBaths}
                      onChange={e => setValBaths(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Year Built
                    </label>
                    <input
                      type="number"
                      value={valYear}
                      onChange={e => setValYear(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={valLoading}
                  className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-500/30 flex items-center justify-center gap-2"
                >
                  {valLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Calculating Fair Market Valuation...</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4" />
                      <span>Estimate Valuation & Rental Yield</span>
                    </>
                  )}
                </button>
              </form>

              {/* Valuation Result Display */}
              {valResult && (
                <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-semibold text-slate-400 uppercase">Estimated Market Value</p>
                      <p className="text-xl sm:text-2xl font-extrabold text-purple-600 dark:text-purple-400 font-heading mt-1">
                        ${valResult.estimatedValue?.toLocaleString()}
                      </p>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-semibold text-slate-400 uppercase">Price Range</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                        ${valResult.priceRangeLow?.toLocaleString()} - ${valResult.priceRangeHigh?.toLocaleString()}
                      </p>
                    </div>

                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-semibold text-slate-400 uppercase">Est. Rental Yield</p>
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                        {valResult.rentalYieldEstimate || '6.8%'}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Appreciation Drivers & Market Factors
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {valResult.rationale}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: LIVE ADVISOR CHAT */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[460px]">
              
              {/* Message history */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed max-w-[80%] ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      <span className={`block text-[10px] mt-1 ${msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-400'}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex items-center gap-2 text-xs text-purple-600 dark:text-purple-400 font-semibold p-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Gemini is thinking...</span>
                  </div>
                )}
              </div>

              {/* Quick suggestion prompt chips */}
              <div className="py-2 flex items-center gap-1.5 overflow-x-auto text-[11px] scrollbar-none">
                {quickChatPrompts.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-950/60 text-slate-600 dark:text-slate-300 hover:text-purple-600 whitespace-nowrap border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Chat Input Bar */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <input
                  type="text"
                  value={inputChat}
                  onChange={e => setInputChat(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask any real estate, valuation, or investment question..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputChat.trim() || chatLoading}
                  className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-95 text-white disabled:opacity-50 transition-all shadow-md shadow-purple-500/20"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
