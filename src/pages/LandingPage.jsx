import React from 'react';
import { useApp } from '../context/AppContext';
import { AnimatedCropField } from '../components/AnimatedCropField';
import { FloatingParticles } from '../components/FloatingParticles';
import {
  TrendingUp,
  ShieldCheck,
  Scale,
  Truck,
  Warehouse,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  ChevronRight,
  Sprout,
  Coins,
  IndianRupee,
  MapPin,
  Award,
  Zap,
  Check,
  PhoneCall
} from 'lucide-react';

export const LandingPage = () => {
  const { t, language, setCurrentView, loginAs, marketPrices } = useApp();

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;

  const featureCards = [
    {
      id: 'market-prices',
      icon: TrendingUp,
      iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
      title: txt('Market Prices', 'बाजारभाव', 'मंडी भाव'),
      subtitle: txt('Onion ₹2,800 • Forecast', 'कांदा ₹२,८०० • अंदाज', 'प्याज़ ₹२,८०० • अनुमान'),
      cta: txt('Check →', 'तपासा →', 'जांचें →'),
      ctaColor: 'text-emerald-700 hover:text-emerald-900',
      action: () => setCurrentView('market-prices')
    },
    {
      id: 'ai-insights',
      icon: Sparkles,
      iconBg: 'bg-blue-50 text-blue-600 border border-blue-100',
      title: txt('AI Grading', 'AI प्रतवारी', 'AI ग्रेडिंग'),
      subtitle: txt('Grade A/B Quality', 'Grade A/B गुणवत्ता', 'Grade A/B गुणवत्ता'),
      cta: txt('Scan Now →', 'स्कॅन करा →', 'स्कैन करें →'),
      ctaColor: 'text-blue-700 hover:text-blue-900',
      action: () => setCurrentView('ai-insights')
    },
    {
      id: 'compare-markets',
      icon: Coins,
      iconBg: 'bg-amber-50 text-amber-600 border border-amber-100',
      title: txt('Net Profit', 'निव्वळ नफा', 'शुद्ध लाभ'),
      subtitle: txt('Freight & Margin Cut', 'वाहतूक व दलाली कपात', 'भाड़ा व दलाली कटौती'),
      cta: txt('Calculate →', 'हिशेब करा →', 'गणना करें →'),
      ctaColor: 'text-amber-700 hover:text-amber-900',
      action: () => setCurrentView('compare-markets')
    },
    {
      id: 'fpo-gate',
      icon: Building2,
      iconBg: 'bg-teal-50 text-teal-600 border border-teal-100',
      title: txt('FPO Gate', 'FPO गट', 'FPO गेट'),
      subtitle: txt('Farmer Group Selling', 'शेतकरी एकत्र विक्री', 'किसान सामूहिक बिक्री'),
      cta: txt('View Process →', 'प्रक्रिया पहा →', 'प्रक्रिया देखें →'),
      ctaColor: 'text-teal-700 hover:text-teal-900',
      action: () => {
        const el = document.getElementById('how-it-works');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  ];

  const coreFeatures = [
    {
      icon: TrendingUp,
      title: txt("Better Prices", "पारदर्शक व उच्च दर", "पारदर्शी व उच्च भाव"),
      desc: txt(
        "Direct access to 1,250+ verified bulk buyers and APMC daily auction rates without middlemen.",
        "मध्यस्थांशिवाय १,२५०+ सत्यापित खरेदीदार आणि थेट APMC दैनिक लिलाव भावाशी जोडणी.",
        "बिचौलियों के बिना १,२५०+ सत्यापित खरीदारों और दैनिक APMC नीलामी भावों से सीधा संपर्क."
      ),
      color: "bg-emerald-50 text-emerald-600 border-emerald-200"
    },
    {
      icon: ShieldCheck,
      title: txt("Verified Buyers & Escrow", "सत्यापित खरेदीदार व एस्क्रो", "सत्यापित खरीदार व एस्क्रो"),
      desc: txt(
        "100% KYC verified food processors, exporters, and Mandi traders with Escrow payment protection.",
        "१००% केवायसी पडताळणी झालेले अन्न प्रक्रियादार, निर्यातदार आणि सुरक्षित डिजिटल पेमेंट हमी.",
        "१००% KYC सत्यापित खाद्य प्रसंस्करणकर्ता, निर्यातक और सुरक्षित डिजिटल एस्क्रो भुगतान सुरक्षा."
      ),
      color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      icon: Scale,
      title: txt("Market Comparison", "बाजारपेठ तुलना (निव्वळ नफा)", "मंडी तुलना (शुद्ध लाभ)"),
      desc: txt(
        "Compare net take-home profit across Lasalgaon, Pune, Nashik after deducting distance and freight costs.",
        "लासलगाव, पुणे, नाशिक मधील भावांची तुलना करून वाहतूक खर्च वजा जाता अचूक नफ्याचा हिशेब.",
        "लासलगांव, पुणे, नासिक मंडियों के भावों की तुलना कर भाड़ा काटकर शुद्ध लाभ का सटीक हिसाब."
      ),
      color: "bg-amber-50 text-amber-600 border-amber-200"
    },
    {
      icon: Truck,
      title: txt("Logistics & Shared Trucks", "कृषी वाहतूक व शेअरिंग", "कृषि परिवहन व पूलिंग"),
      desc: txt(
        "Instant booking of farmgate vehicles and cost-saving shared transport pooling with nearby farmers.",
        "शेत बांधावरून पिकअपसाठी टाटा ४०७, बोलेरो पिकअप आणि शेजारील शेतकऱ्यांसोबत शेअरिंग सोय.",
        "खेत से सीधे पिकअप हेतु वाहन बुकिंग और आसपास के किसानों के साथ साझा पूलिंग से भाड़ा बचत."
      ),
      color: "bg-purple-50 text-purple-600 border-purple-200"
    },
    {
      icon: Warehouse,
      title: txt("Storage Support", "शितगृहे व सुरक्षित वखार", "शीतगृह (कोल्ड स्टोरेज) व गोदाम"),
      desc: txt(
        "Prevent distress selling with WDRA certified cold storages and warehouses with receipt loans.",
        "भाव पडेपर्यंत शेतमाल सुरक्षित ठेवण्यासाठी अधिकृत कोल्ड स्टोरेज आणि वखार पावती कर्ज.",
        "भाव सुधरने तक सुरक्षित भंडारण हेतु अधिकृत कोल्ड स्टोरेज और गोदाम रसीद पर ऋण सुविधा."
      ),
      color: "bg-rose-50 text-rose-600 border-rose-200"
    },
    {
      icon: Sparkles,
      title: txt("AI Quality & Market AI", "कृत्रिम बुद्धिमत्ता (AI) सल्ला", "एआई (AI) कृषि व मंडी सलाह"),
      desc: txt(
        "AI recommendations on 'Where to Sell', 7-day price forecasts, and camera photo crop grading.",
        "कॅमेरा फोटोवरून गुणवत्तेची प्रतवारी, ७ दिवसांचा भावाचा कल आणि कुठे माल विकावा याचा अचूक सल्ला.",
        "कैमरा फोटो से गुणवत्ता ग्रेडिंग, ७ दिनों का मूल्य पूर्वानुमान और कहाँ बेचें की सटीक एआई सलाह."
      ),
      color: "bg-teal-50 text-teal-600 border-teal-200"
    }
  ];

  const steps = [
    { 
      step: "०१", 
      title: txt("Add Your Crop", "पीक नोंदवा", "फसल दर्ज करें"), 
      desc: txt("List your standing or harvested crop with expected yield.", "तुमचे शेतात उभे किंवा काढणी केलेले पीक अंदाजित वजनासह नोंदवा.", "अपनी खड़ी या काटी गई फसल अनुमानित उपज के साथ जोड़ें.") 
    },
    { 
      step: "०२", 
      title: txt("Compare Markets", "बाजारभाव तपासा", "मंडी तुलना करें"), 
      desc: txt("Check live APMC prices and calculate net earnings across mandis.", "थेट कृषी उत्पन्न बाजार समितीचे दर आणि वाहतूक वजा जाता मिळणारा निव्वळ नफा पहा.", "लाइव APMC मंडी भाव देखें और भाड़ा काटकर शुद्ध आय की गणना करें.") 
    },
    { 
      step: "०३", 
      title: txt("Create Your Lot", "विक्री लॉट तयार करा", "बिक्री लॉट बनाएं"), 
      desc: txt("Publish your crop lot to verified buyers in a 2-minute simple form.", "केवळ २ मिनिटांत शेतमालाचा लॉट तयार करून अधिकृत खरेदीदारांपर्यंत पोहोचवा.", "मात्र २ मिनट में अपनी फसल का लॉट बनाकर सत्यापित खरीदारों तक पहुंचाएं.") 
    },
    { 
      step: "०४", 
      title: txt("Receive Offers", "थेट ऑफर्स मिळवा", "सीधे ऑफर्स पाएं"), 
      desc: txt("Get competitive buying bids, negotiate, or accept the best price.", "व्यापाऱ्यांकडून स्पर्धात्मक खरेदी भाव मिळवा आणि सर्वोत्तम ऑफर स्वीकारा.", "व्यापारियों से प्रतिस्पर्धी बोलियां प्राप्त करें, मोलभाव करें या सर्वश्रेष्ठ ऑफर स्वीकारें.") 
    },
    { 
      step: "०५", 
      title: txt("Secure Payment", "सुरक्षित पेमेंट", "सुरक्षित भुगतान"), 
      desc: txt("Close the deal with guaranteed 100% Escrow digital payment protection.", "१००% एस्क्रो सुरक्षा — मालाची पडताळणी होताच रक्कम थेट बँक खात्यात.", "१००% एस्क्रो सुरक्षा — माल सत्यापन होते ही राशि सीधे बैंक खाते में.") 
    },
    { 
      step: "०६", 
      title: txt("Farmgate Transport", "बांधावर गाडी बुक करा", "खेत से गाड़ी बुक करें"), 
      desc: txt("Book farmgate vehicle or join a shared pooling truck to the mandi.", "शेतावरून थेट वाहतूकदार निवडा किंवा शेअरिंगद्वारे भाड्यात ३०-४०% बचत करा.", "खेत से सीधे वाहन बुक करें या साझा पूलिंग से भाड़े में ३०-४०% की बचत करें.") 
    }
  ];

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16 pb-20 overflow-x-hidden bg-white">
      
      {/* ========================================================
          HERO SECTION (Matches Reference Screenshot 1)
          ======================================================== */}
      <section className="relative overflow-hidden pt-10 sm:pt-14 pb-28 md:pb-36 bg-gradient-to-b from-[#E9FFF1]/90 via-[#F3FCF6]/80 to-white">
        
        {/* Subtle Floating Green Particles */}
        <FloatingParticles />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Main Hero Header & Copy */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            {/* Primary Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#123B24] tracking-tight leading-[1.2] sm:leading-[1.18]">
              {txt(
                'From Accurate Information to Greater Profits.',
                'उत्कृष्ट माहितीकडून अधिक नफ्याकडे.',
                'सटीक जानकारी से अधिक मुनाफ़े की ओर.'
              )}
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#52635A] max-w-3xl mx-auto font-medium leading-relaxed px-2">
              {txt(
                'A trusted digital platform connecting Farmers, FPOs, and Buyers through accurate market intelligence, AI-powered grading, and transparent trade transactions.',
                'अचूक बाजार माहिती, कृत्रिम बुद्धिमत्ता (AI) द्वारे प्रतवारी आणि पारदर्शक व्यवहारांच्या माध्यमातून शेतकरी, FPO आणि खरेदीदारांना जोडणारे विश्वासार्ह मंच.',
                'सटीक मंडी जानकारी, कृत्रिम बुद्धिमत्ता (AI) द्वारा ग्रेडिंग और पारदर्शी व्यापार के माध्यम से किसानों, FPO और खरीदारों को जोड़ने वाला विश्वसनीय मंच.'
              )}
            </p>

            {/* Two Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              {/* PRIMARY CTA */}
              <button
                onClick={() => loginAs('farmer')}
                className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-[#16B957] hover:bg-[#139E4A] text-white text-base sm:text-lg font-bold rounded-2xl sm:rounded-full shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>{txt('Get Started', 'सुरुवात करा', 'शुरू करें')}</span>
                <span className="text-xl">→</span>
              </button>

              {/* SECONDARY CTA */}
              <button
                onClick={scrollToHowItWorks}
                className="w-full sm:w-auto px-7 py-3.5 sm:py-4 bg-white hover:bg-emerald-50/60 text-[#123B24] border border-[#CDEED9] text-base sm:text-lg font-bold rounded-2xl sm:rounded-full shadow-2xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{txt('Understand the Process', 'प्रक्रिया समजून घ्या', 'प्रक्रिया समझें')}</span>
              </button>
            </div>
          </div>

          {/* Decorative Labels above feature cards */}
          <div className="max-w-5xl mx-auto mt-12 mb-3 flex items-center justify-between text-xs sm:text-sm font-bold text-[#52635A] px-2 select-none">
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50/80 px-3 py-1 rounded-full border border-emerald-200/60">
              <Sprout className="w-3.5 h-3.5 text-emerald-600" />
              <span>{txt('🌱 Mobile Core Tools', '🌱 मोबाईल मुख्य साधने', '🌱 मोबाइल मुख्य उपकरण')}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500 bg-white/80 px-3 py-1 rounded-full border border-gray-200/60">
              <span>{txt('1-Tap Direct Use', '१-टॅप थेट वापर', '१-टैप सीधा उपयोग')}</span>
            </div>
          </div>

          {/* ========================================================
              FOUR FEATURE CARDS IN HERO (Matches Reference Exactly)
              ======================================================== */}
          <div className="max-w-5xl mx-auto relative z-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featureCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    onClick={card.action}
                    className="group bg-white rounded-2xl p-5 border border-emerald-100/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-250 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div>
                        <h3 className="text-base font-black text-[#123B24] tracking-tight">
                          {card.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#52635A] mt-0.5">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100/80 flex items-center justify-between">
                      <span className={`text-xs font-bold ${card.ctaColor} group-hover:translate-x-0.5 transition-transform`}>
                        {card.cta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Stats Pill below feature cards */}
            <div className="mt-6 flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full border border-emerald-200/80 shadow-md text-xs sm:text-sm font-bold text-[#123B24]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>🌾 {txt('10,000+ Farmers', '१०,०००+ शेतकरी', '१०,०००+ किसान')}</span>
                </div>
                <div className="hidden sm:inline text-gray-300">•</div>
                <div className="flex items-center gap-1.5">
                  <span>🏢 {txt('45+ Registered FPOs', '४५+ नोंदणीकृत FPO', '४५+ पंजीकृत FPO')}</span>
                </div>
                <div className="hidden sm:inline text-gray-300">•</div>
                <div className="flex items-center gap-1.5 text-emerald-800">
                  <span>📍 {txt('Pune Agri Hub Active', 'पुणे कृषी हब सक्रिय', 'पुणे कृषि हब सक्रिय')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            AUTHENTIC ANIMATED CROP / WHEAT FIELD GRAPHICS
            ======================================================== */}
        <AnimatedCropField />
      </section>

      {/* ========================================================
          PROCESS / HOW IT WORKS SECTION (प्रक्रिया कशी चालते)
          ======================================================== */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>{txt('Simple & Transparent', 'सोपी व पारदर्शक पद्धत', 'सरल व पारदर्शी पद्धति')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#123B24] tracking-tight">
            {txt('How ShetiMitra Works', 'प्रक्रिया कशी चालते?', 'शेतीमित्र कैसे काम करता है?')}
          </h2>
          <p className="text-sm sm:text-base text-[#52635A]">
            {txt(
              '6 simple and verified steps from farmgate harvest to direct bank settlement.',
              'शेतातून थेट व्यापाऱ्यापर्यंत माल पोहचवण्याचे ६ सोपे व खात्रीशीर टप्पे.',
              'खेत से सीधे व्यापारी तक माल पहुंचाने के ६ सरल व प्रामाणिक चरण.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((st, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-emerald-100/80 shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-emerald-600/40 group-hover:text-emerald-600 transition-colors">
                  {st.step}
                </span>
                <span className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#123B24]">
                {st.title}
              </h3>
              <p className="text-sm text-[#52635A] leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          WHY SHETIMITRA? (वैशिष्ट्ये)
          ======================================================== */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-black text-[#123B24] tracking-tight">
            {txt('Why Choose ShetiMitra?', 'शेतीमित्र का निवडावे?', 'शेतीमित्र क्यों चुनें?')}
          </h2>
          <p className="text-sm sm:text-base text-[#52635A]">
            {txt(
              'Empowering Indian farmers with cutting-edge tools for marketing, pricing, and freight.',
              'शेतकरी आणि कृषी संस्थांसाठी विशेषतः डिझाइन केलेले स्मार्ट डिजिटल साधने.',
              'भारतीय किसानों को विपणन, मूल्य निर्धारण और परिवहन के आधुनिक साधनों से सशक्त बनाना.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-4"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#123B24]">{feature.title}</h3>
                  <p className="text-sm text-[#52635A] leading-relaxed mt-2">{feature.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          LIVE MANDI RATE COMPARISON HIGHLIGHT
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-br from-[#123B24] via-[#15462B] to-[#0D2D1B] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                {txt('Smart APMC Calculator', '💡 स्मार्ट बाजार समिती तुलना', '💡 स्मार्ट मंडी तुलना')}
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {txt(
                  'Which Mandi Gives You Maximum Profit?',
                  'कोणत्या बाजारपेठेत अधिक नफा मिळेल?',
                  'किस मंडी में मिलेगा सबसे अधिक मुनाफ़ा?'
                )}
              </h3>
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-xl">
                {txt(
                  'Calculate exact take-home profit between Mandis after deducting vehicle freight and mandi charges in 2 seconds.',
                  'लासलगाव, पुणे, नाशिक किंवा मुंबई? अंतर आणि गाडीभाडे वजा जाता प्रत्यक्ष किती पैसे हातात पडतील याचा हिशेब २ सेकंदात करा.',
                  'लासलगांव, पुणे, नासिक या मुंबई? दूरी और गाड़ी भाड़ा काटकर हाथ में शुद्ध कितना बचेगा, इसका हिसाब २ सेकंड में करें.'
                )}
              </p>
              
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => { loginAs('farmer'); setCurrentView('compare-markets'); }}
                  className="px-6 py-3 bg-[#16B957] hover:bg-[#139E4A] text-white text-sm sm:text-base font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{txt('Open Profit Calculator', 'थेट नफा कॅल्क्युलेटर वापरा', 'मुनाफ़ा कैलकुलेटर खोलें')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentView('market-prices')}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-bold rounded-xl border border-white/20 transition-all cursor-pointer"
                >
                  <span>{txt('View Daily APMC Rates', 'दैनिक बाजार भाव पहा', 'दैनिक मंडी भाव देखें')}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-gray-900 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    {txt('Live Comparison', 'थेट तुलना', 'लाइव तुलना')}
                  </span>
                  <div className="text-lg font-black text-[#123B24]">
                    {txt('Onion (Nashik Red Onion)', 'कांदा (Nashik Red Onion)', 'प्याज़ (Nashik Red Onion)')}
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                  {txt('100 Quintals', '१०० क्विंटल', '१०० क्विंटल')}
                </span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-200 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-emerald-950">
                      {txt('⭐ Lasalgaon APMC (42 km)', '⭐ लासलगाव APMC (42 km)', '⭐ लासलगांव APMC (42 km)')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {txt('Rate: ₹3,250/q • Freight: ₹1,800', 'दर: ₹३,२५०/क्विंटल • भाडे: ₹१,८००', 'भाव: ₹३,२५०/क्विंटल • भाड़ा: ₹१,८००')}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-emerald-700 text-sm sm:text-base">₹३,२३,२००</div>
                    <div className="text-[10px] text-emerald-600 font-bold">
                      {txt('Max Profit', 'सर्वाधिक नफा', 'सर्वाधिक मुनाफ़ा')}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-gray-800">
                      {txt('Pune Gultekdi (165 km)', 'पुणे गुलटेकडी (165 km)', 'पुणे गुलटेकड़ी (165 km)')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {txt('Rate: ₹2,950/q • Freight: ₹4,500', 'दर: ₹२,९५०/क्विंटल • भाडे: ₹४,५००', 'भाव: ₹२,९५०/क्विंटल • भाड़ा: ₹४,५००')}
                    </div>
                  </div>
                  <div className="text-right font-bold text-gray-800 text-sm">
                    ₹२,९०,५००
                  </div>
                </div>
              </div>

              <div className="p-2.5 bg-amber-50 rounded-lg text-amber-900 text-xs font-bold text-center">
                {txt(
                  '🎉 Selling at Lasalgaon yields ₹32,700 more in hand!',
                  '🎉 लासलगाव येथे विकल्यास ₹३२,७०० अधिक मिळतील!',
                  '🎉 लासलगांव में बेचने पर ₹३२,७०० अधिक मिलेंगे!'
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-gray-200 text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
            <Sprout className="w-5 h-5" />
          </div>
          <span className="text-lg font-black text-gray-900">
            Sheti<span className="text-emerald-600">Mitra</span>
          </span>
        </div>
        <p className="text-xs text-gray-500 font-medium">
          {txt(
            'ShetiMitra • India\'s Digital Farmer Platform • © 2026 ShetiMitra. All Rights Reserved.',
            'शेतीमित्र • भारताचा डिजिटल शेतकरी मंच • © 2026 ShetiMitra. All Rights Reserved.',
            'शेतीमित्र • भारत का डिजिटल किसान मंच • © 2026 ShetiMitra. सर्वाधिकार सुरक्षित.'
          )}
        </p>
      </footer>
    </div>
  );
};
