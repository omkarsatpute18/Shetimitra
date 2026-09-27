import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';
import {
  initialCrops,
  initialMarketPrices,
  initialBuyers,
  initialLots,
  initialOffers,
  initialSales,
  transportVehicles,
  sharedTransports,
  initialTransportRequests,
  storageFacilities,
  initialGrievances,
  governmentSchemes,
  userProfile,
  roleProfiles
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Language state
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('shetimitra_lang') || 'en';
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('shetimitra_lang', lang);
    try {
      document.documentElement.lang = lang;
    } catch (e) {}
    addToast(
      lang === 'mr' ? 'भाषा मराठीत बदलली आहे' : lang === 'hi' ? 'भाषा हिन्दी में बदली गई है' : 'Language changed to English',
      'info'
    );
  };

  useEffect(() => {
    try {
      document.documentElement.lang = language || 'en';
    } catch (e) {}
  }, [language]);

  const t = (key) => {
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    if (language === 'hi' && translations.hi && translations.hi[key]) {
      return translations.hi[key];
    }
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }
    return key;
  };

  // Auth & Role
  const [role, setRoleState] = useState(() => {
    return localStorage.getItem('shetimitra_role') || 'farmer';
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('shetimitra_auth') === 'true';
  });
  const [currentView, setCurrentView] = useState(() => {
    const isAuth = localStorage.getItem('shetimitra_auth') === 'true';
    return isAuth ? 'dashboard' : 'landing';
  });

  // Buyer active tab state (browse-lots, post-req, make-offer, my-purchases, payments)
  const [buyerActiveTab, setBuyerActiveTab] = useState('browse-lots');

  // Full mode toggle (zen / wide view)
  const [fullMode, setFullMode] = useState(false);
  const toggleFullMode = () => {
    setFullMode(prev => {
      const next = !prev;
      addToast(next ? 'फुल मोड सुरू केला (Full Mode Activated)' : 'फुल मोड बंद केला (Standard Mode)', 'info');
      return next;
    });
  };

  const setRole = (newRole) => {
    setRoleState(newRole);
    localStorage.setItem('shetimitra_role', newRole);
  };

  const loginAs = (demoRole) => {
    setRole(demoRole);
    setIsAuthenticated(true);
    localStorage.setItem('shetimitra_auth', 'true');
    setCurrentView('dashboard');
    const selectedProfile = roleProfiles[demoRole] || roleProfiles.farmer;
    setProfile(selectedProfile);
    localStorage.setItem('shetimitra_profile', JSON.stringify(selectedProfile));

    const roleNames = {
      farmer: 'Farmer Ramesh Tukaram Patil',
      buyer: 'Buyer Anand Rathi (ABC Foods)',
      fpo: 'Dr. Vinay Deshmukh (Sahyadri FPO)',
      transport: 'Transport Operator Shankar Shinde (Balaji Logistics)'
    };
    addToast(`Logged in as ${roleNames[demoRole] || demoRole}`, 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('shetimitra_auth', 'false');
    setCurrentView('landing');
    addToast('Logged out successfully', 'info');
  };

  // Persisted Crops
  const [crops, setCrops] = useState(() => {
    const saved = localStorage.getItem('shetimitra_crops');
    return saved ? JSON.parse(saved) : initialCrops;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_crops', JSON.stringify(crops));
  }, [crops]);

  const addCrop = (newCrop) => {
    const cropWithId = {
      ...newCrop,
      id: `crop-${Date.now()}`,
      image: newCrop.image || "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&auto=format&fit=crop&q=80"
    };
    setCrops([cropWithId, ...crops]);
    addToast(`Added crop: ${newCrop.name}`, 'success');
  };

  const updateCrop = (updatedCrop) => {
    setCrops(crops.map(c => c.id === updatedCrop.id ? updatedCrop : c));
    addToast(`Updated crop: ${updatedCrop.name}`, 'success');
  };

  const deleteCrop = (cropId) => {
    setCrops(crops.filter(c => c.id !== cropId));
    addToast('Crop removed', 'info');
  };

  // Persisted Lots
  const [lots, setLots] = useState(() => {
    const saved = localStorage.getItem('shetimitra_lots');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure initial FPO request is present if not already in parsed
        const hasFpo = parsed.some(l => l.requesterType === 'FPO' || l.id?.startsWith('FPO-'));
        if (!hasFpo) {
          const initialFpo = initialLots.find(l => l.requesterType === 'FPO');
          if (initialFpo) {
            const merged = [initialFpo, ...parsed];
            localStorage.setItem('shetimitra_lots', JSON.stringify(merged));
            return merged;
          }
        }
        return parsed;
      } catch (e) {
        return initialLots;
      }
    }
    return initialLots;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_lots', JSON.stringify(lots));
  }, [lots]);

  // Persisted Offers
  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem('shetimitra_offers');
    return saved ? JSON.parse(saved) : initialOffers;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_offers', JSON.stringify(offers));
  }, [offers]);

  // Persisted Sales
  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('shetimitra_sales');
    return saved ? JSON.parse(saved) : initialSales;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_sales', JSON.stringify(sales));
  }, [sales]);

  // Create Lot Flow + Auto-generate simulated offer for realism
  const createLot = (lotData) => {
    const lotId = role === 'fpo' ? `FPO-${Math.floor(1000 + Math.random() * 9000)}` : `SM-${Math.floor(1000 + Math.random() * 9000)}`;
    const isFpo = role === 'fpo';
    const newLot = {
      ...lotData,
      id: lotId,
      requestId: lotId,
      requesterId: isFpo ? (profile.fpoRegNo || 'FPO-1') : (profile.phone || 'FARMER-1'),
      requesterType: isFpo ? 'FPO' : 'FARMER',
      fpoName: isFpo ? (profile.businessName || profile.name || 'सह्याद्री बायो-फार्म्स FPO') : undefined,
      farmerName: !isFpo ? (profile.name || 'रमेश तुकाराम पाटील') : undefined,
      status: isFpo ? 'PENDING' : 'Active',
      createdAt: new Date().toISOString().split('T')[0],
      photosCount: lotData.photos ? lotData.photos.length : 1,
      offersCount: isFpo ? 0 : 1
    };
    const updatedLots = [newLot, ...lots];
    setLots(updatedLots);
    localStorage.setItem('shetimitra_lots', JSON.stringify(updatedLots));

    if (isFpo) {
      addToast(`FPO सामूहिक शेतमाल लॉट #${lotId} खरेदीदारांसाठी प्रसिद्ध करण्यात आला आहे!`, 'success');
      return lotId;
    }

    // Auto generate a simulated offer from an interested verified buyer for farmer lots
    const matchingBuyer = initialBuyers.find(b => b.cropRequirement.toLowerCase() === lotData.crop.toLowerCase()) || initialBuyers[0];
    const generatedOfferPrice = Math.round(lotData.expectedPrice * 1.03); // slightly higher or close
    const simulatedOffer = {
      id: `off-${Date.now()}`,
      lotId: lotId,
      crop: lotData.crop,
      quantity: Number(lotData.quantity),
      buyerName: matchingBuyer.name,
      buyerRating: matchingBuyer.rating,
      buyerLocation: matchingBuyer.location,
      offerPrice: generatedOfferPrice,
      totalAmount: generatedOfferPrice * Number(lotData.quantity),
      transportTerms: "Farmgate pickup arranged by Buyer (Free transport)",
      paymentTerms: "100% Escrow secured bank transfer",
      status: "pending",
      receivedAt: "Just now",
      notes: "High quality grade inspected. Ready to dispatch truck upon acceptance."
    };

    setOffers([simulatedOffer, ...offers]);
    addToast(`Lot #${lotId} published successfully! An instant offer was received.`, 'success');
    return lotId;
  };

  // Dedicated FPO Produce Sale Request creation
  const createFpoProduceRequest = (reqData) => {
    const reqId = `FPO-${Math.floor(1000 + Math.random() * 9000)}`;
    const cropName = reqData.crop || 'Onion';
    const targetQty = Number(reqData.quantity || reqData.totalVolume || 100);
    const pricePerQ = Number(reqData.expectedPrice || reqData.targetPrice || 3000);
    const memberCount = Number(reqData.memberCount || 42);

    const newFpoReq = {
      id: reqId,
      requestId: reqId,
      requesterId: profile.fpoRegNo || 'U01409MH2020PTC339102',
      requesterType: 'FPO',
      fpoName: profile.businessName || 'सह्याद्री बायो-फार्म्स शेतकरी उत्पादक कंपनी (Sahyadri Bio-Farms FPO)',
      fpoRegNo: profile.fpoRegNo || 'U01409MH2020PTC339102',
      crop: cropName,
      cropMr: cropName.includes('Onion') || cropName.includes('कांदा') ? 'कांदा' : cropName.includes('Tomato') || cropName.includes('टोमॅटो') ? 'टोमॅटो' : cropName,
      cropHi: cropName.includes('Onion') ? 'प्याज' : cropName.includes('Tomato') ? 'टमाटर' : cropName,
      variety: reqData.variety || 'Bhima Super (Export Red)',
      quantity: targetQty,
      memberCount: memberCount,
      quality: reqData.quality || 'Grade A Export',
      expectedPrice: pricePerQ,
      price: pricePerQ,
      pickupLocation: reqData.pickupLocation || `${profile.aggregationCenter || 'FPO Hub'}, ${profile.village || 'Mohol'}, ${profile.district || 'Solapur'}`,
      location: reqData.location || `${profile.district || 'Solapur'} Hub`,
      description: reqData.description || `${memberCount} शेतकरी सदस्यांचा एकत्रित काढलेला उच्च दर्जाचा शेतमाल (FPO Collective Bulk Lot).`,
      status: 'PENDING',
      createdAt: new Date().toISOString().split('T')[0],
      photosCount: 2,
      offersCount: 0,
      buyerName: null,
      buyerCompany: null,
      buyerPhone: null,
      acceptedAt: null,
      rejectedAt: null
    };

    const updatedLots = [newFpoReq, ...lots];
    setLots(updatedLots);
    localStorage.setItem('shetimitra_lots', JSON.stringify(updatedLots));
    addToast(`FPO सामूहिक विक्री विनंती #${reqId} यशस्वीरित्या नोंदवली गेली!`, 'success');
    return reqId;
  };

  // Buyer accepts FPO produce request
  const acceptFpoProduceRequest = (requestId, buyerDetails = {}) => {
    const target = lots.find(l => l.id === requestId || l.requestId === requestId);
    if (!target) {
      addToast('विनंती सापडली नाही', 'error');
      return false;
    }
    if (target.status !== 'PENDING') {
      addToast(`ही विनंती आधीच ${target.status} आहे`, 'warning');
      return false;
    }

    const buyerName = buyerDetails.name || profile.name || 'Anand Rathi';
    const buyerCompany = buyerDetails.company || profile.businessName || 'ABC Foods Pvt Ltd';
    const buyerPhone = buyerDetails.phone || profile.phone || '+91 98220 54321';
    const nowStr = new Date().toISOString().split('T')[0];

    const updatedLots = lots.map(l => {
      if (l.id === requestId || l.requestId === requestId) {
        return {
          ...l,
          status: 'ACCEPTED',
          buyerName: buyerName,
          buyerCompany: buyerCompany,
          buyerPhone: buyerPhone,
          acceptedAt: nowStr
        };
      }
      return l;
    });
    setLots(updatedLots);
    localStorage.setItem('shetimitra_lots', JSON.stringify(updatedLots));

    // Also record purchase entry in sales for buyer
    const unitPrice = Number(target.expectedPrice || target.price || 0);
    const qty = Number(target.quantity || 0);
    const newSale = {
      id: `sale-${Math.floor(1000 + Math.random() * 9000)}`,
      lotId: target.id,
      crop: target.crop,
      sellerName: target.fpoName || 'सह्याद्री बायो-फार्म्स FPO',
      buyerName: buyerCompany,
      quantity: qty,
      pricePerQuintal: unitPrice,
      totalAmount: unitPrice * qty,
      date: nowStr,
      status: 'confirmed',
      paymentStatus: 'Escrow Secured (Ready to Dispatch)',
      invoiceNo: `INV-FPO-${Math.floor(1000 + Math.random() * 9000)}`,
      pickupDate: 'Scheduled in 24 hrs'
    };
    setSales([newSale, ...sales]);

    addToast(`FPO विनंती #${requestId} स्वीकारली! खरेदी करार पुष्टी झाली.`, 'success');
    return true;
  };

  // Buyer rejects FPO produce request
  const rejectFpoProduceRequest = (requestId, reason = '') => {
    const target = lots.find(l => l.id === requestId || l.requestId === requestId);
    if (!target) return false;
    const nowStr = new Date().toISOString().split('T')[0];

    const updatedLots = lots.map(l => {
      if (l.id === requestId || l.requestId === requestId) {
        return {
          ...l,
          status: 'REJECTED',
          rejectionReason: reason || 'Buyer specifications mismatch',
          rejectedAt: nowStr
        };
      }
      return l;
    });
    setLots(updatedLots);
    localStorage.setItem('shetimitra_lots', JSON.stringify(updatedLots));
    addToast(`FPO विनंती #${requestId} नाकारली गेली.`, 'info');
    return true;
  };

  const acceptOffer = (offerId) => {
    const offer = offers.find(o => o.id === offerId);
    if (!offer) return;

    // Update offer status
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'accepted' } : o));

    // Create corresponding sale
    const newSale = {
      id: `sale-${Math.floor(1000 + Math.random() * 9000)}`,
      lotId: offer.lotId,
      crop: offer.crop,
      buyerName: offer.buyerName,
      quantity: offer.quantity,
      pricePerQuintal: offer.offerPrice,
      totalAmount: offer.totalAmount,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      paymentStatus: 'Payment Pending via Escrow',
      invoiceNo: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      pickupDate: 'Scheduled in 24 hrs'
    };
    setSales([newSale, ...sales]);

    // Update lot status
    setLots(lots.map(l => l.id === offer.lotId ? { ...l, status: 'Deal Closed' } : l));

    addToast(`Offer from ${offer.buyerName} accepted! Created Sale #${newSale.id}`, 'success');
  };

  const rejectOffer = (offerId) => {
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'rejected' } : o));
    addToast('Offer rejected', 'info');
  };

  const counterOffer = (offerId, counterPrice, message) => {
    setOffers(offers.map(o => {
      if (o.id === offerId) {
        return {
          ...o,
          status: 'countered',
          counterPrice: Number(counterPrice),
          totalAmount: Number(counterPrice) * o.quantity,
          counterMessage: message
        };
      }
      return o;
    }));
    addToast(`Counter offer of ₹${counterPrice}/q sent to buyer!`, 'success');
  };

  // Buyer Specific Functions
  const makeBuyerOffer = (lotId, offerData) => {
    const lot = lots.find(l => l.id === lotId) || { crop: offerData.crop || 'Crop', quantity: offerData.quantity || 100 };
    const offerPrice = Number(offerData.offerPrice);
    const quantity = Number(lot.quantity || offerData.quantity || 100);
    const newOffer = {
      id: `off-${Date.now()}`,
      lotId: lotId,
      crop: lot.crop,
      quantity: quantity,
      buyerName: offerData.buyerName || "ABC Foods Pvt Ltd",
      buyerRating: 4.9,
      buyerLocation: "Nashik / Navi Mumbai",
      offerPrice: offerPrice,
      totalAmount: offerPrice * quantity,
      transportTerms: offerData.transportTerms || "Farmgate pickup arranged by Buyer (Free transport)",
      paymentTerms: offerData.paymentTerms || "100% Escrow secured bank transfer within 24h",
      status: "pending",
      receivedAt: "Just now",
      notes: offerData.notes || "Official procurement offer submitted via Buyer Portal."
    };

    setOffers([newOffer, ...offers]);
    setLots(lots.map(l => l.id === lotId ? { ...l, offersCount: (l.offersCount || 0) + 1 } : l));
    addToast(`Offer of ₹${offerPrice.toLocaleString()}/q sent to farmer for Lot #${lotId}!`, 'success');
    return newOffer.id;
  };

  // Buyer Requirements
  const initialBuyerRequirements = [
    {
      id: "req-1",
      crop: "Onion",
      variety: "Export Red / Bhima Super",
      quantity: 500,
      priceMin: 3100,
      priceMax: 3450,
      location: "Nashik, Ahmednagar",
      paymentTerms: "100% Escrow Bank Transfer within 24h",
      status: "Active",
      datePosted: "2026-09-20"
    },
    {
      id: "req-2",
      crop: "Tomato",
      variety: "Abhinav 1505 Firm",
      quantity: 200,
      priceMin: 2400,
      priceMax: 2700,
      location: "Pune, Junnar",
      paymentTerms: "50% Farmgate Advance, 50% Unloading",
      status: "Active",
      datePosted: "2026-09-21"
    }
  ];

  const [buyerRequirements, setBuyerRequirements] = useState(() => {
    const saved = localStorage.getItem('shetimitra_buyer_requirements');
    return saved ? JSON.parse(saved) : initialBuyerRequirements;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_buyer_requirements', JSON.stringify(buyerRequirements));
  }, [buyerRequirements]);

  const postBuyerRequirement = (reqData) => {
    const newReq = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: 'Active',
      datePosted: new Date().toISOString().split('T')[0]
    };
    setBuyerRequirements([newReq, ...buyerRequirements]);
    addToast(`Procurement requirement for ${reqData.quantity}q ${reqData.crop} published!`, 'success');
  };

  // Escrow balance
  const [escrowBalance, setEscrowBalance] = useState(() => {
    const saved = localStorage.getItem('shetimitra_escrow_balance');
    return saved ? Number(saved) : 4250000;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_escrow_balance', escrowBalance.toString());
  }, [escrowBalance]);

  const depositEscrow = (amount) => {
    const addAmt = Number(amount);
    setEscrowBalance(prev => prev + addAmt);
    addToast(`₹${addAmt.toLocaleString()} successfully deposited into ShetiMitra Escrow!`, 'success');
  };

  const releaseEscrow = (saleId) => {
    const sale = sales.find(s => s.id === saleId);
    if (!sale) return;
    setSales(sales.map(s => s.id === saleId ? { ...s, paymentStatus: 'Paid via Escrow (Settled)' } : s));
    addToast(`Escrow payment of ₹${sale.totalAmount.toLocaleString()} released to ${sale.buyerName || 'Farmer'}!`, 'success');
  };

  // Grievances
  const [grievances, setGrievances] = useState(() => {
    const saved = localStorage.getItem('shetimitra_grievances');
    return saved ? JSON.parse(saved) : initialGrievances;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_grievances', JSON.stringify(grievances));
  }, [grievances]);

  const submitGrievance = (grievanceData) => {
    const newGrievance = {
      ...grievanceData,
      id: `GRV-${Math.floor(400 + Math.random() * 200)}`,
      status: 'Submitted',
      officerAssigned: 'Assigned to APMC Grievance Officer',
      dateSubmitted: new Date().toISOString().split('T')[0]
    };
    setGrievances([newGrievance, ...grievances]);
    addToast('Grievance filed successfully. APMC tracking number generated.', 'success');
  };

  // Transport & Shared
  const [sharedRides, setSharedRides] = useState(sharedTransports);
  const joinSharedRide = (rideId, farmerName, cargoQuintal) => {
    setSharedRides(sharedRides.map(r => {
      if (r.id === rideId) {
        return {
          ...r,
          farmersJoined: r.farmersJoined + 1,
          occupiedCapacity: r.occupiedCapacity + Number(cargoQuintal),
          availableCapacity: Math.max(0, r.availableCapacity - Number(cargoQuintal)),
          farmerNames: [...r.farmerNames, farmerName || 'You (Ramesh Patil)']
        };
      }
      return r;
    }));
    addToast(`Successfully joined shared transport! Saved freight costs.`, 'success');
  };

  // Real-time Transport Requests Workflow (Persisted in localStorage)
  const [transportRequests, setTransportRequests] = useState(() => {
    const saved = localStorage.getItem('shetimitra_transport_requests');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        // fallback
      }
    }
    return initialTransportRequests;
  });

  useEffect(() => {
    localStorage.setItem('shetimitra_transport_requests', JSON.stringify(transportRequests));
  }, [transportRequests]);

  // Operator Availability Status (Toggle: 🟢 उपलब्ध / ⚪ उपलब्ध नाही)
  const [isOperatorAvailable, setIsOperatorAvailable] = useState(() => {
    const saved = localStorage.getItem('shetimitra_operator_available');
    return saved !== null ? saved === 'true' : true;
  });

  const toggleOperatorAvailability = () => {
    setIsOperatorAvailable(prev => {
      const next = !prev;
      localStorage.setItem('shetimitra_operator_available', String(next));
      addToast(
        next ? '🟢 वाहतूक उपलब्ध (Available) — नवीन विनंत्या दिसतील' : '⚪ वाहतूक उपलब्ध नाही (Unavailable) — नवीन विनंत्या बंद केल्या',
        next ? 'success' : 'info'
      );
      return next;
    });
  };

  // Farmer creates a real transport request
  const createTransportRequest = (data) => {
    const reqId = `TR-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRequest = {
      id: reqId,
      farmerId: 'farmer-1',
      farmerName: profile.name || 'रमेश तुकाराम पाटील (Ramesh Patil)',
      farmerPhone: profile.phone || '+91 98220 76543',
      pickupLocation: data.pickupLocation || `${profile.village || 'दिंडोरी'}, ${profile.district || 'नाशिक'}`,
      destination: data.destination || 'लासलगाव APMC',
      crop: data.crop || 'कांदा (Onion)',
      weight: data.weight || '२,५०० kg',
      vehicleType: data.vehicleType || 'Tata 407 (१० टन)',
      requestedDate: data.requestedDate || '28 सप्टेंबर',
      requestedTime: data.requestedTime || 'सकाळी 10:00',
      offeredPrice: Number(data.offeredPrice) || 6000,
      instructions: data.instructions || 'शेत रस्त्यावर गाडी येऊ शकते. ताडपत्री आवश्यक.',
      status: 'PENDING',
      rejectedBy: [],
      operatorId: null,
      operatorName: null,
      operatorPhone: null,
      vehicleNo: null,
      vehicleTypeAgreed: null,
      createdAt: new Date().toISOString(),
      acceptedAt: null,
      startedAt: null,
      completedAt: null
    };

    setTransportRequests(prev => [newRequest, ...prev]);
    addToast(`वाहतूक विनंती (${reqId}) पाठवली! उपलब्ध ऑपरेटर शोधत आहोत.`, 'success');
    return newRequest;
  };

  // Operator accepts a request (Strict Concurrency Validation)
  const acceptTransportRequest = (requestId) => {
    const target = transportRequests.find(r => r.id === requestId);
    if (!target) {
      addToast('विनंती आढळली नाही.', 'error');
      return false;
    }
    if (target.status !== 'PENDING') {
      addToast('⚠️ ही वाहतूक विनंती आधीच दुसऱ्या ऑपरेटरने स्वीकारली आहे.', 'error');
      return false;
    }

    const acceptedTimeStr = new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    setTransportRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'ACCEPTED',
          operatorId: 'transport',
          operatorName: profile.name || 'शंकर महादेव शिंदे',
          operatorPhone: profile.phone || '+91 98221 14455',
          vehicleNo: profile.vehicleNumber || 'MH-15-EG-4412 (Tata 407)',
          vehicleTypeAgreed: 'Tata 407 (४० क्विंटल क्षमता)',
          acceptedAt: acceptedTimeStr
        };
      }
      return r;
    }));

    addToast(`✅ वाहतूक विनंती (${requestId}) स्वीकारली! शेतकरी बांधवांना तत्काळ सूचित केले आहे.`, 'success');
    return true;
  };

  // Operator rejects a request (does not delete for other operators)
  const rejectTransportRequest = (requestId) => {
    setTransportRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        const rejected = r.rejectedBy || [];
        return {
          ...r,
          rejectedBy: [...rejected, 'transport']
        };
      }
      return r;
    }));
    addToast(`विनंती (${requestId}) नाकारली. ती इतर उपलब्ध ऑपरेटरसाठी खुली राहील.`, 'info');
  };

  // Operator starts trip: ACCEPTED -> IN_TRANSIT
  const startTransportTrip = (requestId) => {
    const target = transportRequests.find(r => r.id === requestId);
    if (!target || target.status !== 'ACCEPTED') {
      addToast('अवैध स्थिती: प्रवास सुरू करण्यासाठी विनंती आधी स्वीकारलेली हवी.', 'error');
      return false;
    }

    const startTimeStr = new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    setTransportRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'IN_TRANSIT',
          startedAt: startTimeStr
        };
      }
      return r;
    }));

    addToast(`🚚 प्रवास सुरू झाला! शेतकरी रमेश पाटील आता थेट गाडी ट्रॅक करत आहेत.`, 'success');
    return true;
  };

  // Operator completes trip: IN_TRANSIT -> COMPLETED
  const completeTransportTrip = (requestId) => {
    const target = transportRequests.find(r => r.id === requestId);
    if (!target || target.status !== 'IN_TRANSIT') {
      addToast('अवैध स्थिती: प्रवास पूर्ण करण्यासाठी आधी प्रवास सुरू झालेला हवा.', 'error');
      return false;
    }

    const completeTimeStr = new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    setTransportRequests(prev => prev.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'COMPLETED',
          completedAt: completeTimeStr
        };
      }
      return r;
    }));

    addToast(`🎉 वाहतूक यशस्वीरीत्या पूर्ण झाली! शेतमाल बाजारात पोहोचला. भाडे खात्यात जमा.`, 'success');
    return true;
  };

  // Farmer cancels pending request
  const cancelTransportRequest = (requestId) => {
    setTransportRequests(prev => prev.map(r => {
      if (r.id === requestId && r.status === 'PENDING') {
        return {
          ...r,
          status: 'CANCELLED'
        };
      }
      return r;
    }));
    addToast(`वाहतूक विनंती (${requestId}) रद्द केली.`, 'info');
  };

  // Storage bookings
  const [storages, setStorages] = useState(storageFacilities);
  const bookStorage = (storageId, quantityMT, durationDays) => {
    setStorages(storages.map(s => {
      if (s.id === storageId) {
        return {
          ...s,
          availableSpace: Math.max(0, s.availableSpace - Number(quantityMT))
        };
      }
      return s;
    }));
    addToast(`Storage space of ${quantityMT} MT reserved successfully!`, 'success');
  };

  // Profile
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('shetimitra_profile');
    const currentRole = localStorage.getItem('shetimitra_role') || 'farmer';
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.role === currentRole) return parsed;
      } catch (err) {
        // fallback
      }
    }
    return roleProfiles[currentRole] || roleProfiles.farmer;
  });

  const updateProfile = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem('shetimitra_profile', JSON.stringify(newProfile));
    addToast('Profile details updated successfully', 'success');
  };

  // Compare markets preselection helper
  const [comparisonParams, setComparisonParams] = useState({
    crop: 'Onion',
    quantity: 100,
    farmerLocation: 'Dindori, Nashik'
  });

  const startComparisonForCrop = (cropName, quantity = 100) => {
    setComparisonParams({
      crop: cropName,
      quantity: quantity,
      farmerLocation: profile.village + ', ' + profile.district
    });
    setCurrentView('compare-markets');
  };

  // Toast System
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      t,
      role,
      setRole,
      isAuthenticated,
      loginAs,
      logout,
      currentView,
      setCurrentView,
      fullMode,
      toggleFullMode,
      buyerActiveTab,
      setBuyerActiveTab,
      crops,
      addCrop,
      updateCrop,
      deleteCrop,
      marketPrices: initialMarketPrices,
      buyers: initialBuyers,
      lots,
      createLot,
      createFpoProduceRequest,
      acceptFpoProduceRequest,
      rejectFpoProduceRequest,
      offers,
      acceptOffer,
      rejectOffer,
      counterOffer,
      makeBuyerOffer,
      buyerRequirements,
      postBuyerRequirement,
      escrowBalance,
      depositEscrow,
      releaseEscrow,
      sales,
      transportVehicles,
      sharedRides,
      joinSharedRide,
      transportRequests,
      isOperatorAvailable,
      toggleOperatorAvailability,
      createTransportRequest,
      acceptTransportRequest,
      rejectTransportRequest,
      startTransportTrip,
      completeTransportTrip,
      cancelTransportRequest,
      storages,
      bookStorage,
      grievances,
      submitGrievance,
      governmentSchemes,
      profile,
      updateProfile,
      comparisonParams,
      setComparisonParams,
      startComparisonForCrop,
      toasts,
      addToast,
      removeToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
