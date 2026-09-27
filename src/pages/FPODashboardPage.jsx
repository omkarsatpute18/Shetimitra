import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  Building2,
  Sprout,
  Truck,
  IndianRupee,
  Sparkles,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PlusCircle,
  Scale,
  Award,
  Calendar,
  FileCheck
} from 'lucide-react';
import { Modal } from '../components/Modal';

export const FPODashboardPage = () => {
  const { 
    t, 
    language,
    setCurrentView, 
    addToast, 
    lots = [], 
    createFpoProduceRequest, 
    profile 
  } = useApp();

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;

  const [aggregateModalOpen, setAggregateModalOpen] = useState(false);
  const [fpoLotForm, setFpoLotForm] = useState({
    crop: 'Onion',
    variety: 'Bhima Super (Export Red)',
    memberCount: 42,
    totalVolume: 500, // quintal
    targetPrice: 3400,
    quality: 'Grade A Export',
    pickupLocation: 'Solapur Bio-Agri Sorting & Grading Hub, Mohol, Solapur',
    description: '42 शेतकरी सदस्यांचा एकत्रित काढलेला उच्च दर्जाचा शेतमाल (Export Quality).'
  });

  const myFpoRequests = lots.filter(l => l.requesterType === 'FPO' || l.fpoName || l.id?.startsWith('FPO-'));

  const fpoStats = [
    { 
      label: txt('Registered Farmer Members', 'नोंदणीकृत शेतकरी सदस्य', 'पंजीकृत किसान सदस्य'), 
      value: '284', 
      desc: txt('Dindori & Niphad Talukas', 'दिंडोरी व निफाड तालुके', 'दिंडोरी व निफाड़ तहसील') 
    },
    { 
      label: txt('Collective Cultivation', 'एकत्रित लागवड क्षेत्र', 'सामूहिक बुवाई क्षेत्र'), 
      value: txt('1,420 Acres', '१,४२० एकर', '१,४२० एकड़'), 
      desc: txt('Onion, Grapes, Tomato', 'कांदा, द्राक्षे, टोमॅटो', 'प्याज, अंगूर, टमाटर') 
    },
    { 
      label: txt('Active Bulk Contracts', 'सक्रिय थेट खरेदी करार', 'सक्रिय थोक अनुबंध'), 
      value: `₹${((myFpoRequests.filter(r => r.status === 'ACCEPTED').reduce((acc, r) => acc + (Number(r.quantity || 0) * Number(r.expectedPrice || 0)), 0)) || 1700000).toLocaleString()}`, 
      desc: 'ITC, ABC Foods & AgroExport' 
    },
    { 
      label: txt('FPO Produce Requests', 'आमच्या शेतमाल विक्री विनंत्या', 'FPO उपज बिक्री अनुरोध'), 
      value: `${myFpoRequests.length} ${txt('Batches', 'लॉट्स', 'लॉट्स')}`, 
      desc: `${myFpoRequests.filter(r => r.status === 'PENDING').length} ${txt('Pending', 'प्रलंबित', 'लंबित')} • ${myFpoRequests.filter(r => r.status === 'ACCEPTED').length} ${txt('Accepted', 'स्वीकृत', 'स्वीकृत')}` 
    },
  ];

  const fpoActionCards = [
    {
      id: 'fpo-aggregate',
      emoji: '🌾',
      title: txt('Collective Lot Aggregation', 'सामूहिक शेतमाल एकत्रीकरण', 'सामूहिक कृषि उपज एकत्रीकरण'),
      desc: txt(
        'Pool produce from 280+ member farmers to form 500+ quintal uniform lots that attract premium institutional buyers.',
        '२८०+ सभासद शेतकऱ्यांचा शेतमाल एकत्र करून ५००+ क्विंटलचे मोठे लॉट्स तयार करा, जेणेकरून मोठ्या संस्थात्मक खरेदीदारांकडून उच्च दर मिळतील.',
        '२८०+ सदस्य किसानों की उपज एकत्र कर ५००+ क्विंटल के बड़े लॉट्स बनाएँ ताकि संस्थागत खरीदारों से प्रीमियम मूल्य मिले।'
      ),
      badge: txt('42 Farmers Ready to Pool', '४२ शेतकरी सहभागी होण्यास तयार', '४२ किसान शामिल होने को तैयार'),
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      color: 'from-emerald-500/10 via-emerald-50/50 to-white border-emerald-200 hover:border-emerald-500',
      action: () => setAggregateModalOpen(true),
      actionLabel: txt('+ Create FPO Collective Lot', '+ नवीन लॉट एकत्र करा', '+ नया सामूहिक लॉट बनाएँ'),
      subActions: [
        { label: txt('Member Harvest Forecast', 'उत्पादन अंदाज', 'उत्पादन पूर्वानुमान'), action: () => setCurrentView('crops') },
        { label: txt('Grade Standardization', 'प्रतवारी मानकीकरण', 'ग्रेड मानकीकरण'), action: () => setCurrentView('create-lot') },
        { label: txt('Village Collection Centers', 'गाव संकलन केंद्रे', 'गाँव संग्रह केंद्र'), action: () => setCurrentView('storage') }
      ]
    },
    {
      id: 'fpo-buyers',
      emoji: '🏢',
      title: txt('Institutional Bulk Buyers', 'संस्थात्मक घाऊक खरेदीदार', 'संस्थागत थोक खरीदार'),
      desc: txt(
        'Negotiate bulk supply agreements directly with retail supermarket chains, food processing companies, and exporters.',
        'किरकोळ सुपरमार्केट चेन्स, अन्न प्रक्रिया कंपन्या व निर्यातदारांशी थेट करार करा.',
        'सुपरमार्केट चेन, फूड प्रोसेसिंग कंपनियों और निर्यातकों के साथ सीधे थोक आपूर्ति समझौते करें।'
      ),
      badge: txt('6 Active Procurement Tenders', '६ थेट खरेदी निविदा सक्रिय', '६ सक्रिय खरीद निविदाएं'),
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      color: 'from-blue-500/10 via-blue-50/50 to-white border-blue-200 hover:border-blue-500',
      action: () => setCurrentView('find-buyers'),
      actionLabel: txt('Explore Institutional Buyers', 'खरेदीदार शोधा व करार करा', 'संस्थागत खरीदार देखें'),
      subActions: [
        { label: txt('Corporate Buyer Directory', 'कंपनी खरेदीदार यादी', 'कॉर्पोरेट खरीदार सूची'), action: () => setCurrentView('find-buyers') },
        { label: txt('Tender Bids & Offers', 'निविदा व ऑफर्स', 'निविदा बोलियाँ व ऑफ़र'), action: () => setCurrentView('my-offers') },
        { label: txt('Long-term Supply Contracts', 'दीर्घकालीन पुरवठा करार', 'दीर्घकालिक आपूर्ति अनुबंध'), action: () => setCurrentView('my-sales') }
      ]
    },
    {
      id: 'fpo-logistics',
      emoji: '🚚',
      title: txt('FPO Shared Fleet Logistics', 'संस्थेची सामायिक वाहतूक', 'FPO साझा परिवहन लॉजिस्टिक्स'),
      desc: txt(
        'Deploy 16-ton multi-axle trucks and optimize farmgate collection routes across all member villages.',
        '१६ टन मल्टि-ॲक्सल गाड्यांची व्यवस्था करा आणि सर्व सदस्य गावांतून शेत बांधावर संकलन मार्ग अनुकूल करा.',
        '१६-टन ट्रकों की व्यवस्था करें और सभी सदस्य गाँवों से खेत स्तर पर संग्रह मार्ग व्यवस्थित करें।'
      ),
      badge: txt('3 Heavy Trucks En Route', '३ अवजड वाहने मार्गावर', '३ भारी वाहन मार्ग पर'),
      badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
      color: 'from-purple-500/10 via-purple-50/50 to-white border-purple-200 hover:border-purple-500',
      action: () => setCurrentView('transport'),
      actionLabel: txt('Manage FPO Transport Fleet', 'वाहतूक ताफा व्यवस्थापन', 'FPO परिवहन फ्लीट प्रबंधित करें'),
      subActions: [
        { label: txt('Heavy Truck Marketplace', 'अवजड वाहने', 'भारी ट्रक बाज़ार'), action: () => setCurrentView('transport') },
        { label: txt('Shared Transport Pooling', 'सहभागी वाहतूक', 'साझा परिवहन'), action: () => setCurrentView('transport') },
        { label: txt('FPO Cold Chain Facility', 'शीतगृह साखळी', 'कोल्ड चेन सुविधा'), action: () => setCurrentView('storage') }
      ]
    },
    {
      id: 'fpo-finance',
      emoji: '💰',
      title: txt('Member Farmer Payouts', 'शेतकरी सभासद परतावा', 'किसान सदस्य भुगतान'),
      desc: txt(
        'Transparent digital disbursement of bulk sales proceeds to individual farmer bank accounts under APMC escrow audit.',
        'घाऊक विक्रीची रक्कम थेट शेतकरी सदस्यांच्या बँक खात्यात पारदर्शक डिजिटल पद्धतीने जमा करा.',
        'थोक बिक्री की राशि सीधे किसान सदस्यों के बैंक खातों में पारदर्शी डिजिटल प्रणाली से वितरित करें।'
      ),
      badge: txt('Zero Default Record', 'शून्य थकबाकी नोंद', 'शून्य डिफ़ॉल्ट रिकॉर्ड'),
      badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
      color: 'from-teal-500/10 via-teal-50/50 to-white border-teal-200 hover:border-teal-500',
      action: () => setCurrentView('payments'),
      actionLabel: txt('View Member Settlement Ledger', 'खातेवही व पेमेंट विवरण', 'सदस्य भुगतान बहीखाता देखें'),
      subActions: [
        { label: txt('Escrow Payout Statements', 'एस्क्रो जमा विवरण', 'एस्क्रो भुगतान विवरण'), action: () => setCurrentView('payments') },
        { label: txt('FPO Commission Ledger', 'संस्था कमिशन वही', 'FPO कमीशन लेज़र'), action: () => setCurrentView('payments') },
        { label: txt('Digital GST Invoices', 'डिजिटल जीएसटी बिले', 'डिजिटल GST इनवॉइस'), action: () => setCurrentView('my-sales') }
      ]
    },
    {
      id: 'fpo-schemes',
      emoji: '🏛️',
      title: txt('FPO Grants & Subsidies', 'शासकीय योजना व अनुदाने', 'सरकारी योजनाएं व अनुदान'),
      desc: txt(
        'Access SFAC Central Equity Matching Grant up to ₹15 Lakhs and World Bank funded SMART Maharashtra FPO infrastructure.',
        'SFAC इक्विटी मॅचिंग ग्रँट (रु. १५ लाखांपर्यंत) आणि जागतिक बँक अनुदानित SMART प्रकल्पाचा लाभ घ्या.',
        'SFAC इक्विटी ग्रांट (रु. १५ लाख तक) और विश्व बैंक समर्थित SMART परियोजना का लाभ प्राप्त करें।'
      ),
      badge: txt('SMART Project Approved', 'SMART प्रकल्प मंजूर', 'SMART परियोजना स्वीकृत'),
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
      color: 'from-rose-500/10 via-rose-50/50 to-white border-rose-200 hover:border-rose-500',
      action: () => setCurrentView('government'),
      actionLabel: txt('View FPO Schemes & Grants', 'योजना व अनुदाने तपासा', 'सरकारी योजनाएं व अनुदान देखें'),
      subActions: [
        { label: txt('SFAC Equity Grant', 'SFAC इक्विटी ग्रँट', 'SFAC इक्विटी ग्रांट'), action: () => setCurrentView('government') },
        { label: txt('Cold Storage 50% Subsidy', 'शीतगृह ५०% सबसिडी', 'शीतगृह ५०% सब्सिडी'), action: () => setCurrentView('storage') },
        { label: txt('NABARD FPO Credit Line', 'नाबार्ड कर्ज सुविधा', 'नाबार्ड ऋण सुविधा'), action: () => setCurrentView('government') }
      ]
    },
    {
      id: 'fpo-ai',
      emoji: '🤖',
      title: txt('Cluster Sowing & AI Market Intel', 'AI बाजार बुद्धिमत्ता व पेरणी सल्ला', 'AI बाज़ार विश्लेषण व बुवाई सलाह'),
      desc: txt(
        'Prevent market glut. Distribute crop sowing patterns across member acreage based on projected 6-month APMC demand.',
        'बाजार समितीच्या आगामी ६ महिन्यांच्या मागणीनुसार सदस्यांमध्ये पीक फेरपालट व पेरणी नियोजन करा.',
        'मंडी की आगामी ६ माह की मांग के अनुसार सदस्य किसानों में फसल विविधीकरण व बुवाई योजना तैयार करें।'
      ),
      badge: txt('Cluster Yield Optimized', 'क्लस्टर उत्पादन ऑप्टिमाइझ्ड', 'क्लस्टर उत्पादन अनुकूलित'),
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
      color: 'from-indigo-500/10 via-indigo-50/50 to-white border-indigo-200 hover:border-indigo-500',
      action: () => setCurrentView('ai-insights'),
      actionLabel: txt('Run Cluster Advisory Engine', 'क्लस्टर सल्लागार इंजिन', 'क्लस्टर सलाहकार इंजन चलाएँ'),
      subActions: [
        { label: txt('Where Should FPO Sell?', 'कुठे विक्री करावी?', 'कहाँ बिक्री करें?'), action: () => setCurrentView('compare-markets') },
        { label: txt('Price Forecast Radar', 'किंमत अंदाज रडार', 'मूल्य पूर्वानुमान रडार'), action: () => setCurrentView('ai-insights') },
        { label: txt('Crop Diversification Model', 'पीक विविधीकरण मॉडेल', 'फसल विविधीकरण मॉडल'), action: () => setCurrentView('ai-insights') }
      ]
    }
  ];

  const handleCreateFpoLot = (e) => {
    e.preventDefault();
    createFpoProduceRequest({
      crop: fpoLotForm.crop,
      variety: fpoLotForm.variety,
      memberCount: Number(fpoLotForm.memberCount),
      totalVolume: Number(fpoLotForm.totalVolume),
      targetPrice: Number(fpoLotForm.targetPrice),
      quality: fpoLotForm.quality,
      pickupLocation: fpoLotForm.pickupLocation,
      description: fpoLotForm.description
    });
    setAggregateModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-purple-800/40">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-800/80 text-purple-200 text-xs font-bold border border-purple-600/50">
            <Users className="w-3.5 h-3.5 text-purple-300" />
            <span>{txt('FPO Producer Hub • Producer Organization Portal', 'FPO Producer Hub • शेतकरी उत्पादक संस्था कक्ष', 'FPO Producer Hub • किसान उत्पादक संगठन कक्ष')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Sahyadri Bio-Farms FPO (सह्याद्री ॲग्रो)
          </h1>
          <p className="text-purple-200 text-xs sm:text-sm max-w-xl font-medium">
            {txt(
              'Nashik & Niphad Cluster • 284 Active Member Farmers • Ministry of Corporate Affairs CIN: U01111MH2021PTC368921',
              'नाशिक व निफाड क्लस्टर • २८४ सक्रिय शेतकरी सभासद • CIN: U01111MH2021PTC368921',
              'नासिक व निफाड़ क्लस्टर • २८४ सक्रिय किसान सदस्य • CIN: U01111MH2021PTC368921'
            )}
          </p>
        </div>

        <button
          onClick={() => setAggregateModalOpen(true)}
          className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{txt('+ Create Collective Lot', '+ नवीन लॉट एकत्र करा', '+ नया सामूहिक लॉट बनाएँ')}</span>
        </button>
      </div>

      {/* FPO KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {fpoStats.map((st, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 border border-purple-100 shadow-xs space-y-1">
            <span className="text-[11px] font-bold text-gray-500 uppercase">{st.label}</span>
            <div className="text-2xl font-black text-purple-950">{st.value}</div>
            <div className="text-xs text-purple-700 font-semibold">{st.desc}</div>
          </div>
        ))}
      </div>

      {/* Live FPO Produce Sale Requests Tracker */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-purple-200/80 shadow-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-600 animate-pulse"></span>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                {txt('🏢 Our FPO Produce Sale Requests', '🏢 आमच्या शेतमाल विक्री विनंत्या', '🏢 हमारे FPO उपज बिक्री अनुरोध')}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              {txt(
                'Live status of produce batches offered to corporate buyers and merchants',
                'संस्थेने खरेदीदारांसाठी (Corporate Buyers & Merchants) नोंदवलेल्या शेतमाल लॉट्सची सद्यस्थिती',
                'संस्था द्वारा खरीदारों के लिए प्रस्तुत कृषि उपज लॉट्स की वर्तमान स्थिति'
              )}
            </p>
          </div>

          <button
            onClick={() => setAggregateModalOpen(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{txt('+ Register New Sale Request', '+ नवीन विक्री विनंती नोंदवा', '+ नया बिक्री अनुरोध दर्ज करें')}</span>
          </button>
        </div>

        {myFpoRequests.length === 0 ? (
          <div className="p-8 text-center bg-purple-50/50 rounded-2xl border border-purple-100 space-y-2">
            <p className="text-sm font-bold text-gray-700">{txt('No active sale requests currently.', 'सध्या कोणतीही सक्रिय विक्री विनंती नाही.', 'वर्तमान में कोई सक्रिय बिक्री अनुरोध नहीं है।')}</p>
            <p className="text-xs text-gray-500">{txt("Click '+ Register New Sale Request' above to offer your collective produce to institutional buyers.", "खरेदीदारांना आपला शेतमाल ऑफर करण्यासाठी वरील '+ नवीन विक्री विनंती नोंदवा' वर क्लिक करा.", "खरीदारों को अपनी सामूहिक उपज प्रस्तुत करने के लिए ऊपर '+ नया बिक्री अनुरोध दर्ज करें' पर क्लिक करें।")}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {myFpoRequests.map((req) => {
              const isPending = req.status === 'PENDING';
              const isAccepted = req.status === 'ACCEPTED';
              const isRejected = req.status === 'REJECTED';
              const totalVal = Number(req.quantity || req.totalVolume || 0) * Number(req.expectedPrice || req.price || 0);

              return (
                <div
                  key={req.id}
                  className={`rounded-2xl p-5 border-2 transition-all space-y-4 ${
                    isAccepted
                      ? 'bg-emerald-50/40 border-emerald-300 shadow-sm'
                      : isPending
                      ? 'bg-amber-50/30 border-amber-300 shadow-sm'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-lg bg-purple-100 text-purple-900 border border-purple-200">
                          #{req.id}
                        </span>
                        <h3 className="text-base font-black text-gray-900">
                          {req.crop} {req.variety ? `• ${req.variety}` : ''}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-500 font-semibold mt-1">
                        📍 {req.pickupLocation || req.location}
                      </p>
                    </div>

                    {/* Status Badge */}
                    <div>
                      {isPending && (
                        <span className="px-3 py-1 rounded-full text-[11px] font-black bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 shadow-xs">
                          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                          <span>{txt('🟡 Request Sent', '🟡 विनंती पाठवली', '🟡 अनुरोध भेजा गया')}</span>
                        </span>
                      )}
                      {isAccepted && (
                        <span className="px-3 py-1 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5 shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{txt('🟢 Buyer Accepted Request', '🟢 खरेदीदाराने विनंती स्वीकारली', '🟢 खरीदार ने अनुरोध स्वीकार किया')}</span>
                        </span>
                      )}
                      {isRejected && (
                        <span className="px-3 py-1 rounded-full text-[11px] font-black bg-gray-200 text-gray-800 border border-gray-300">
                          {txt('🔴 Rejected', '🔴 नाकारली', '🔴 अस्वीकृत')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Price specs */}
                  <div className="grid grid-cols-3 gap-2 bg-white/90 p-3 rounded-xl border border-gray-200/80 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{txt('Total Volume', 'एकूण प्रमाण', 'कुल मात्रा')}</span>
                      <div className="font-black text-gray-900">{req.quantity} {txt('q', 'क्विंटल', 'क्विंटल')}</div>
                      <span className="text-[10px] text-purple-700 font-semibold">{req.memberCount || 42} {txt('Farmers', 'शेतकरी', 'किसान')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{txt('Price (Rate)', 'किंमत (दर)', 'मूल्य (दर)')}</span>
                      <div className="font-black text-emerald-700">₹{(req.expectedPrice || req.price)?.toLocaleString()}/q</div>
                      <span className="text-[10px] text-gray-500">₹{Math.round((req.expectedPrice || req.price || 0)/100)}/kg</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{txt('Total Value', 'एकूण मूल्य', 'कुल मूल्य')}</span>
                      <div className="font-black text-purple-950">₹{totalVal.toLocaleString()}</div>
                      <span className="text-[10px] text-gray-500">{req.quality || 'Grade A'}</span>
                    </div>
                  </div>

                  {/* Acceptance details banner */}
                  {isAccepted && (
                    <div className="bg-emerald-100/70 p-3 rounded-xl border border-emerald-300 text-xs text-emerald-950 space-y-1">
                      <div className="font-black flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>{txt('Buyer Details:', 'स्वीकारणाऱ्या खरेदीदाराची माहिती:', 'खरीदार का विवरण:')}</span>
                      </div>
                      <p className="font-bold">🏢 {req.buyerCompany || req.buyerName || 'ABC Foods Pvt Ltd'}</p>
                      <p className="text-[11px] text-emerald-800">
                        {txt('📞 Contact: ', '📞 संपर्क: ', '📞 संपर्क: ')}{req.buyerPhone || '+91 98220 54321'} • {txt('Date: ', 'तारीख: ', 'दिनांक: ')}{req.acceptedAt || (language === 'hi' ? 'आज' : language === 'mr' ? 'आज' : 'Today')}
                      </p>
                      <p className="text-[10px] text-emerald-700 font-medium">
                        {txt(
                          '✓ Confirmed with 100% Escrow security. Pickup dispatch scheduling in progress.',
                          '✓ १००% एस्क्रो हमीसह खरेदी करार पुष्टी झाली आहे. माल उचलण्याचे नियोजन सुरू आहे.',
                          '✓ १००% एस्क्रो गारंटी के साथ खरीद अनुबंध की पुष्टि। माल उठान का समय निर्धारित हो रहा है।'
                        )}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                    <span>{txt('Registered Date: ', 'नोंदणी दिनांक: ', 'पंजीकरण दिनांक: ')}{req.createdAt || (language === 'hi' ? 'हाल ही में' : language === 'mr' ? 'अलीकडेच' : 'Recently')}</span>
                    <span className="font-bold text-purple-900">{req.fpoName || 'सह्याद्री FPO'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* What do you want to do today? Action Cards */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {txt('FPO Action Center: What do you want to do today?', 'FPO कार्य केंद्र: आज तुम्हाला काय करायचे आहे?', 'FPO कार्य केंद्र: आज आप क्या करना चाहते हैं?')}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              {txt(
                'Aggregated procurement, bulk corporate tendering, member payments, and subsidized logistics.',
                'एकत्रित खरेदी, घाऊक कॉर्पोरेट निविदा, शेतकरी सभासद परतावा व सवलतीची वाहतूक.',
                'सामूहिक खरीद, थोक कॉर्पोरेट निविदा, किसान सदस्य भुगतान व रियायती परिवहन।'
              )}
            </p>
          </div>
          <span className="text-xs font-bold text-purple-900 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            {txt('6 FPO Core Modules', '६ प्रमुख FPO मॉड्यूल्स', '६ प्रमुख FPO मॉड्यूल')}
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fpoActionCards.map((card) => (
            <div
              key={card.id}
              className={`bg-gradient-to-br ${card.color} rounded-3xl p-6 border-2 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-0.5`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-gray-100 flex items-center justify-center text-2xl shrink-0">
                    {card.emoji}
                  </div>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-gray-900">{card.title}</h3>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed mt-1">{card.desc}</p>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-gray-200/60">
                <div className="flex flex-wrap gap-1.5">
                  {card.subActions.map((sub, i) => (
                    <button
                      key={i}
                      onClick={sub.action}
                      className="px-2.5 py-1.5 bg-white hover:bg-purple-50 text-gray-800 hover:text-purple-900 border border-gray-200 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={card.action}
                  className="w-full py-3 bg-purple-900 hover:bg-purple-800 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Aggregate Lot Modal */}
      {aggregateModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setAggregateModalOpen(false)}
          title={txt('Create FPO Collective Bulk Lot', 'सामूहिक शेतमाल लॉट तयार करा', 'सामूहिक कृषि उपज लॉट बनाएँ')}
        >
          <form onSubmit={handleCreateFpoLot} className="space-y-4">
            <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200 text-xs space-y-1 text-purple-950">
              <div className="font-bold">{txt('FPO Aggregation Mode:', 'FPO एकत्रीकरण मोड:', 'FPO एकत्रीकरण मोड:')}</div>
              <p>
                {txt(
                  'Aggregates produce across verified member farms into a single commercial batch for bulk institutional sales.',
                  'सर्व सदस्य शेतकऱ्यांचा माल एकत्र करून मोठ्या संस्थात्मक विक्रीसाठी व्यावसायिक लॉट तयार करा.',
                  'सभी सदस्य किसानों की उपज एकत्र कर थोक संस्थागत बिक्री के लिए व्यावसायिक लॉट तैयार करें।'
                )}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                {txt('Crop & Grade', 'शेतमाल व प्रतवारी', 'फसल व ग्रेड')}
              </label>
              <input
                type="text"
                required
                value={fpoLotForm.crop}
                onChange={(e) => setFpoLotForm({ ...fpoLotForm, crop: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {txt('Contributing Farmers', 'सहभागी शेतकरी संख्या', 'शामिल किसान संख्या')}
                </label>
                <input
                  type="number"
                  required
                  value={fpoLotForm.memberCount}
                  onChange={(e) => setFpoLotForm({ ...fpoLotForm, memberCount: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-black text-gray-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {txt('Total Volume (Quintals)', 'एकूण प्रमाण (क्विंटल)', 'कुल मात्रा (क्विंटल)')}
                </label>
                <input
                  type="number"
                  required
                  value={fpoLotForm.totalVolume}
                  onChange={(e) => setFpoLotForm({ ...fpoLotForm, totalVolume: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-black text-purple-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                {txt('FPO Reserve Price (₹/quintal)', 'किमान अपेक्षित दर (₹/क्विंटल)', 'न्यूनतम अपेक्षित दर (₹/क्विंटल)')}
              </label>
              <input
                type="number"
                required
                value={fpoLotForm.targetPrice}
                onChange={(e) => setFpoLotForm({ ...fpoLotForm, targetPrice: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-lg font-black text-emerald-700"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setAggregateModalOpen(false)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl"
              >
                {txt('Cancel', 'रद्द करा', 'रद्द करें')}
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md"
              >
                {txt('Publish Collective Lot', 'सामूहिक लॉट प्रकाशित करा', 'सामूहिक लॉट प्रकाशित करें')}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
