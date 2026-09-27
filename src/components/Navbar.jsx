import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LanguageSelector } from './LanguageSelector';
import { 
  Sprout, 
  Menu, 
  X, 
  LogOut, 
  ChevronDown, 
  ShieldCheck, 
  Zap,
  Building2,
  Users,
  Truck,
  Layers,
  ArrowRight
} from 'lucide-react';

export const Navbar = () => {
  const { 
    t, 
    language,
    isAuthenticated, 
    role, 
    loginAs, 
    logout, 
    currentView, 
    setCurrentView,
    profile,
    fullMode,
    toggleFullMode
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false);

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;

  const navLinks = [
    { 
      label: txt('Home', 'मुख्यपृष्ठ', 'होम'), 
      view: 'landing' 
    },
    { 
      label: txt('How It Works', 'प्रक्रिया कशी चालते', 'प्रक्रिया कैसे चलती है'), 
      view: 'landing', 
      anchor: '#how-it-works' 
    },
    { 
      label: txt('Features', 'वैशिष्ट्ये', 'विशेषताएँ'), 
      view: 'landing', 
      anchor: '#features' 
    },
    { 
      label: txt('Market Info', 'बाजार माहिती', 'मंडी भाव व जानकारी'), 
      view: 'market-prices' 
    },
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    setCurrentView(link.view);
    if (link.anchor) {
      setTimeout(() => {
        const el = document.querySelector(link.anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const getDashboardBadgeLabel = () => {
    if (role === 'buyer') return txt('Dashboard (Buyer)', 'डॅशबोर्ड (खरेदीदार)', 'डैशबोर्ड (खरीदार)');
    if (role === 'fpo') return txt('Dashboard (FPO)', 'डॅशबोर्ड (FPO)', 'डैशबोर्ड (FPO)');
    if (role === 'transport') return txt('Dashboard (Transport)', 'डॅशबोर्ड (वाहतूक)', 'डैशबोर्ड (परिवहन)');
    return txt('Dashboard (Farmer)', 'डॅशबोर्ड (शेतकरी)', 'डैशबोर्ड (किसान)');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* LEFT: ShetiMitra Brand & Tagline */}
          <div 
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => setCurrentView(isAuthenticated ? 'dashboard' : 'landing')}
          >
            {/* Green rounded-square agriculture icon */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200">
              <Sprout className="w-6 h-6 text-white" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                  Sheti<span className="text-emerald-600">Mitra</span>
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-sm">2026</span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#52635A] font-semibold tracking-wide">
                {txt('ShetiMitra • India\'s Digital Farmer Platform', 'शेतीमित्र • भारताचा डिजिटल शेतकरी मंच', 'शेतीमित्र • भारत का डिजिटल किसान मंच')}
              </p>
            </div>
          </div>

          {/* CENTER: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link, idx) => {
              const isActive = (currentView === link.view && !link.anchor);
              return (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#123B24] bg-[#E9FFF1] shadow-2xs'
                      : 'text-[#52635A] hover:text-[#123B24] hover:bg-emerald-50/70'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Full mode toggle */}
            <button
              onClick={toggleFullMode}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                fullMode
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 shadow-2xs'
              }`}
              title={txt('Toggle Full Mode', 'फुल स्क्रीन / फुल मोड टॉगल करा', 'फुल स्क्रीन / फुल मोड बदलें')}
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{txt('Full Mode', 'फुल मोड', 'फुल मोड')}</span>
            </button>

            {/* Language Switch: English | मराठी | हिन्दी */}
            <LanguageSelector />

            {/* Demo Login Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-800 shadow-2xs transition-all cursor-pointer"
                title={txt('Demo Login Menu', 'डेमो लॉगिन मेनू', 'डेमो लॉग इन मेनू')}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{txt('Demo Login', 'डेमो लॉगिन', 'डेमो लॉग इन')}</span>
                <ChevronDown className="w-3 h-3 text-gray-500" />
              </button>

              {demoDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-emerald-100 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    {txt('Quick 1-Click Access', 'त्वरित १-क्लिक चाचणी', 'त्वरित १-क्लिक डेमो')}
                  </div>
                  <button
                    onClick={() => { loginAs('farmer'); setDemoDropdownOpen(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center justify-between"
                  >
                    <span>🌾 {txt('Farmer', 'शेतकरी (Farmer)', 'किसान (Farmer)')}</span>
                    {role === 'farmer' && isAuthenticated && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>
                  <button
                    onClick={() => { loginAs('fpo'); setDemoDropdownOpen(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-800 flex items-center justify-between"
                  >
                    <span>🏢 {txt('FPO Lead', 'FPO संस्था', 'FPO संस्था')}</span>
                    {role === 'fpo' && isAuthenticated && <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />}
                  </button>
                  <button
                    onClick={() => { loginAs('buyer'); setDemoDropdownOpen(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-800 flex items-center justify-between"
                  >
                    <span>🛒 {txt('Buyer / Merchant', 'खरेदीदार (व्यापारी)', 'खरीदार (व्यापारी)')}</span>
                    {role === 'buyer' && isAuthenticated && <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                  <button
                    onClick={() => { loginAs('transport'); setDemoDropdownOpen(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-amber-800 flex items-center justify-between"
                  >
                    <span>🚛 {txt('Transport Operator', 'वाहतूक ऑपरेटर', 'परिवहन ऑपरेटर')}</span>
                    {role === 'transport' && isAuthenticated && <Truck className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2 pl-1">
                {/* Active Dashboard Button */}
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="flex items-center gap-1.5 px-4 py-2 text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>{getDashboardBadgeLabel()}</span>
                </button>

                {/* Profile Avatar */}
                <button
                  onClick={() => setCurrentView('profile')}
                  className="w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-300 hover:ring-2 hover:ring-emerald-400 transition-all cursor-pointer"
                  title={profile?.name || 'Profile'}
                >
                  <img 
                    src={profile?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"} 
                    alt="User" 
                    className="w-full h-full object-cover" 
                  />
                </button>

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
                  title={txt('Logout', 'लॉगआउट', 'लॉग आउट')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentView('login')}
                  className="px-3.5 py-2 text-xs sm:text-sm font-bold text-[#123B24] hover:bg-emerald-50 rounded-xl transition-all cursor-pointer"
                >
                  {txt('Login', 'लॉगिन', 'लॉग इन')}
                </button>

                <button
                  onClick={() => setCurrentView('login')}
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all cursor-pointer"
                >
                  {txt('Register', 'नोंदणी', 'पंजीकरण')}
                </button>
              </div>
            )}
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSelector compact />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-emerald-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(link)}
                className="w-full text-left px-3.5 py-3 rounded-xl text-base font-bold text-gray-800 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-2">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                {txt('Modes & Demos', 'मोड व डेमो', 'मोड व डेमो')}
              </span>
              <button
                onClick={toggleFullMode}
                className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg"
              >
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>{fullMode ? txt('Full Mode (Active)', 'फुल मोड (Active)', 'फुल मोड (सक्रिय)') : txt('Turn On Full Mode', 'फुल मोड ऑन करा', 'फुल मोड चालू करें')}</span>
              </button>
            </div>

            {isAuthenticated ? (
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold text-center shadow-md"
                >
                  {getDashboardBadgeLabel()}
                </button>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl font-bold text-center flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{txt('Logout', 'लॉगआउट', 'लॉग आउट')}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => { setCurrentView('login'); setMobileMenuOpen(false); }}
                  className="py-3 text-center font-bold text-gray-800 bg-gray-100 rounded-xl"
                >
                  {txt('Login', 'लॉगिन', 'लॉग इन')}
                </button>
                <button
                  onClick={() => { setCurrentView('login'); setMobileMenuOpen(false); }}
                  className="py-3 text-center font-bold text-white bg-emerald-600 rounded-xl shadow-md"
                >
                  {txt('Register', 'नोंदणी', 'पंजीकरण')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
