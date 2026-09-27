import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Sprout,
  PlusCircle,
  Tag,
  ShoppingBag,
  TrendingUp,
  Scale,
  Users,
  Truck,
  Warehouse,
  IndianRupee,
  Sparkles,
  Landmark,
  AlertCircle,
  Sun,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  MapPin,
  ChevronRight,
  PhoneCall,
  Clock,
  HelpCircle,
  FileText
} from 'lucide-react';

export const DashboardPage = () => {
  const { 
    t, 
    language,
    crops, 
    lots, 
    offers, 
    sales, 
    setCurrentView, 
    profile, 
    startComparisonForCrop,
    marketPrices,
    transportRequests
  } = useApp();

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;

  const activeLots = lots.filter(l => l.status.includes('Active'));
  const pendingOffers = offers.filter(o => o.status === 'pending');
  const pendingSales = sales.filter(s => s.status === 'pending');

  const totalSalesAmount = sales
    .filter(s => s.status === 'completed')
    .reduce((sum, s) => sum + Number(s.totalAmount), 0);

  // The 8 Large Clickable Action Cards
  const actionCards = [
    {
      id: 'sell-my-crop',
      title: t('actionSellMyCrop'),
      desc: t('actionSellMyCropDesc'),
      icon: Sprout,
      emoji: '🌾',
      primaryAction: () => setCurrentView('create-lot'),
      primaryActionLabel: txt('+ Create Sale Lot', '+ नवीन विक्री लॉट तयार करा', '+ नया बिक्री लॉट बनाएँ'),
      badge: txt(
        `${activeLots.length} Lots Active • ${pendingOffers.length} Bids Waiting`,
        `${activeLots.length} सक्रिय लॉट्स • ${pendingOffers.length} ऑफर्स आल्या`,
        `${activeLots.length} सक्रिय लॉट • ${pendingOffers.length} बोलियाँ लंबित`
      ),
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      color: 'from-emerald-500/10 via-emerald-50/50 to-white border-emerald-200 hover:border-emerald-500',
      iconBg: 'bg-emerald-600 text-white shadow-emerald-600/30',
      subActions: [
        { label: txt('My Standing Crops', 'माझी उभी पिके', 'मेरी खड़ी फसलें'), id: 'crops' },
        { label: txt('Create New Lot', 'नवीन लॉट नोंदवा', 'नया लॉट दर्ज करें'), id: 'create-lot', highlight: true },
        { label: txt(`My Offers (${pendingOffers.length})`, `माझ्या ऑफर्स (${pendingOffers.length})`, `मेरे ऑफ़र (${pendingOffers.length})`), id: 'my-offers', count: pendingOffers.length },
        { label: txt('Confirmed Sales', 'निश्चित विक्री सौदे', 'पुष्टीकृत बिक्री सौदे'), id: 'my-sales' }
      ]
    },
    {
      id: 'market-prices',
      title: t('actionMarketPrices'),
      desc: t('actionMarketPricesDesc'),
      icon: TrendingUp,
      emoji: '📈',
      primaryAction: () => setCurrentView('compare-markets'),
      primaryActionLabel: txt('Compare Net Mandi Return', 'बाजार भाव तुलना करा', 'मंडी भाव व शुद्ध लाभ तुलना'),
      badge: txt('Lasalgaon ₹3,250/q (Peak High)', 'लासलगाव ₹३,२५०/q (सर्वोच्च भाव)', 'लासलगाव ₹३,२५०/q (उच्चतम भाव)'),
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      color: 'from-blue-500/10 via-blue-50/50 to-white border-blue-200 hover:border-blue-500',
      iconBg: 'bg-blue-600 text-white shadow-blue-600/30',
      subActions: [
        { label: txt('Latest Mandi Prices', 'ताजे बाजार भाव', 'ताज़ा मंडी भाव'), id: 'market-prices' },
        { label: txt('Price Trends (Teji-Mandi)', 'भाव चढ-उतार (तेजी-मंदी)', 'भाव उतार-चढ़ाव (तेज़ी-मंदी)'), id: 'market-prices' },
        { label: txt('Compare Markets Calculator', 'बाजार समिती तुलना कॅल्क्युलेटर', 'मंडी तुलना कैलकुलेटर'), id: 'compare-markets', highlight: true },
        { label: txt('Govt MSP Rates', 'हमीभाव (MSP) दर', 'न्यूनतम समर्थन मूल्य (MSP)'), id: 'market-prices' },
        { label: txt('Daily Market Arrivals', 'दैनिक बाजार आवक', 'दैनिक मंडी आवक'), id: 'market-prices' }
      ]
    },
    {
      id: 'find-buyers',
      title: t('actionFindBuyers'),
      desc: t('actionFindBuyersDesc'),
      icon: Users,
      emoji: '🤝',
      primaryAction: () => setCurrentView('find-buyers'),
      primaryActionLabel: txt('Browse 1,250+ Verified Buyers', '१,२५०+ पडताळलेले खरेदीदार शोधा', '१,२५०+ सत्यापित खरीदार देखें'),
      badge: txt('100% KYC & Mandi Licensed', '१००% पडताळलेले व परवानाधारक', '१००% सत्यापित व लाइसेंस प्राप्त'),
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      color: 'from-amber-500/10 via-amber-50/50 to-white border-amber-200 hover:border-amber-500',
      iconBg: 'bg-amber-600 text-white shadow-amber-600/30',
      subActions: [
        { label: txt('Verified Buyers Directory', 'पडताळलेले खरेदीदार यादी', 'सत्यापित खरीदार सूची'), id: 'find-buyers' },
        { label: txt('Bulk Buyer Requirements', 'घाऊक खरेदीदारांची मागणी', 'थोक खरीदारों की मांग'), id: 'find-buyers' },
        { label: txt('Send Direct Counter-Offer', 'थेट प्रति-ऑफर पाठवा', 'सीधा काउंटर-ऑफ़र भेजें'), id: 'find-buyers', highlight: true }
      ]
    },
    {
      id: 'transport-storage',
      title: t('actionTransportStorage'),
      desc: t('actionTransportStorageDesc'),
      icon: Truck,
      emoji: '🚚',
      primaryAction: () => setCurrentView('transport'),
      primaryActionLabel: txt('Book Transport / Shared Pool', 'वाहतूक बुक करा / सामायिक वाहन', 'परिवहन बुक करें / साझा वाहन'),
      badge: txt('Save ₹1,200 on Shared Freight', 'सामायिक वाहनाने ₹१,२०० भाडे बचत', 'साझा परिवहन से ₹१,२०० किराया बचत'),
      badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
      color: 'from-purple-500/10 via-purple-50/50 to-white border-purple-200 hover:border-purple-500',
      iconBg: 'bg-purple-600 text-white shadow-purple-600/30',
      subActions: [
        { label: txt('Book Farmgate Vehicle', 'शेत बांधावर गाडी बोलवा', 'खेत से सीधी गाड़ी बुक करें'), id: 'transport' },
        { label: txt('Shared Transport (Save ₹)', 'सहभागी वाहतूक (भाडे बचत)', 'साझा परिवहन (किराया बचत)'), id: 'transport', highlight: true },
        { label: txt('WDRA Cold Storage & Warehouses', 'WDRA मान्यताप्राप्त शीतगृहे', 'WDRA मान्यताप्राप्त शीतगृह व गोदाम'), id: 'storage' }
      ]
    },
    {
      id: 'payments',
      title: t('actionPayments'),
      desc: t('actionPaymentsDesc'),
      icon: IndianRupee,
      emoji: '💰',
      primaryAction: () => setCurrentView('payments'),
      primaryActionLabel: txt('View Bank Settlements', 'बँक जमा व व्यवहार पहा', 'बैंक भुगतान व लेन-देन देखें'),
      badge: txt('100% Escrow Protection', '१००% एस्क्रो सुरक्षा हमी', '१००% एस्क्रो सुरक्षा गारंटी'),
      badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
      color: 'from-teal-500/10 via-teal-50/50 to-white border-teal-200 hover:border-teal-500',
      iconBg: 'bg-teal-600 text-white shadow-teal-600/30',
      subActions: [
        { label: txt(`Total Earnings: ₹${(totalSalesAmount || 124500).toLocaleString()}`, `एकूण जमा: ₹${(totalSalesAmount || 124500).toLocaleString()}`, `कुल जमा: ₹${(totalSalesAmount || 124500).toLocaleString()}`), id: 'payments' },
        { label: txt('Pending Payouts', 'प्रलंबित पेमेंट', 'लंबित भुगतान'), id: 'payments' },
        { label: txt('Download Tax Invoices', 'जीएसटी कर पावती डाउनलोड करा', 'टैक्स इनवॉइस डाउनलोड करें'), id: 'payments', highlight: true }
      ]
    },
    {
      id: 'smart-insights',
      title: t('actionSmartInsights'),
      desc: t('actionSmartInsightsDesc'),
      icon: Sparkles,
      emoji: '🤖',
      primaryAction: () => setCurrentView('ai-insights'),
      primaryActionLabel: txt('Open AI Decision Tools', 'AI कृषी सल्लागार उघडा', 'AI कृषि सलाहकार खोलें'),
      badge: txt('88% Algorithm Confidence', '८८% अंदाज अचूकता', '८८% सटीक पूर्वानुमान'),
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
      color: 'from-indigo-500/10 via-indigo-50/50 to-white border-indigo-200 hover:border-indigo-500',
      iconBg: 'bg-indigo-600 text-white shadow-indigo-600/30',
      subActions: [
        { label: txt('Where Should I Sell?', 'माल कुठे विकावा?', 'उपज कहाँ बेचें?'), id: 'ai-insights', highlight: true },
        { label: txt('7-Day Price Forecast', '७ दिवसांचा भाव अंदाज', '७ दिवसीय मूल्य पूर्वानुमान'), id: 'ai-insights' },
        { label: txt('What to Sow Next?', 'पुढे काय पेरावे?', 'आगे क्या बोएं?'), id: 'ai-insights' },
        { label: txt('Market Pulse & Alerts', 'बाजार सूचना व अलर्ट', 'मंडी सूचना व अलर्ट'), id: 'ai-insights' }
      ]
    },
    {
      id: 'government',
      title: t('actionGovernment'),
      desc: t('actionGovernmentDesc'),
      icon: Landmark,
      emoji: '🏛️',
      primaryAction: () => setCurrentView('government'),
      primaryActionLabel: txt('Explore Govt Subsidies', 'शासकीय योजना व सबसिडी शोधा', 'सरकारी योजनाएं व सब्सिडी देखें'),
      badge: txt('₹1 Fasal Bima Active', '₹१ पीक विमा योजना सक्रिय', '₹१ फसल बीमा योजना सक्रिय'),
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
      color: 'from-rose-500/10 via-rose-50/50 to-white border-rose-200 hover:border-rose-500',
      iconBg: 'bg-rose-600 text-white shadow-rose-600/30',
      subActions: [
        { label: txt('PM-KISAN ₹6,000 Installment', 'पीएम-किसान ₹६,००० हप्ता', 'पीएम-किसान ₹६,००० किस्त'), id: 'government' },
        { label: txt('₹1 Crop Insurance (PMFBY)', '₹१ मध्ये पीक विमा (PMFBY)', '₹१ में फसल बीमा (PMFBY)'), id: 'government', highlight: true },
        { label: txt('Solar Pump (KUSUM) 95% Subsidy', 'कुसुम सौर कृषी पंप ९५% सबसिडी', 'कुसुम सोलर पंप ९५% सब्सिडी'), id: 'government' },
        { label: txt('MahaDBT Application Guides', 'महाडीबीटी अर्ज मार्गदर्शन', 'महाडीबीटी आवेदन मार्गदर्शन'), id: 'government' }
      ]
    },
    {
      id: 'help-grievances',
      title: t('actionHelpGrievances'),
      desc: t('actionHelpGrievancesDesc'),
      icon: AlertCircle,
      emoji: '⚠️',
      primaryAction: () => setCurrentView('grievances'),
      primaryActionLabel: txt('File Grievance / Get Support', 'तक्रार नोंदवा / मदत मिळवा', 'शिकायत दर्ज करें / सहायता पाएं'),
      badge: txt('APMC Officer Assigned', 'बाजार समिती अधिकारी नियुक्त', 'मंडी अधिकारी नियुक्त'),
      badgeColor: 'bg-orange-100 text-orange-900 border-orange-300',
      color: 'from-orange-500/10 via-orange-50/50 to-white border-orange-200 hover:border-orange-500',
      iconBg: 'bg-orange-600 text-white shadow-orange-600/30',
      subActions: [
        { label: txt('Raise Mandi Dispute', 'बाजार समिती तक्रार नोंदवा', 'मंडी विवाद दर्ज करें'), id: 'grievances', highlight: true },
        { label: txt('Track Dispute Status', 'तक्रारीची स्थिती तपासा', 'शिकायत की स्थिति जांचें'), id: 'grievances' },
        { label: txt('Kisan Helpline: 1800-180-1551', 'किसान हेल्पलाइन: १८००-१८०-१५५१', 'किसान हेल्पलाइन: 1800-180-1551'), id: 'grievances' }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Greeting & Weather Widget Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-emerald-700/50">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/70 text-emerald-200 text-xs font-bold border border-emerald-500/40">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>Digital Farmer Action Center • शेतीमित्र कृती केंद्र</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            {t('greeting')} {profile.name.split(' ')[0]}ji
          </h1>
          <p className="text-emerald-100/90 text-xs sm:text-sm max-w-xl font-medium">
            📍 {profile.village}, {profile.district} • {profile.landHolding} Land • KCC & Aadhaar DBT Active
          </p>
        </div>

        {/* Weather & Market conditions */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 rounded-xl bg-amber-400/20 flex items-center justify-center text-amber-300">
            <Sun className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black">29°C</span>
              <span className="text-xs text-emerald-200 font-semibold">Nashik Mandi Zone</span>
            </div>
            <p className="text-xs text-emerald-100">Sunny • High Arrivals in Lasalgaon & Pune</p>
          </div>
        </div>
      </div>

      {/* Selling Alert Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50/60 to-white rounded-3xl p-5 sm:p-6 border-2 border-amber-300 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full">
                  {t('recommendationTitle')}
                </span>
                <span className="text-xs font-semibold text-gray-500">Live APMC Alert</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-gray-900 mt-0.5">
                {t('recommendationText')}
              </h3>
              <p className="text-xs text-gray-600">
                Lasalgaon price is <strong>₹3,250/q</strong> vs ₹2,950/q in Pune. Net advantage of approx <strong>+₹27,700</strong> on your 80 quintal lot!
              </p>
            </div>
          </div>

          <button
            onClick={() => startComparisonForCrop('Onion', 80)}
            className="px-5 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-black text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Scale className="w-4 h-4" />
            <span>{t('compareMarketsBtn')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Transport Tracker (Farmer Side) */}
      {transportRequests && transportRequests.length > 0 && (
        <div className="bg-white rounded-3xl p-5 border border-purple-200/90 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center text-xl font-bold shrink-0">
                🚚
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">
                    {txt('Live Transport Tracker', 'माझ्या वाहतूक विनंत्या (Live Tracker)', 'मेरे परिवहन अनुरोध (Live Tracker)')}
                  </span>
                  <span className="text-xs font-bold text-gray-500">{transportRequests[0].id}</span>
                </div>
                <h4 className="text-base font-black text-gray-900 mt-0.5">
                  {transportRequests[0].crop} • {transportRequests[0].weight}
                </h4>
              </div>
            </div>

            {/* Current Status Badge */}
            <div>
              {transportRequests[0].status === 'PENDING' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  <span>{txt('🟡 Pending — Finding Operator', '🟡 विनंती पाठवली — ऑपरेटर शोधत आहोत', '🟡 अनुरोध भेजा गया — ऑपरेटर की प्रतीक्षा')}</span>
                </span>
              )}
              {transportRequests[0].status === 'ACCEPTED' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  <span>{txt('🟢 Accepted — Operator Confirmed!', '🟢 स्वीकारली — वाहतूक ऑपरेटर निश्चित झाला!', '🟢 स्वीकार किया — ऑपरेटर निश्चित!')}</span>
                </span>
              )}
              {transportRequests[0].status === 'IN_TRANSIT' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-300 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  <span>{txt('🔵 In Transit — Vehicle on Route', '🔵 प्रवास सुरू — गाडी शेताकडे/मार्गावर आहे', '🔵 यात्रा शुरू — वाहन मार्ग पर है')}</span>
                </span>
              )}
              {transportRequests[0].status === 'COMPLETED' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-700" />
                  <span>{txt('🟣 Completed', '🟣 वाहतूक पूर्ण झाली', '🟣 परिवहन पूर्ण हुआ')}</span>
                </span>
              )}
            </div>
          </div>

          {/* Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAF9] p-3.5 rounded-2xl border border-gray-100 text-xs">
            <div>
              <span className="text-gray-400 font-bold block">📍 {txt('Route:', 'मार्ग:', 'मार्ग:')}</span>
              <span className="font-bold text-gray-900">{transportRequests[0].pickupLocation} → {transportRequests[0].destination}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block">💰 {txt('Offered Freight:', 'भाडे (प्रस्तावित):', 'किराया (प्रस्तावित):')}</span>
              <span className="font-black text-emerald-700 text-sm">₹{Number(transportRequests[0].offeredPrice).toLocaleString()}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block">🚛 {txt('Operator / Driver:', 'ऑपरेटर / चालक:', 'ऑपरेटर / चालक:')}</span>
              <span className="font-bold text-gray-900">
                {transportRequests[0].operatorName 
                  ? `${transportRequests[0].operatorName} (${transportRequests[0].vehicleNo || 'Tata 407'})` 
                  : txt('Searching operators...', 'ऑपरेटर शोध चालू आहे...', 'ऑपरेटर खोज जारी है...')}
              </span>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              onClick={() => setCurrentView('transport')}
              className="text-xs font-bold text-purple-800 hover:text-purple-950 flex items-center gap-1 cursor-pointer"
            >
              <span>{txt('View & Manage All Transport Requests', 'सर्व वाहतूक विनंत्या पहा व व्यवस्थापन करा', 'सभी परिवहन अनुरोध देखें व प्रबंधित करें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main "What do you want to do today?" Action Hub Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              <span>{t('whatToDoToday')}</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              {t('actionHubSubtitle')}
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {txt('8 Direct Action Cards', '८ प्रमुख कृती कार्ड', '८ प्रमुख कार्य कार्ड')}
          </span>
        </div>

        {/* 8 Big Action Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {actionCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.id}
                className={`bg-gradient-to-br ${card.color} rounded-3xl p-6 sm:p-7 border-2 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 hover:-translate-y-0.5`}
              >
                {/* Card Top Strip */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md shrink-0 ${card.iconBg}`}>
                        <span>{card.emoji}</span>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                          {card.title}
                        </h3>
                        <span className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border mt-1 ${card.badgeColor}`}>
                          {card.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Sub Actions Buttons */}
                <div className="space-y-3 pt-3 border-t border-gray-200/60">
                  <div className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">
                    {txt('Quick Actions:', 'जलद कृती / वैशिष्ट्ये:', 'त्वरित कार्य / सुविधाएँ:')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {card.subActions.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentView(sub.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                          sub.highlight
                            ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 scale-101'
                            : 'bg-white hover:bg-emerald-50 text-gray-800 hover:text-emerald-800 border border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {sub.count > 0 && (
                          <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-black flex items-center justify-center">
                            {sub.count}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Primary card action */}
                  <button
                    onClick={card.primaryAction}
                    className="w-full mt-2 py-3.5 bg-gray-900 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <span>{card.primaryActionLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
