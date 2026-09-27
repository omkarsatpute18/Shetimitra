import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Truck,
  Users,
  Star,
  MapPin,
  Calendar,
  Clock,
  Phone,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  TrendingDown,
  Sparkles,
  IndianRupee,
  PlusCircle,
  Package,
  AlertCircle
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { ActionSubHeader } from '../components/ActionSubHeader';
import { TransportOperatorDashboardPage } from './TransportOperatorDashboardPage';

export const TransportPage = () => {
  const { 
    t, 
    language,
    role,
    transportVehicles, 
    sharedRides, 
    joinSharedRide, 
    addToast,
    profile,
    transportRequests,
    createTransportRequest,
    cancelTransportRequest
  } = useApp();

  // If authenticated as transport operator, render operator dashboard
  if (role === 'transport') {
    return <TransportOperatorDashboardPage />;
  }

  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' | 'marketplace' | 'shared'
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [bookingVehicle, setBookingVehicle] = useState(null);
  const [joiningRide, setJoiningRide] = useState(null);

  // New Transport Request Form
  const [requestForm, setRequestForm] = useState({
    pickupLocation: `${profile.village || 'दिंडोरी'}, ${profile.district || 'नाशिक'} (शेत प्लॉट नं. १४)`,
    destination: 'लासलगाव बाजार समिती (Lasalgaon APMC)',
    crop: 'कांदा (Onion)',
    weight: '२,५०० kg (२५ क्विंटल)',
    vehicleType: 'Tata 407 (१० टन)',
    requestedDate: '28 सप्टेंबर',
    requestedTime: 'सकाळी 10:00',
    offeredPrice: 8000,
    instructions: 'शेत बांधावर डांबरी रस्ता आहे. ताडपत्री आवश्यक आहे.'
  });

  // Booking modal form for vehicle marketplace
  const [bookingForm, setBookingForm] = useState({
    pickupDate: 'Tomorrow Morning (06:00 AM)',
    pickupLocation: `${profile.village || 'Dindori'}, ${profile.district || 'Nashik'}`,
    cargoQuintals: 80,
    destinationMandi: 'Lasalgaon APMC'
  });

  // Shared modal form
  const [sharedForm, setSharedForm] = useState({
    farmerName: profile.name,
    cargoQuintals: 40,
    cropName: 'Onion (कांदा)'
  });

  const handleCreateRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestForm.pickupLocation || !requestForm.destination) {
      addToast(
        txt('Please enter pickup and destination locations.', 'कृपया उचलण्याचे व पोहोचण्याचे ठिकाण टाका.', 'कृपया माल उठाने और पहुँचने का स्थान दर्ज करें।'),
        'error'
      );
      return;
    }
    createTransportRequest(requestForm);
    setIsCreateModalOpen(false);
    setActiveTab('requests');
  };

  const handleBookVehicleSubmit = (e) => {
    e.preventDefault();
    addToast(
      txt(
        `Transport booked with ${bookingVehicle.driverName} (${bookingVehicle.vehicleType})! Driver notified.`,
        `${bookingVehicle.driverName} (${bookingVehicle.vehicleType}) सह वाहतूक बुक झाली! चालकाला कळवले आहे.`,
        `${bookingVehicle.driverName} (${bookingVehicle.vehicleType}) के साथ परिवहन बुक हुआ! चालक को सूचित किया गया।`
      ),
      'success'
    );
    setBookingVehicle(null);
  };

  const handleJoinSharedSubmit = (e) => {
    e.preventDefault();
    if (Number(sharedForm.cargoQuintals) > joiningRide.availableCapacity) {
      addToast(
        txt(
          `Requested quintals exceed available space of ${joiningRide.availableCapacity}q`,
          `मागणी केलेली जागा शिल्लक ${joiningRide.availableCapacity}q क्षमतेपेक्षा जास्त आहे`,
          `अनुरोधित मात्रा उपलब्ध ${joiningRide.availableCapacity} क्विंटल से अधिक है`
        ),
        'error'
      );
      return;
    }
    joinSharedRide(joiningRide.id, sharedForm.farmerName, sharedForm.cargoQuintals);
    setJoiningRide(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Back to Action Hub Header */}
      <ActionSubHeader
        title={txt('Transport & Logistics', 'कृषी वाहतूक व लॉजिस्टिक्स', 'कृषि परिवहन व लॉजिस्टिक्स')}
        category={txt('🚚 Transport & Logistics', '🚚 वाहतूक व लॉजिस्टिक्स', '🚚 परिवहन व लॉजिस्टिक्स')}
        relatedLinks={[
          { id: 'storage', label: txt('Cold Storage & Silos', 'शीतगृह व साठवणूक', 'शीतगृह व भंडारण') },
          { id: 'my-sales', label: txt('My Sales', 'माझी विक्री', 'मेरी बिक्री') }
        ]}
      />

      {/* Main Header with Create Request Button */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            <Truck className="w-3.5 h-3.5" />
            <span>{txt('Farmgate Transport Logistics', 'शेत बांधावरून थेट कृषी वाहतूक', 'खेत से सीधी कृषि परिवहन सेवा')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            {txt('Farm Transport & Logistics', 'वाहतूक सेवा व बुकिंग', 'परिवहन सेवा व बुकिंग')}
          </h1>
          <p className="text-sm text-gray-500 max-w-xl">
            {txt(
              'Post a farmgate transport request, connect with verified drivers, or join shared truck pooling.',
              'थेट वाहतूक ऑपरेटर शोधून गाडी बुक करा किंवा चालू वाहतूक विनंत्यांचे थेट स्टेटस ट्रॅक करा.',
              'खेत से सीधे परिवहन अनुरोध भेजें, सत्यापित ऑपरेटर खोजें या साझा वाहन में बुकिंग करें।'
            )}
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-6 py-4 bg-[#16B957] hover:bg-[#139E4A] active:scale-[0.99] text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer shrink-0"
        >
          <PlusCircle className="w-5 h-5" />
          <span>{txt('Book Transport (New Request)', 'वाहतूक बुक करा (नवीन विनंती)', 'परिवहन बुक करें (नया अनुरोध)')}</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center bg-gray-100 p-1.5 rounded-2xl border border-gray-200/80 w-fit select-none">
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'requests' ? 'bg-white text-emerald-800 shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span>{txt('My Transport Requests', 'माझ्या वाहतूक विनंत्या', 'मेरे परिवहन अनुरोध')}</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-800 font-extrabold">
            {transportRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('marketplace')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'marketplace' ? 'bg-white text-emerald-800 shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {txt('Vehicle Marketplace', 'उपलब्ध वाहने', 'उपलब्ध वाहन')}
        </button>

        <button
          onClick={() => setActiveTab('shared')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'shared' ? 'bg-white text-emerald-800 shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {txt('Shared Transport Pooling', 'सहभागी वाहतूक (भाडे बचत)', 'साझा परिवहन (किराया बचत)')}
        </button>
      </div>

      {/* ========================================================
          TAB 1: FARMER'S TRANSPORT REQUESTS (LIVE LIFECYCLE)
          ======================================================== */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-gray-900">
              {txt('My Active & Past Transport Requests', 'माझ्या चालू व मागील वाहतूक विनंत्या', 'मेरे सक्रिय व पिछले परिवहन अनुरोध')}
            </h3>
            <span className="text-xs text-gray-500 font-medium">
              {txt('Operator details appear live once accepted', 'ऑपरेटरने स्वीकारताच चालकाचे संपूर्ण तपशील येथे दिसतील', 'ऑपरेटर द्वारा स्वीकार करते ही चालक का पूरा विवरण दिखाई देगा')}
            </span>
          </div>

          {transportRequests.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 space-y-3">
              <Truck className="w-12 h-12 text-gray-300 mx-auto" />
              <div className="text-base font-bold text-gray-700">
                {txt('No transport requests found', 'कोणतीही वाहतूक विनंती नाही', 'कोई परिवहन अनुरोध नहीं मिला')}
              </div>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                {txt('+ Send New Transport Request', '+ नवीन वाहतूक विनंती पाठवा', '+ नया परिवहन अनुरोध भेजें')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {transportRequests.map((req) => {
                const isPending = req.status === 'PENDING';
                const isAccepted = req.status === 'ACCEPTED';
                const isInTransit = req.status === 'IN_TRANSIT';
                const isCompleted = req.status === 'COMPLETED';
                const isCancelled = req.status === 'CANCELLED';

                return (
                  <div
                    key={req.id}
                    className={`bg-white rounded-3xl p-6 border shadow-sm space-y-5 transition-all ${
                      isAccepted
                        ? 'border-emerald-300 ring-2 ring-emerald-500/15'
                        : isInTransit
                        ? 'border-blue-300 ring-2 ring-blue-500/15'
                        : isCompleted
                        ? 'border-purple-200 bg-purple-50/20'
                        : 'border-gray-200'
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg font-bold ${
                          isAccepted ? 'bg-emerald-100 text-emerald-800' : isInTransit ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-700'
                        }`}>
                          🚚
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-gray-400 uppercase tracking-wider">{req.id}</span>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-500 font-semibold">{txt('Date: ', 'तारीख: ', 'दिनांक: ')}{req.requestedDate} ({req.requestedTime})</span>
                          </div>
                          <h4 className="text-base font-black text-gray-900">
                            {req.crop} • {req.weight}
                          </h4>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div>
                        {isPending && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                            <span>{txt('🟡 Pending — Finding Operator', '🟡 विनंती पाठवली — ऑपरेटर शोधत आहोत', '🟡 अनुरोध भेजा गया — ऑपरेटर की प्रतीक्षा')}</span>
                          </div>
                        )}
                        {isAccepted && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                            <span>{txt('🟢 Accepted — Operator Confirmed', '🟢 स्वीकारली — वाहतूक ऑपरेटर निश्चित झाला', '🟢 स्वीकार किया — ऑपरेटर निश्चित')}</span>
                          </div>
                        )}
                        {isInTransit && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-300 animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                            <span>{txt('🔵 In Transit — Vehicle on Route', '🔵 प्रवास सुरू — वाहतूक सुरू आहे', '🔵 यात्रा शुरू — वाहन मार्ग पर')}</span>
                          </div>
                        )}
                        {isCompleted && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-300">
                            <CheckCircle2 className="w-4 h-4 text-purple-600" />
                            <span>{txt('🟣 Completed', '🟣 वाहतूक पूर्ण झाली', '🟣 परिवहन पूर्ण हुआ')}</span>
                          </div>
                        )}
                        {isCancelled && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
                            <span>{txt('🔴 Cancelled', '🔴 विनंती रद्द केली', '🔴 अनुरोध रद्द किया गया')}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Locations & Budget Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                      <div className="bg-[#F8FAF9] p-3 rounded-2xl border border-gray-100 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-gray-400 block">
                          📍 {txt('Pickup', 'उचलण्याचे ठिकाण', 'माल उठाने का स्थान')}
                        </span>
                        <span className="font-bold text-gray-900">{req.pickupLocation}</span>
                      </div>

                      <div className="bg-[#F8FAF9] p-3 rounded-2xl border border-gray-100 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-gray-400 block">
                          🏁 {txt('Destination', 'पोहोचण्याचे ठिकाण', 'पहुंचने का स्थान')}
                        </span>
                        <span className="font-bold text-gray-900">{req.destination}</span>
                      </div>

                      <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200/80 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-emerald-800 block">
                          💰 {txt('Offered Freight', 'प्रस्तावित भाडे', 'प्रस्तावित किराया')}
                        </span>
                        <span className="text-lg font-black text-emerald-700">₹{Number(req.offeredPrice).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* OPERATOR DETAILS HIGHLIGHT CARD (When Accepted or In Transit or Completed) */}
                    {(isAccepted || isInTransit || isCompleted) && req.operatorName && (
                      <div className="p-4 bg-gradient-to-br from-[#E9FFF1] to-[#F4FBF7] rounded-2xl border border-emerald-200 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-emerald-900">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{txt('Operator has accepted your transport request:', 'वाहतूक ऑपरेटरने तुमची विनंती स्वीकारली आहे:', 'परिवहन ऑपरेटर ने आपका अनुरोध स्वीकार कर लिया है:')}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                          <div>
                            <span className="text-gray-500 block text-[10px] font-bold uppercase">{txt('Driver / Operator:', 'चालक / ऑपरेटर:', 'चालक / ऑपरेटर:')}</span>
                            <span className="font-black text-gray-900 text-sm">{req.operatorName}</span>
                          </div>

                          <div>
                            <span className="text-gray-500 block text-[10px] font-bold uppercase">{txt('Vehicle Details:', 'वाहन तपशील:', 'वाहन विवरण:')}</span>
                            <span className="font-black text-emerald-800">{req.vehicleNo || 'MH-15-EG-4412'}</span>
                            <span className="text-gray-600 block text-[11px]">{req.vehicleTypeAgreed || 'Tata 407 LPT'}</span>
                          </div>

                          <div>
                            <span className="text-gray-500 block text-[10px] font-bold uppercase">{txt('Contact:', 'संपर्क करा:', 'संपर्क करें:')}</span>
                            <a
                              href={`tel:${req.operatorPhone || '+919822114455'}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-700 shadow-xs transition-colors mt-0.5"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{req.operatorPhone || '+91 98221 14455'}</span>
                            </a>
                          </div>
                        </div>

                        {req.acceptedAt && (
                          <div className="text-[11px] text-emerald-800 font-semibold pt-1 border-t border-emerald-200/60">
                            {txt('Accepted At: ', 'स्वीकृती वेळ: ', 'स्वीकृति समय: ')}{req.acceptedAt} • {txt('Expected Arrival: ', 'अपेक्षित आगमन: ', 'अपेक्षित आगमन: ')}{req.requestedTime}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Pending State Banner */}
                    {isPending && (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5 text-amber-800">
                          <Clock className="w-4 h-4 text-amber-600" />
                          <span>
                            {txt(
                              'Request dispatched to local transporters. Driver details will appear once accepted.',
                              'स्थानिक नोंदणीकृत वाहतूकदारांना ही विनंती पाठवली आहे. चालक स्वीकारताच संपर्क तपशील येथे दिसतील.',
                              'स्थानीय पंजीकृत ऑपरेटरों को अनुरोध भेजा गया है। स्वीकार होते ही विवरण दिखेगा।'
                            )}
                          </span>
                        </div>
                        <button
                          onClick={() => cancelTransportRequest(req.id)}
                          className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-xl font-bold border border-red-200 transition-colors w-fit cursor-pointer"
                        >
                          {txt('Cancel Request', 'विनंती रद्द करा', 'अनुरोध रद्द करें')}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          TAB 2: VEHICLE MARKETPLACE (Pre-existing catalog)
          ======================================================== */}
      {activeTab === 'marketplace' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {transportVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    {vehicle.vehicleType}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{vehicle.rating}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-black text-gray-900">{vehicle.driverName}</h4>
                  <p className="text-xs text-gray-500 font-medium">{vehicle.vehicleNo}</p>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{txt('Capacity: ', 'क्षमता: ', 'क्षमता: ')}{vehicle.capacity} {txt('q (', 'क्विंटल (', 'क्विंटल (')}{vehicle.capacity / 10} {txt('tons)', 'टन)', 'टन)')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{txt('Route: ', 'मार्ग: ', 'मार्ग: ')}{vehicle.route}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">{txt('Est. Freight', 'अंदाजे भाडे', 'अनुमानित किराया')}</span>
                  <span className="text-xl font-black text-emerald-700">₹{vehicle.cost}</span>
                </div>
                <button
                  onClick={() => setBookingVehicle(vehicle)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  {txt('Book Directly', 'थेट बुक करा', 'सीधे बुक करें')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================
          TAB 3: SHARED TRANSPORT POOLING
          ======================================================== */}
      {activeTab === 'shared' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sharedRides.map((ride) => (
            <div
              key={ride.id}
              className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900">
                  🤝 {ride.vehicleType}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {txt('Available: ', 'शिल्लक जागा: ', 'उपलब्ध जगह: ')}{ride.availableCapacity}q
                </span>
              </div>

              <div>
                <h4 className="text-base font-black text-gray-900">{ride.routeMr || ride.route}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{txt('Date & Time: ', 'तारीख व वेळ: ', 'दिनांक व समय: ')}{ride.date}</p>
              </div>

              <div className="p-3 bg-[#F8FAF9] rounded-2xl text-xs space-y-1">
                <div className="text-gray-500 font-semibold">{txt('Farmers Joined: ', 'सहभागी शेतकरी: ', 'जुड़े हुए किसान: ')}({ride.farmersJoined}):</div>
                <div className="font-bold text-gray-800">{ride.farmerNames?.join(', ')}</div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-gray-500 font-semibold">{txt('Freight Savings: 30-40%', 'भाडे बचत: ३०-४०%', 'किराया बचत: 30-40%')}</span>
                <button
                  onClick={() => setJoiningRide(ride)}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  {txt('Join Ride', 'सहभागी व्हा', 'शामिल हों')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================
          MODAL: CREATE TRANSPORT REQUEST (FARMER)
          ======================================================== */}
      {isCreateModalOpen && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title={txt('Create Transport Request', 'वाहतूक बुक करा (नवीन विनंती)', 'परिवहन बुक करें (नया अनुरोध)')}
        >
          <form onSubmit={handleCreateRequestSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  📍 {txt('Pickup Location (Farm/Village)', 'उचलण्याचे ठिकाण (शेत/गाव)', 'माल उठाने का स्थान (खेत/गाँव)')}
                </label>
                <input
                  type="text"
                  value={requestForm.pickupLocation}
                  onChange={(e) => setRequestForm({ ...requestForm, pickupLocation: e.target.value })}
                  placeholder={txt('e.g. Dindori, Nashik (Plot 14)', 'उदा. दिंडोरी, नाशिक (प्लॉट १४)', 'उदा. दिंडोरी, नाशिक (प्लॉट १४)')}
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  🏁 {txt('Destination Mandi', 'पोहोचण्याचे ठिकाण (बाजार समिती)', 'पहुंचने की मंडी (बाजार समिति)')}
                </label>
                <input
                  type="text"
                  value={requestForm.destination}
                  onChange={(e) => setRequestForm({ ...requestForm, destination: e.target.value })}
                  placeholder={txt('e.g. Lasalgaon APMC or Pune', 'उदा. लासलगाव बाजार समिती किंवा पुणे', 'उदा. लासलगाव मंडी या पुणे')}
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  📦 {txt('Crop / Produce', 'मालाचा प्रकार', 'फसल / उपज का प्रकार')}
                </label>
                <input
                  type="text"
                  value={requestForm.crop}
                  onChange={(e) => setRequestForm({ ...requestForm, crop: e.target.value })}
                  placeholder={txt('e.g. Onion', 'उदा. कांदा (Onion)', 'उदा. प्याज (Onion)')}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  ⚖️ {txt('Weight', 'मालाचे वजन', 'उपज का वज़न')}
                </label>
                <input
                  type="text"
                  value={requestForm.weight}
                  onChange={(e) => setRequestForm({ ...requestForm, weight: e.target.value })}
                  placeholder={txt('e.g. 2,500 kg (25 Quintals)', 'उदा. २,५०० kg (२५ क्विंटल)', 'उदा. २,५०० किग्रा (२५ क्विंटल)')}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  🚛 {txt('Vehicle Type', 'आवश्यक वाहन प्रकार', 'आवश्यक वाहन प्रकार')}
                </label>
                <select
                  value={requestForm.vehicleType}
                  onChange={(e) => setRequestForm({ ...requestForm, vehicleType: e.target.value })}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                >
                  <option value="Tata 407 (१० टन)">Tata 407 (१० टन / ४०q)</option>
                  <option value="Bolero Maxi Truck (२.५ टन)">Bolero Maxi Truck (२.५ टन)</option>
                  <option value="Eicher 14ft High Deck">Eicher 14ft (१६ टन)</option>
                  <option value="Tata Ace (छोटा हत्ती)">Tata Ace छोटा हत्ती (१ टन)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  📅 {txt('Date', 'तारीख', 'दिनांक')}
                </label>
                <input
                  type="text"
                  value={requestForm.requestedDate}
                  onChange={(e) => setRequestForm({ ...requestForm, requestedDate: e.target.value })}
                  placeholder={txt('e.g. 28 September', 'उदा. 28 सप्टेंबर', 'उदा. 28 सितंबर')}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  ⏰ {txt('Time', 'वेळ', 'समय')}
                </label>
                <input
                  type="text"
                  value={requestForm.requestedTime}
                  onChange={(e) => setRequestForm({ ...requestForm, requestedTime: e.target.value })}
                  placeholder={txt('e.g. 10:00 AM', 'उदा. सकाळी 10:00', 'उदा. सुबह 10:00')}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#123B24] mb-1">
                  💰 {txt('Offered Freight / Budget (₹)', 'प्रस्तावित भाडे / बजेट (₹)', 'प्रस्तावित किराया / बजट (₹)')}
                </label>
                <input
                  type="number"
                  value={requestForm.offeredPrice}
                  onChange={(e) => setRequestForm({ ...requestForm, offeredPrice: e.target.value })}
                  placeholder="8000"
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-emerald-700 focus:border-emerald-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123B24] mb-1">
                📝 {txt('Instructions / Road Conditions', 'विशेष सूचना / रस्ता स्थिती', 'विशेष निर्देश / सड़क की स्थिति')}
              </label>
              <textarea
                value={requestForm.instructions}
                onChange={(e) => setRequestForm({ ...requestForm, instructions: e.target.value })}
                rows={2}
                placeholder={txt('e.g. Tarpaulin required, motorable farm road available.', 'उदा. ताडपत्री आवश्यक, शेत रस्त्यावर गाडी येऊ शकते.', 'उदा. तिरपाल आवश्यक, खेत तक पक्की सड़क है।')}
                className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="px-4 py-2.5 text-gray-600 font-bold text-xs rounded-xl hover:bg-gray-100"
              >
                {txt('Cancel', 'रद्द करा', 'रद्द करें')}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#16B957] hover:bg-[#139E4A] text-white font-bold text-sm rounded-xl shadow-md cursor-pointer"
              >
                {txt('Send Transport Request 🚀', 'वाहतूक विनंती पाठवा 🚀', 'परिवहन अनुरोध भेजें 🚀')}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Booking Vehicle Modal (Marketplace) */}
      {bookingVehicle && (
        <Modal
          isOpen={!!bookingVehicle}
          onClose={() => setBookingVehicle(null)}
          title={`Book Vehicle: ${bookingVehicle.driverName}`}
        >
          <form onSubmit={handleBookVehicleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Pickup Date & Time</label>
              <input
                type="text"
                value={bookingForm.pickupDate}
                onChange={(e) => setBookingForm({ ...bookingForm, pickupDate: e.target.value })}
                className="w-full p-2.5 border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Pickup Location</label>
              <input
                type="text"
                value={bookingForm.pickupLocation}
                onChange={(e) => setBookingForm({ ...bookingForm, pickupLocation: e.target.value })}
                className="w-full p-2.5 border rounded-xl text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl"
            >
              Confirm Booking (₹{bookingVehicle.cost})
            </button>
          </form>
        </Modal>
      )}

      {/* Joining Shared Ride Modal */}
      {joiningRide && (
        <Modal
          isOpen={!!joiningRide}
          onClose={() => setJoiningRide(null)}
          title={`Join Shared Transport: ${joiningRide.route}`}
        >
          <form onSubmit={handleJoinSharedSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                value={sharedForm.farmerName}
                onChange={(e) => setSharedForm({ ...sharedForm, farmerName: e.target.value })}
                className="w-full p-2.5 border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Cargo Quantity (Quintals)</label>
              <input
                type="number"
                value={sharedForm.cargoQuintals}
                onChange={(e) => setSharedForm({ ...sharedForm, cargoQuintals: e.target.value })}
                className="w-full p-2.5 border rounded-xl text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 text-white font-bold text-sm rounded-xl"
            >
              Confirm Shared Seat
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};
