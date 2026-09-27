import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Truck,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Package,
  Scale,
  IndianRupee,
  CheckCircle2,
  XCircle,
  Play,
  Check,
  AlertCircle,
  Filter,
  Sparkles,
  ArrowRight,
  TrendingUp,
  User,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const TransportOperatorDashboardPage = () => {
  const {
    language,
    profile,
    transportRequests,
    isOperatorAvailable,
    toggleOperatorAvailability,
    acceptTransportRequest,
    rejectTransportRequest,
    startTransportTrip,
    completeTransportTrip
  } = useApp();

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;
  const [activeFilter, setActiveFilter] = useState('new'); // 'all' | 'new' | 'active' | 'completed' | 'rejected'

  // Filter requests
  const newRequests = transportRequests.filter(
    r => r.status === 'PENDING' && (!r.rejectedBy || !r.rejectedBy.includes('transport'))
  );

  const myActiveTrips = transportRequests.filter(
    r => r.operatorId === 'transport' && (r.status === 'ACCEPTED' || r.status === 'IN_TRANSIT')
  );

  const completedTrips = transportRequests.filter(
    r => r.operatorId === 'transport' && r.status === 'COMPLETED'
  );

  const rejectedRequests = transportRequests.filter(
    r => r.rejectedBy && r.rejectedBy.includes('transport')
  );

  // Compute displayed list based on active filter
  const getFilteredRequests = () => {
    switch (activeFilter) {
      case 'new':
        return newRequests;
      case 'active':
        return myActiveTrips;
      case 'completed':
        return completedTrips;
      case 'rejected':
        return rejectedRequests;
      default:
        return transportRequests.filter(
          r => r.operatorId === 'transport' || (r.status === 'PENDING' && (!r.rejectedBy || !r.rejectedBy.includes('transport')))
        );
    }
  };

  const displayedRequests = getFilteredRequests();

  // Status badge helper
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>{txt('🟡 New Request (Pending)', '🟡 नवीन विनंती (प्रलंबित)', '🟡 नया अनुरोध (लंबित)')}</span>
          </span>
        );
      case 'ACCEPTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>{txt('🟢 Accepted (Ready)', '🟢 स्वीकारली (तयार)', '🟢 स्वीकार किया (तैयार)')}</span>
          </span>
        );
      case 'IN_TRANSIT':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-300">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
            <span>{txt('🔵 In Transit (On Route)', '🔵 प्रवास सुरू (मार्गावर)', '🔵 यात्रा शुरू (मार्ग पर)')}</span>
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-700" />
            <span>{txt('🟣 Completed', '🟣 पूर्ण झाली (भाडे प्राप्त)', '🟣 पूर्ण हुआ (किराया प्राप्त)')}</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-300">
            <span>{txt('🔴 Cancelled', '🔴 रद्द केली', '🔴 रद्द किया गया')}</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* ========================================================
          1. HEADER: Operator Info & Prominent Availability Toggle
          ======================================================== */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100/90 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Driver profile details */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-400 shrink-0 shadow-md">
              <img
                src={profile.avatar || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200"}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  {txt('Transport Operator Dashboard', 'वाहतूक ऑपरेटर डॅशबोर्ड', 'परिवहन ऑपरेटर डैशबोर्ड')}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  🚛 {profile.vehicleNumber || 'MH-15-EG-4412'}
                </span>
              </div>

              <div className="text-sm font-bold text-emerald-800">
                {profile.name} • {profile.businessName || (language === 'en' ? 'Shree Balaji Kisan Logistics' : language === 'hi' ? 'श्री बालाजी किसान लॉजिस्टिक्स' : 'श्री बालाजी किसान लॉजिस्टिक्स')}
              </div>

              <div className="text-xs text-gray-500 font-medium flex flex-wrap items-center gap-3 pt-0.5">
                <span className="flex items-center gap-1 text-gray-700">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{profile.phone}</span>
                </span>
                <span>•</span>
                <span>{txt('Vehicle: ', 'वाहन: ', 'वाहन: ')}{profile.vehicleNumber ? 'Tata 407 LPT' : 'Commercial Vehicle'}</span>
                <span>•</span>
                <span>{txt('Permit: All Maharashtra Agri Transport', 'परमिट: ऑल महाराष्ट्र कृषी वाहतूक', 'परमिट: ऑल महाराष्ट्र कृषि परिवहन')}</span>
              </div>
            </div>
          </div>

          {/* Prominent Availability Toggle */}
          <div className="bg-[#F8FAF9] p-4 rounded-2xl border border-emerald-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <div>
              <div className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                {txt('Availability Status', 'वाहतूक उपलब्धता', 'परिवहन उपलब्धता')}
              </div>
              <div className="text-sm font-black text-gray-900 mt-0.5 flex items-center gap-1.5">
                {isOperatorAvailable ? (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-emerald-700">{txt('🟢 Available', '🟢 उपलब्ध', '🟢 उपलब्ध')}</span>
                  </>
                ) : (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
                    <span className="text-gray-500">{txt('⚪ Unavailable', '⚪ उपलब्ध नाही', '⚪ उपलब्ध नहीं')}</span>
                  </>
                )}
              </div>
            </div>

            <button
              onClick={toggleOperatorAvailability}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer ${
                isOperatorAvailable
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
            >
              {isOperatorAvailable
                ? txt('Set Unavailable', 'उपलब्धता बंद करा', 'उपलब्धता बंद करें')
                : txt('Set Available 🟢', 'उपलब्ध व्हा 🟢', 'उपलब्ध हों 🟢')}
            </button>
          </div>
        </div>

        {/* Quick Stats Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200/80 text-center">
            <div className="text-2xl font-black text-emerald-800">{newRequests.length}</div>
            <div className="text-xs font-bold text-emerald-900">{txt('New Requests', 'नवीन विनंत्या', 'नए अनुरोध')}</div>
          </div>

          <div className="bg-blue-50/80 p-3.5 rounded-2xl border border-blue-200/80 text-center">
            <div className="text-2xl font-black text-blue-800">{myActiveTrips.length}</div>
            <div className="text-xs font-bold text-blue-900">{txt('Active Trips', 'सक्रिय फेऱ्या', 'सक्रिय फेरे')}</div>
          </div>

          <div className="bg-purple-50/80 p-3.5 rounded-2xl border border-purple-200/80 text-center">
            <div className="text-2xl font-black text-purple-800">{completedTrips.length}</div>
            <div className="text-xs font-bold text-purple-900">{txt('Completed Trips', 'पूर्ण फेऱ्या', 'पूर्ण फेरे')}</div>
          </div>

          <div className="bg-amber-50/80 p-3.5 rounded-2xl border border-amber-200/80 text-center">
            <div className="text-2xl font-black text-amber-800">
              ₹{completedTrips.reduce((sum, r) => sum + (Number(r.offeredPrice) || 0), 0).toLocaleString()}
            </div>
            <div className="text-xs font-bold text-amber-900">{txt('Total Earnings', 'एकूण जमा भाडे', 'कुल जमा किराया')}</div>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. FILTER TABS (सर्व | नवीन | स्वीकारलेल्या | पूर्ण)
          ======================================================== */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none">
        <button
          onClick={() => setActiveFilter('new')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeFilter === 'new'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>{txt('New Requests', 'नवीन विनंत्या', 'नए अनुरोध')}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-black ${activeFilter === 'new' ? 'bg-white text-emerald-800' : 'bg-emerald-100 text-emerald-800'}`}>
            {newRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('active')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeFilter === 'active'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>{txt('My Active Trips', 'माझ्या स्वीकारलेल्या फेऱ्या', 'मेरे सक्रिय फेरे')}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-black ${activeFilter === 'active' ? 'bg-white text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
            {myActiveTrips.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('completed')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeFilter === 'completed'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>{txt('Completed Trips', 'पूर्ण झालेल्या विनंत्या', 'पूर्ण हुए फेरे')}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-black ${activeFilter === 'completed' ? 'bg-white text-emerald-800' : 'bg-purple-100 text-purple-800'}`}>
            {completedTrips.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('rejected')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeFilter === 'rejected'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>{txt('Rejected', 'नाकारलेल्या विनंत्या', 'अस्वीकृत अनुरोध')}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-black ${activeFilter === 'rejected' ? 'bg-white text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
            {rejectedRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          {txt('All Requests', 'सर्व विनंत्या', 'सभी अनुरोध')}
        </button>
      </div>

      {/* ========================================================
          3. UNAVAILABLE NOTICE BANNER (When Operator is OFF)
          ======================================================== */}
      {!isOperatorAvailable && activeFilter === 'new' && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 text-amber-900 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-600" />
          <div className="flex-1">
            <span className="font-bold">{txt('You are currently marked as unavailable.', 'तुम्ही सध्या "उपलब्ध नाही" असे सेट केले आहे.', 'आप वर्तमान में "उपलब्ध नहीं" चिह्नित हैं।')}</span>
            <span className="block text-xs text-amber-800 mt-0.5">
              {txt('Turn on the availability toggle above to receive and accept new farmer transport requests.', 'नवीन वाहतूक विनंत्या स्वीकारण्यासाठी कृपया वरील टॉगल सुरू करा.', 'नए किसान परिवहन अनुरोध प्राप्त करने और स्वीकार करने के लिए ऊपर टॉगल चालू करें।')}
            </span>
          </div>
          <button
            onClick={toggleOperatorAvailability}
            className="px-3.5 py-1.5 bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs shrink-0 cursor-pointer"
          >
            {txt('Set Available Now', 'आताच उपलब्ध व्हा', 'अभी उपलब्ध हों')}
          </button>
        </div>
      )}

      {/* ========================================================
          4. REQUEST CARDS LISTING (Real Farmer Transport Requests)
          ======================================================== */}
      {displayedRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 space-y-3">
          <Truck className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-lg font-bold text-gray-800">
            {txt('No requests found in this section', 'कोणतीही विनंती उपलब्ध नाही', 'इस खंड में कोई अनुरोध नहीं मिला')}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            {activeFilter === 'new'
              ? txt('No pending farmer requests at the moment. As soon as a farmer requests transport, it will show up here.', 'सध्या कोणतीही प्रलंबित शेतकरी वाहतूक विनंती नाही. शेतकरी विनंती पाठवताच ती येथे दिसेल.', 'वर्तमान में कोई लंबित किसान अनुरोध नहीं है। जैसे ही कोई किसान परिवहन का अनुरोध करेगा, वह यहाँ दिखाई देगा।')
              : txt('No entries found under this filter.', 'या फिल्टरमध्ये कोणतीही नोंद आढळली नाही.', 'इस फ़िल्टर में कोई प्रविष्टि नहीं मिली।')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {displayedRequests.map((req) => {
            const isPending = req.status === 'PENDING';
            const isAccepted = req.status === 'ACCEPTED';
            const isInTransit = req.status === 'IN_TRANSIT';
            const isCompleted = req.status === 'COMPLETED';

            return (
              <div
                key={req.id}
                className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-md hover:shadow-lg transition-all duration-200 flex flex-col justify-between space-y-5"
              >
                {/* Card Header */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold">
                        🚜
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">
                          {req.id}
                        </span>
                        <h4 className="text-base font-black text-gray-900 leading-tight">
                          {txt('Transport Request', 'नवीन वाहतूक विनंती', 'नया परिवहन अनुरोध')}
                        </h4>
                      </div>
                    </div>
                    {renderStatusBadge(req.status)}
                  </div>

                  {/* Farmer details */}
                  <div className="bg-[#F8FAF9] p-3 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-gray-400 uppercase">
                        {txt('Farmer Name', 'शेतकरी नाव', 'किसान का नाम')}
                      </div>
                      <div className="text-sm font-black text-[#123B24]">
                        {req.farmerName}
                      </div>
                    </div>
                    <a
                      href={`tel:${req.farmerPhone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold border border-emerald-200 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{req.farmerPhone}</span>
                    </a>
                  </div>

                  {/* Locations: Pickup & Destination */}
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        📍
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold text-gray-400 uppercase">
                          {txt('Pickup Location', 'उचलण्याचे ठिकाण (Pickup)', 'माल उठाने का स्थान (Pickup)')}
                        </div>
                        <div className="font-bold text-gray-900">{req.pickupLocation}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        🏁
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold text-gray-400 uppercase">
                          {txt('Destination Mandi', 'पोहोचण्याचे ठिकाण (Destination)', 'पहुंचने की मंडी (Destination)')}
                        </div>
                        <div className="font-bold text-gray-900">{req.destination}</div>
                      </div>
                    </div>
                  </div>

                  {/* Cargo & Schedule Details */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 text-xs">
                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <span className="text-gray-400 block font-semibold text-[10px]">
                        📦 {txt('Cargo', 'शेतमाल', 'फसल/कृषि उपज')}
                      </span>
                      <span className="font-bold text-gray-900">{req.crop}</span>
                    </div>

                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <span className="text-gray-400 block font-semibold text-[10px]">
                        ⚖️ {txt('Weight', 'अंदाजे वजन', 'अनुमानित वज़न')}
                      </span>
                      <span className="font-bold text-gray-900">{req.weight}</span>
                    </div>

                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <span className="text-gray-400 block font-semibold text-[10px]">
                        📅 {txt('Date', 'तारीख', 'दिनांक')}
                      </span>
                      <span className="font-bold text-gray-900">{req.requestedDate}</span>
                    </div>

                    <div className="bg-gray-50 p-2.5 rounded-xl">
                      <span className="text-gray-400 block font-semibold text-[10px]">
                        ⏰ {txt('Time', 'वेळ', 'समय')}
                      </span>
                      <span className="font-bold text-gray-900">{req.requestedTime}</span>
                    </div>
                  </div>

                  {/* Special Instructions */}
                  {req.instructions && (
                    <div className="text-[11px] text-gray-600 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                      <span className="font-bold text-emerald-900">{txt('Note: ', 'सूचना: ', 'सूचना: ')}</span>
                      {req.instructions}
                    </div>
                  )}

                  {/* Price Tag */}
                  <div className="p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-gray-500">
                        💰 {txt('Offered Freight', 'प्रस्तावित भाडे (Offered Price)', 'प्रस्तावित किराया')}
                      </span>
                      <div className="text-xl sm:text-2xl font-black text-emerald-700">
                        ₹{Number(req.offeredPrice).toLocaleString()}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-200 shadow-2xs">
                      {txt('100% Guaranteed DBT', '१००% हमखास DBT', '१००% निश्चित DBT')}
                    </span>
                  </div>
                </div>

                {/* ========================================================
                    CARD ACTIONS (Context-aware based on request status)
                    ======================================================== */}
                <div className="pt-4 border-t border-gray-100">
                  {/* PENDING: Show [✓ स्वीकारा] and [✕ नकार द्या] */}
                  {isPending && (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => acceptTransportRequest(req.id)}
                        disabled={!isOperatorAvailable}
                        className="py-3 px-4 bg-[#16B957] hover:bg-[#139E4A] active:scale-[0.99] text-white font-bold text-sm sm:text-base rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Check className="w-5 h-5 stroke-[2.5]" />
                        <span>{txt('Accept', 'स्वीकारा', 'स्वीकारें')}</span>
                      </button>

                      <button
                        onClick={() => rejectTransportRequest(req.id)}
                        className="py-3 px-4 bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 font-bold text-sm sm:text-base rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4 text-gray-400" />
                        <span>{txt('Reject', 'नकार द्या', 'अस्वीकार करें')}</span>
                      </button>
                    </div>
                  )}

                  {/* ACCEPTED: Show "प्रवास सुरू करा 🚚" */}
                  {isAccepted && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 p-2 rounded-xl text-center">
                        ✅ {txt(
                          'You accepted this request. Farmer has been notified.',
                          `तुम्ही ही विनंती ${req.acceptedAt || ''} वाजता स्वीकारली आहे. शेतकरी वाट पाहत आहेत.`,
                          `आपने यह अनुरोध ${req.acceptedAt || ''} बजे स्वीकार किया है। किसान को सूचित कर दिया गया है।`
                        )}
                      </div>
                      <button
                        onClick={() => startTransportTrip(req.id)}
                        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-md shadow-blue-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>{txt('Start Trip', 'प्रवास सुरू करा (Start Trip)', 'यात्रा शुरू करें 🚚')}</span>
                      </button>
                    </div>
                  )}

                  {/* IN_TRANSIT: Show "प्रवास पूर्ण करा ✅" */}
                  {isInTransit && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-blue-800 bg-blue-50 p-2 rounded-xl text-center animate-pulse">
                        🔵 {txt(
                          'In transit. Mark completed upon delivery.',
                          `प्रवास सुरू आहे (${req.startedAt || ''} पासून). माल सुरक्षित पोहोचवा.`,
                          `यात्रा शुरू है (${req.startedAt || ''} से)। माल सुरक्षित मंडी पहुँचाएँ।`
                        )}
                      </div>
                      <button
                        onClick={() => completeTransportTrip(req.id)}
                        className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-md shadow-purple-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>{txt('Complete Trip', 'प्रवास पूर्ण करा (Complete Trip)', 'यात्रा पूर्ण करें ✅')}</span>
                      </button>
                    </div>
                  )}

                  {/* COMPLETED: Show success confirmation */}
                  {isCompleted && (
                    <div className="p-3 bg-purple-50 text-purple-900 rounded-xl text-xs font-bold text-center border border-purple-200 flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-purple-600" />
                      <span>
                        {txt(
                          `Delivered successfully. Payment of ₹${Number(req.offeredPrice).toLocaleString()} settled.`,
                          `वाहतूक यशस्वीरीत्या पूर्ण झाली (${req.completedAt || ''}). भाडे ₹${Number(req.offeredPrice).toLocaleString()} बँक खात्यात जमा.`,
                          `परिवहन सफलतापूर्वक पूर्ण हुआ (${req.completedAt || ''})। किराया ₹${Number(req.offeredPrice).toLocaleString()} बैंक खाते में जमा।`
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
