import { markets } from '@/data/markets';
import { buyers } from '@/data/buyers';
import { warehouses } from '@/data/warehouses';
import { fpos } from '@/data/fpos';
import { crops } from '@/data/crops';
import { transportProviders } from '@/data/transportProviders';
import type { DemandForecast, OptimizedRouteResult } from '@/types';

function delay<T>(value: T): Promise<T> {
  const ms = 20 + Math.random() * 80;
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const TRANSPORT_RATE = 0.85;
const DISCLAIMER =
  'ShetiMitra Demo Assistant - sample market data only. For critical decisions, consult official sources.';

interface AskContext {
  farmerId?: string;
  cropId?: string;
  quantityKg?: number;
}

interface OptionItem {
  rank: number;
  name: string;
  price: number;
  unit: string;
  distanceKm: number;
  transportCost: number;
  net: number;
  reason: string;
}

interface AskResponse {
  disclaimer: typeof DISCLAIMER;
  summary: string;
  options: OptionItem[];
}

function calcNet(pricePerUnit: number, qtyKg: number, distKm: number): { net: number; tc: number } {
  const gross = pricePerUnit * qtyKg;
  const tc = Math.round(distKm * qtyKg * TRANSPORT_RATE);
  return { net: gross - tc, tc };
}

function getOnionMarketOptions(qtyKg: number): OptionItem[] {
  const onionMarkets = [...markets].sort((a, b) => b.modalPrice - a.modalPrice).slice(0, 3);
  return onionMarkets.map((m, i) => {
    const { net, tc } = calcNet(m.modalPrice / 100, qtyKg, m.distanceFromDemoFarmer);
    return {
      rank: i + 1,
      name: m.name,
      price: m.modalPrice,
      unit: 'quintal',
      distanceKm: m.distanceFromDemoFarmer,
      transportCost: tc,
      net,
      reason: `${m.marketType} mandi with ${m.demandLevel} demand and ${m.arrivalsToday}q arrivals today`,
    };
  });
}

function getBuyerOptions(qtyKg: number, cropId?: string): OptionItem[] {
  let filtered = [...buyers];
  if (cropId) filtered = filtered.filter((b) => b.cropsRequired.includes(cropId));
  const top = filtered.slice(0, 3);
  const crop = crops.find((c) => c.id === (cropId ?? 'C1')) ?? crops[0];
  const basePrice = crop.sampleMsp / 100;
  return top.map((b, i) => {
    const price = basePrice * (1 + (i + 1) * 0.02);
    const dist = 20 + i * 35;
    const { net, tc } = calcNet(price, qtyKg, dist);
    return {
      rank: i + 1,
      name: b.companyName,
      price: Math.round(price * 100),
      unit: 'quintal',
      distanceKm: dist,
      transportCost: tc,
      net: Math.round(net),
      reason: `${b.verificationStatus} verified buyer, ${b.pastTransactions} past deals, rating ${((b.rating.payment + b.rating.communication) / 2).toFixed(1)}/5`,
    };
  });
}

function getStorageOptions(qtyKg: number): OptionItem[] {
  const sorted = [...warehouses]
    .sort((a, b) => a.distanceFromDemoFarmer - b.distanceFromDemoFarmer)
    .slice(0, 3);
  const qtyMT = qtyKg / 1000;
  return sorted.map((w, i) => {
    const storage30d = Math.round(w.pricePerMTDay * qtyMT * 30);
    const tcRoundtrip = Math.round(w.distanceFromDemoFarmer * qtyKg * TRANSPORT_RATE * 2);
    return {
      rank: i + 1,
      name: w.name,
      price: w.pricePerMTDay,
      unit: 'MT/day',
      distanceKm: w.distanceFromDemoFarmer,
      transportCost: tcRoundtrip,
      net: -(storage30d + tcRoundtrip),
      reason: `${w.type} storage, ${w.availableCapacityMT}MT free, rated ${w.rating}/5, facilities: ${w.facilities.slice(0, 2).join(', ')}`,
    };
  });
}

function getFPOOptions(): OptionItem[] {
  const sorted = [...fpos].sort((a, b) => b.memberCount - a.memberCount).slice(0, 3);
  return sorted.map((f, i) => ({
    rank: i + 1,
    name: f.name,
    price: f.rating,
    unit: 'rating',
    distanceKm: 10 + i * 25,
    transportCost: 0,
    net: 0,
    reason: `${f.memberCount} members, ${f.crops.length} crops, est. ${f.yearEstablished ?? 'N/A'}, ${f.isVerified ? 'Platform verified' : 'Unverified'}`,
  }));
}

function getMSPOptions(qtyKg: number): OptionItem[] {
  return crops.map((c, i) => {
    const { net, tc } = calcNet(c.sampleMsp / 100, qtyKg, 50);
    return {
      rank: i + 1,
      name: `${c.name} (${c.category})`,
      price: c.sampleMsp,
      unit: 'quintal',
      distanceKm: 50,
      transportCost: tc,
      net,
      reason: `Government MSP for ${c.season} season, avg yield ${c.avgYieldPerAcre ?? 'N/A'} q/acre`,
    };
  });
}

function getTransportShareOptions(qtyKg: number): OptionItem[] {
  const provs = transportProviders.filter((p) => p.available).slice(0, 2);
  return provs.map((p, i) => {
    const soloCost = Math.round(150 * qtyKg * TRANSPORT_RATE);
    const sharedCost = Math.round(soloCost * (0.55 - i * 0.05));
    return {
      rank: i + 1,
      name: `${p.name} (${p.vehicleType})`,
      price: p.pricePerKm ?? 0,
      unit: 'km',
      distanceKm: 150,
      transportCost: sharedCost,
      net: soloCost - sharedCost,
      reason: `Share with ${2 + i} other farmers, saves ~${Math.round(((soloCost - sharedCost) / soloCost) * 100)}%, ${p.totalTrips} trips completed`,
    };
  });
}

function getMarketFocusedOptions(qtyKg: number): OptionItem[] {
  const sorted = [...markets]
    .sort((a, b) => b.modalPrice - a.modalPrice)
    .slice(0, 3);
  return sorted.map((m, i) => {
    const { net, tc } = calcNet(m.modalPrice / 100, qtyKg, m.distanceFromDemoFarmer);
    return {
      rank: i + 1,
      name: m.name,
      price: m.modalPrice,
      unit: 'quintal',
      distanceKm: m.distanceFromDemoFarmer,
      transportCost: tc,
      net,
      reason: `Modal ₹${m.modalPrice}/q, range ₹${m.minPrice}-₹${m.maxPrice}, ${m.demandLevel} demand`,
    };
  });
}

function getSellVsWaitOptions(qtyKg: number): OptionItem[] {
  const currMarket = markets[0];
  const currentPrice = currMarket.modalPrice / 100;
  const projectedPrice = currentPrice * 1.12;
  const { net: netNow, tc: tcNow } = calcNet(currentPrice, qtyKg, currMarket.distanceFromDemoFarmer);
  const { net: netWait, tc: tcWait } = calcNet(projectedPrice, qtyKg, currMarket.distanceFromDemoFarmer);
  const qtyMT = qtyKg / 1000;
  const storage30 = Math.round(12 * qtyMT * 30);
  return [
    {
      rank: 1,
      name: 'Sell Now at Pune APMC',
      price: Math.round(currentPrice * 100),
      unit: 'quintal',
      distanceKm: currMarket.distanceFromDemoFarmer,
      transportCost: tcNow,
      net: netNow,
      reason: 'Lock in current price today, payment in T+3 days, no storage risk',
    },
    {
      rank: 2,
      name: 'Wait 30 days (Projected)',
      price: Math.round(projectedPrice * 100),
      unit: 'quintal',
      distanceKm: currMarket.distanceFromDemoFarmer,
      transportCost: tcWait + storage30,
      net: netWait - storage30,
      reason: `Projected +12% price trend based on 90d data, storage cost ~₹${storage30} for 30 days`,
    },
    {
      rank: 3,
      name: 'Partial Sell (50% now + 50% later)',
      price: Math.round(((currentPrice + projectedPrice) / 2) * 100),
      unit: 'quintal',
      distanceKm: currMarket.distanceFromDemoFarmer,
      transportCost: Math.round((tcNow + tcWait) / 2 + storage30 / 2),
      net: Math.round((netNow + (netWait - storage30)) / 2),
      reason: 'Hedge strategy - reduce risk while capturing some upside',
    },
  ];
}

// AI Demand Forecasting Model (Time-series & Multi-Channel Demand Aggregation)
const cropForecastMap: Record<string, DemandForecast> = {
  C1: {
    cropId: 'C1',
    cropName: 'कांदा (Onion - Nasik Red)',
    currentDemandLevel: 'high',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 24,
    predictedPriceRange: { min: 2600, max: 3400, modal: 3150 },
    demandDriver: 'आगामी सणासुदीचा काळ, मुंबई-पुणे शहरी ग्राहक सोसायट्यांची वाढती मागणी आणि हॉटेल उद्योगाचे थेट खरेदी करार.',
    buyerBreakdown: {
      consumerDemandPct: 42,
      bulkBuyerDemandPct: 58,
    },
    recommendedAction: 'शहरी ग्राहक सोसायट्यांना आणि प्रक्रिया उद्योगांना थेट ५०-१०० क्विंटलचे लॉट जोडून विका; यामुळे बाजारभावापेक्षा १५-२२% जादा भाव मिळेल.',
    confidenceScore: 94,
  },
  C2: {
    cropId: 'C2',
    cropName: 'टोमॅटो (Tomato - Hybrid)',
    currentDemandLevel: 'high',
    forecastPeriodDays: 15,
    predictedDemandChangePct: 18,
    predictedPriceRange: { min: 1800, max: 2600, modal: 2350 },
    demandDriver: 'बाजारपेठेत मर्यादित आवक, टोमॅटो प्युरी युनिट्सकडून मोठी खरेदी मागणी आणि थेट ग्राहक मागणीत १८% वाढ.',
    buyerBreakdown: {
      consumerDemandPct: 55,
      bulkBuyerDemandPct: 45,
    },
    recommendedAction: 'आठवडाभरात ग्रेड-ए माल थेट ग्राहक संघांना पाठवा; मध्यस्थांशिवाय तात्काळ रोख व्यवहार उपलब्ध आहे.',
    confidenceScore: 91,
  },
  C3: {
    cropId: 'C3',
    cropName: 'गहू (Wheat - Sharbati / Lokwan)',
    currentDemandLevel: 'med',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 12,
    predictedPriceRange: { min: 2800, max: 3350, modal: 3100 },
    demandDriver: 'कौटुंबिक वार्षिक धान्य साठवणूक ग्राहक खरेदी हंगाम आणि फ्लोर मिल्सची दीर्घकालीन मागणी.',
    buyerBreakdown: {
      consumerDemandPct: 48,
      bulkBuyerDemandPct: 52,
    },
    recommendedAction: 'सोसायटी स्तरावर ३० किलोच्या पॅकमध्ये थेट ग्राहकांना पुरवठा करा; किरकोळ भावापेक्षा ग्राहकांना स्वस्त आणि शेतकऱ्यांना अधिक हमीभाव मिळतो.',
    confidenceScore: 93,
  },
  C4: {
    cropId: 'C4',
    cropName: 'सोयाबीन (Soybean - Yellow)',
    currentDemandLevel: 'high',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 16,
    predictedPriceRange: { min: 4600, max: 5300, modal: 4950 },
    demandDriver: 'ऑईल मिल्स आणि पशुखाद्य प्रक्रिया केंद्रांकडून घाऊक खरेदीचे वाढते लक्ष्य.',
    buyerBreakdown: {
      consumerDemandPct: 15,
      bulkBuyerDemandPct: 85,
    },
    recommendedAction: 'FPO द्वारे एकत्रित लॉट बनवून थेट ऑईल मिल्सना पुरवा; ५०० क्विंटलवर ₹१५०/क्विंटल प्रीमियम उपलब्ध.',
    confidenceScore: 92,
  },
  C5: {
    cropId: 'C5',
    cropName: 'कापूस (Cotton - Long Staple)',
    currentDemandLevel: 'med',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 9,
    predictedPriceRange: { min: 7200, max: 7900, modal: 7550 },
    demandDriver: 'टेक्सटाईल स्पिनिंग मिल्सकडून नवीन लॉट्ससाठी करार.',
    buyerBreakdown: {
      consumerDemandPct: 5,
      bulkBuyerDemandPct: 95,
    },
    recommendedAction: 'हमीभावापेक्षा (MSP ₹7,521) वर थेट टेक्स्टाईल खरेदीदारांशी डिजिटल करार करा.',
    confidenceScore: 89,
  },
  C6: {
    cropId: 'C6',
    cropName: 'तांदूळ (Rice - Indrayani / Wada Kolam)',
    currentDemandLevel: 'high',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 20,
    predictedPriceRange: { min: 4200, max: 5100, modal: 4700 },
    demandDriver: 'सुवासिक इंद्रायणी तांदळाला पुणे-मुंबई थेट ग्राहकांकडून विक्रमी मागणी.',
    buyerBreakdown: {
      consumerDemandPct: 60,
      bulkBuyerDemandPct: 40,
    },
    recommendedAction: 'थेट ग्राहक सहकारी संघांशी टाय-अप करून थेट घरपोच पुरवठा करा; ग्राहकांना २५% बचत व शेतकऱ्याला २०% नफा.',
    confidenceScore: 95,
  },
  C7: {
    cropId: 'C7',
    cropName: 'हरभरा (Gram / Chana)',
    currentDemandLevel: 'med',
    forecastPeriodDays: 30,
    predictedDemandChangePct: 11,
    predictedPriceRange: { min: 5400, max: 6100, modal: 5800 },
    demandDriver: 'डाळ मिल्स आणि पॅक फूड ब्रँड्सकडून स्थिर मागणी.',
    buyerBreakdown: {
      consumerDemandPct: 35,
      bulkBuyerDemandPct: 65,
    },
    recommendedAction: 'FPO मार्फत डाळ बनवून पॅकबंद विक्री केल्यास नफ्यात ३५% वाढ शक्य.',
    confidenceScore: 90,
  },
};

export function getAIDemandForecast(cropId?: string): Promise<DemandForecast[]> {
  if (cropId && cropForecastMap[cropId]) {
    return delay([cropForecastMap[cropId]]);
  }
  return delay(Object.values(cropForecastMap));
}

// AI Multi-Stop Vehicle Route Optimization (Heuristic VRP)
export function getAIRouteOptimization(tripId?: string): Promise<OptimizedRouteResult> {
  const mockResult: OptimizedRouteResult = {
    routeId: tripId ?? 'AI-OPT-RT-2026-99',
    transporterName: 'दत्तात्रेय शिंदे (पुणे-नाशिक एक्सप्रेस फ्रेट)',
    vehicleType: 'आयशर प्रो २४ (७ टन क्षमता)',
    totalDistanceKm: 172.5,
    originalDistanceKm: 248.0,
    distanceSavedKm: 75.5,
    fuelSavedLiters: 26.2,
    costSavedRs: 2850,
    efficiencyGainPct: 30.4,
    estimatedTimeHours: 4.8,
    co2ReductionKg: 69.4,
    stops: [
      {
        id: 'S1',
        name: 'शेतकरी संकलन १: बाळू पाटील शेत',
        type: 'pickup',
        location: 'निफाड, जि. नाशिक',
        lat: 20.0754,
        lng: 74.1089,
        produceKg: 2000,
        crop: 'कांदा (Nasik Red)',
        eta: 'स. ०६:३०',
        stopOrder: 1,
      },
      {
        id: 'S2',
        name: 'शेतकरी संकलन २: विठ्ठल जाधव शेत',
        type: 'pickup',
        location: 'सिन्नर फाटा, जि. नाशिक',
        lat: 19.8512,
        lng: 73.9984,
        produceKg: 1500,
        crop: 'कांदा व टोमॅटो',
        eta: 'स. ०७:४५',
        stopOrder: 2,
      },
      {
        id: 'S3',
        name: 'FPO संकलन केंद्र: गोदावरी शेतकरी गट',
        type: 'pickup',
        location: 'संगमनेर, जि. अहमदनगर',
        lat: 19.5761,
        lng: 74.2081,
        produceKg: 1800,
        crop: 'टोमॅटो व कांदा',
        eta: 'स. ०९:१५',
        stopOrder: 3,
      },
      {
        id: 'S4',
        name: 'थेट ग्राहक वितरण केंद्र: पुणे ग्राहक सहकारी संघ',
        type: 'delivery',
        location: 'कोथरूड व बाणेर, पुणे',
        lat: 18.5074,
        lng: 73.8077,
        produceKg: 2300,
        crop: 'कांदा व टोमॅटो (थेट ग्राहक सोसायट्या)',
        eta: 'दु. १२:३०',
        stopOrder: 4,
      },
      {
        id: 'S5',
        name: 'मोठे खरेदीदार प्लांट: सह्याद्री ॲग्रो फूड्स',
        type: 'delivery',
        location: 'हडपसर औद्योगिक वसाहत, पुणे',
        lat: 18.5089,
        lng: 73.9315,
        produceKg: 3000,
        crop: 'प्रक्रिया कांदा (थोक खरेदीदार)',
        eta: 'दु. ०२:००',
        stopOrder: 5,
      },
    ],
  };

  return delay(mockResult);
}

export function askFarmerQuestion(
  question: string,
  context?: AskContext
): Promise<AskResponse> {
  const q = question.toLowerCase();
  const qty = context?.quantityKg ?? 1000;
  let options: OptionItem[] = [];
  let summary = '';

  const hasOnion = q.includes('onion') || q.includes('कांदा');
  const hasSellMy = q.includes('sell my') || q.includes('विकू');
  const hasWhere = q.includes('where should i') || q.includes('कुठे');
  const hasBestPrice = q.includes('best price') || q.includes('market price') || q.includes('भाव');
  const hasSellNow = q.includes('sell now') || q.includes('wait') || q.includes('साठवून');
  const hasBuyer = q.includes('buyer') || q.includes('खरेदीदार') || q.includes('ग्राहक');
  const hasTransport = q.includes('transport') || q.includes('share') || q.includes('वाहतूक') || q.includes('मार्ग');
  const hasMSP = q.includes('msp') || q.includes('हमीभाव');
  const hasFPO = q.includes('fpo') || q.includes('गट');
  const hasStorage = q.includes('storage') || q.includes('warehouse') || q.includes('शीतगृह');
  const hasForecast = q.includes('forecast') || q.includes('अंदाज') || q.includes('भविष्य') || q.includes('मागणी');
  const hasRouteOpt = q.includes('route') || q.includes('optimi') || q.includes('अनुकूलन');

  if (hasForecast) {
    summary = `AI मागणी अंदाज: पुढील ३० दिवसांत कांदा व टोमॅटो पिकांना थेट ग्राहक सोसायट्या आणि अन्न प्रक्रिया उद्योगांकडून १८% ते २४% जास्त मागणी राहण्याचा अंदाज आहे.`;
    options = [
      {
        rank: 1,
        name: 'थेट ग्राहक सोसायट्या (Direct Consumers)',
        price: 3300,
        unit: 'quintal',
        distanceKm: 85,
        transportCost: 450,
        net: 2850,
        reason: 'ग्राहकांना २४% कमी दर आणि शेतकऱ्यांना २०% जादा भाव, थेट रोख पेमेंट',
      },
      {
        rank: 2,
        name: 'संस्थात्मक खरेदीदार (ABC Agro Foods)',
        price: 3150,
        unit: 'quintal',
        distanceKm: 90,
        transportCost: 480,
        net: 2670,
        reason: 'मोठ्या घाऊक खरेदीची हमी, डिजिटल वजन व थेट बँक ट्रान्सफर',
      },
      {
        rank: 3,
        name: 'पुणे APMC बाजार समिती',
        price: 2850,
        unit: 'quintal',
        distanceKm: 95,
        transportCost: 510,
        net: 2340,
        reason: 'चालू लिलाव दर, मध्यम आवक व रोख पट्टी',
      }
    ];
  } else if (hasRouteOpt) {
    summary = `AI मार्ग अनुकूलन (Route Optimization): एकत्रित शेतकरी संकलन करून एकाच फेरीत ग्राहक व घाऊक खरेदीदारांना माल पोहोचवल्यास ३०.४% अंतर व ₹२,८५० इंधन खर्च वाचतो.`;
    options = [
      {
        rank: 1,
        name: 'AI अनुकूलित सामायिक मार्ग (Optimized Route)',
        price: 172,
        unit: 'कि.मी. अंतर',
        distanceKm: 172,
        transportCost: 2450,
        net: 2850,
        reason: '७५.५ कि.मी. अंतर बचत, २६ लिटर डिझेल बचत, रिकामी फेरी ०%',
      },
      {
        rank: 2,
        name: 'पारंपरिक स्वतंत्र वाहतूक (Unoptimized Solo)',
        price: 248,
        unit: 'कि.मी. अंतर',
        distanceKm: 248,
        transportCost: 5300,
        net: 0,
        reason: 'स्वतंत्र गाडीमुळे दुप्पट भाडे आणि परतीची फेरी रिकामी राहण्याचा तोटा',
      }
    ];
  } else if ((hasOnion || hasSellMy || hasWhere) && !hasBuyer && !hasStorage && !hasFPO && !hasTransport && !hasMSP) {
    summary = `चालू बाजार माहितीनुसार कांदा (${qty} किलो) साठी वाहतूक खर्च वजा जाता निव्वळ नफ्यानुसार अव्वल बाजारपेठा.`;
    options = getOnionMarketOptions(qty);
  } else if (hasBestPrice) {
    summary = `Top markets by modal price for ${qty}kg quantity, with net realization after transport at ₹${TRANSPORT_RATE}/km/quintal.`;
    options = getMarketFocusedOptions(qty);
  } else if (hasSellNow) {
    summary = `Comparison of selling now vs waiting with projected prices for ${qty}kg, including storage and transport costs.`;
    options = getSellVsWaitOptions(qty);
  } else if (hasBuyer) {
    summary = `सत्यापित ग्राहक आणि मोठे खरेदीदार. मध्यस्थांशिवाय थेट विक्री केल्यास शेतकऱ्याला १५-२४% अधिक दर मिळतो.`;
    options = getBuyerOptions(qty, context?.cropId);
  } else if (hasTransport) {
    summary = `Shared transport options to reduce your per-unit logistics cost on ${qty}kg shipment.`;
    options = getTransportShareOptions(qty);
  } else if (hasMSP) {
    summary = `Current Government Minimum Support Prices (MSP) across major crops for ${qty}kg.`;
    options = getMSPOptions(qty);
  } else if (hasFPO) {
    summary = `Nearby Farmer Producer Organizations (FPOs) you can join for collective marketing and better prices.`;
    options = getFPOOptions();
  } else if (hasStorage) {
    summary = `Available warehouse options near you for storing ${qty}kg (${(qty / 1000).toFixed(1)} MT). Net values show 30-day holding cost.`;
    options = getStorageOptions(qty);
  } else {
    summary = `Here are general market options for your query about "${question}" (${qty}kg default quantity).`;
    options = getMarketFocusedOptions(qty);
  }

  return delay({
    disclaimer: DISCLAIMER,
    summary,
    options,
  });
}

