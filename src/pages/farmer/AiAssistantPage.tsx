import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bot,
  Send,
  Sparkles,
  TrendingUp,
  Route,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Leaf,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { askFarmerQuestion, getAIDemandForecast, getAIRouteOptimization } from '@/services/aiService'
import { VoiceButton } from '@/components/ui/VoiceButton'
import type { DemandForecast, OptimizedRouteResult } from '@/types'

interface Message {
  id: string
  sender: 'user' | 'assistant'
  text?: string
  response?: Awaited<ReturnType<typeof askFarmerQuestion>>
  timestamp: string
}

const suggestedPrompts = [
  'माझा कांदा कुठे विकू?',
  'पुढील ३० दिवसांत कोणत्या पिकाला मागणी वाढेल?',
  'थेट ग्राहक सोसायट्यांना माल कसा विकावा?',
  'वाहतुकीचा AI अनुकूलित मार्ग दाखवा',
  'कोणत्या जवळच्या बाजारात सर्वात जास्त भाव आहे?',
  'आजचा शासकीय हमीभाव (MSP) काय आहे?',
  'विश्वसनीय थेट खरेदीदार दाखवा',
  'गाडीचा वाहतूक खर्च कसा कमी करू?',
]

export default function AiAssistantPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = React.useState<'chat' | 'demand' | 'route'>('chat')

  // Chat State
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'राम राम शेतकरी दादा! मी तुमचा शेतीमित्र डिजिटल सल्लागार आहे. शेतमाल कुठे विकायचा, चालू बाजारभाव काय आहेत, AI मागणी अंदाज कसा आहे, किंवा वाहतूक खर्च कसा वाचवायचा, याबाबत मला काहीही विचारा.',
      timestamp: 'आत्ताच',
    },
  ])
  const [inputText, setInputText] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)
  const chatBottomRef = React.useRef<HTMLDivElement>(null)

  // AI Demand Forecast State
  const [forecasts, setForecasts] = React.useState<DemandForecast[]>([])
  const [selectedCropForecast, setSelectedCropForecast] = React.useState<string>('C1')

  // AI Route Optimization State
  const [optimizedRoute, setOptimizedRoute] = React.useState<OptimizedRouteResult | null>(null)
  const [isOptimizingRoute, setIsOptimizingRoute] = React.useState(false)

  React.useEffect(() => {
    void getAIDemandForecast().then(setForecasts)
    void getAIRouteOptimization().then(setOptimizedRoute)
  }, [])

  React.useEffect(() => {
    if (activeTab === 'chat') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isLoading, activeTab])

  const handleSend = async (queryText?: string) => {
    const q = queryText ?? inputText
    if (!q.trim()) return

    const userMsg: Message = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!queryText) setInputText('')
    setIsLoading(true)

    try {
      const response = await askFarmerQuestion(q, { quantityKg: 2000 })
      const aiMsg: Message = {
        id: `a_${Date.now()}`,
        sender: 'assistant',
        response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, aiMsg])
    } finally {
      setIsLoading(false)
    }
  }

  const currentForecast = forecasts.find((f) => f.cropId === selectedCropForecast) ?? forecasts[0]

  const handleRunRouteOptimizer = async () => {
    setIsOptimizingRoute(true)
    setTimeout(async () => {
      const res = await getAIRouteOptimization()
      setOptimizedRoute(res)
      setIsOptimizingRoute(false)
    }, 400)
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-100 text-purple-700 shadow-xs">
            <Bot className="h-7 w-7" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900">
                शेतीमित्र डिजिटल सल्लागार (AI Advisor)
              </h1>
              <Badge variant="success" size="sm">डिजिटल शेती सोबती</Badge>
              <VoiceButton
                text="शेतीमित्र डिजिटल शेती सल्लागार. तुम्हाला बाजारभाव, कमी खर्चाची वाहतूक आणि हमीभावाबाबत काय विचारायचे आहे? खालील प्रश्नांवर टॅप करा किंवा विचारण्यासाठी बोला."
                label="माहिती ऐका 🔊"
                size="sm"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5 font-medium">
              थेट बाजारभाव, वाजवी वाहतूक आणि नफ्याचा हिशोब देणारा तुमचा विश्वासू डिजिटल कृषी सल्लागार.
            </p>
          </div>
        </div>
      </div>

      {/* 3 AI Feature Navigation Tabs */}
      <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200 gap-1.5">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'chat'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Bot className="h-4 w-4" />
          <span>💬 AI कृषी सल्लागार (AI Advisor)</span>
        </button>

        <button
          onClick={() => setActiveTab('demand')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'demand'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>📈 AI मागणी अंदाज (Demand Forecast)</span>
        </button>

        <button
          onClick={() => setActiveTab('route')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'route'
              ? 'bg-sky-700 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Route className="h-4 w-4" />
          <span>🗺️ AI मार्ग अनुकूलन (Route Optimizer)</span>
        </button>
      </div>

      {/* VIEW 1: AI CHAT ASSISTANT */}
      {activeTab === 'chat' && (
        <div className="space-y-5">
          {/* Suggested Quick Prompt Chips */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
              वारंवार विचारले जाणारे सोपे प्रश्न (एका क्लिकवर विचारा):
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => void handleSend(prompt)}
                  className="text-xs bg-white border border-gray-200 hover:border-purple-400 hover:bg-purple-50 text-gray-800 py-1.5 px-3.5 rounded-full transition shadow-xs text-left font-medium"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Messages Window */}
          <Card className="shadow-sm border-gray-200 flex flex-col min-h-[500px]">
            <CardContent className="p-4 sm:p-6 flex-1 space-y-5 overflow-y-auto max-h-[550px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'assistant' && (
                    <div className="h-8 w-8 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-xs">
                      AI
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm ${
                      m.sender === 'user'
                        ? 'bg-primary-600 text-white rounded-tr-none'
                        : 'bg-gray-50 border border-gray-200 text-gray-900 rounded-tl-none space-y-3'
                    }`}
                  >
                    {m.sender === 'assistant' && (
                      <div className="flex items-center justify-between gap-2 border-b border-gray-200/80 pb-2 mb-1">
                        <span className="text-[11px] font-bold text-purple-700">सल्ला ऐका (Audio Readout):</span>
                        <VoiceButton
                          text={m.text || (m.response ? `${m.response.summary}. मुख्य शिफारस: ${m.response.options[0]?.name || ''}, भाव: ₹${m.response.options[0]?.price || ''}` : '')}
                          size="sm"
                          label="उत्तर ऐका 🔊"
                        />
                      </div>
                    )}

                    {m.text && <p className="leading-relaxed font-medium">{m.text}</p>}

                    {m.response && (
                      <div className="space-y-3">
                        <p className="font-semibold text-gray-900 leading-relaxed">{m.response.summary}</p>

                        {/* Ranked Recommendation Option Cards */}
                        <div className="space-y-2 pt-1">
                          {m.response.options.map((opt) => (
                            <div
                              key={opt.rank}
                              className="p-3 bg-white rounded-xl border border-gray-200 shadow-xs space-y-1.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="h-5 w-5 rounded-full bg-primary-100 text-primary-800 text-[11px] font-black flex items-center justify-center">
                                    #{opt.rank}
                                  </span>
                                  <span className="font-bold text-gray-900 text-sm">{opt.name}</span>
                                </div>
                                <span className="font-black text-primary-700 text-sm">
                                  ₹{opt.price.toLocaleString('en-IN')}/{opt.unit}
                                </span>
                              </div>

                              <div className="grid grid-cols-3 gap-2 text-[11px] p-2 bg-gray-50 rounded-lg">
                                <div>
                                  <span className="text-gray-500 font-medium">शेतापासून अंतर:</span>
                                  <div className="font-bold text-gray-800">{opt.distanceKm} कि.मी.</div>
                                </div>
                                <div>
                                  <span className="text-gray-500 font-medium">गाडी भाडे:</span>
                                  <div className="font-bold text-red-600">
                                    {opt.transportCost > 0 ? `-₹${opt.transportCost.toLocaleString('en-IN')}` : 'समाविष्ट'}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-gray-500 font-medium">हातात उरणारा नफा:</span>
                                  <div className="font-black text-emerald-700">
                                    {opt.net !== 0 ? `₹${opt.net.toLocaleString('en-IN')}` : 'सर्वोत्तम निवड'}
                                  </div>
                                </div>
                              </div>

                              <p className="text-[11px] text-gray-700 font-medium">
                                💡 {opt.reason}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="text-[11px] text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center justify-between">
                          <span>✓ हमीभाव व सुरक्षित पेमेंट नियम लागू</span>
                        </div>
                      </div>
                    )}

                    <div className="text-[10px] text-right text-gray-400 font-medium">{m.timestamp}</div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="h-8 w-8 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold animate-pulse">
                    AI
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-tl-none p-3.5 text-xs text-gray-600 font-medium flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    शेतीमित्र तुमच्यासाठी सर्वोत्तम बाजारभाव आणि नफ्याचे गणित मोजत आहे...
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </CardContent>

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
              <input
                type="text"
                placeholder="तुमचा प्रश्न येथे विचारा... (उदा. कांद्याला चांगला भाव कुठे मिळेल?)"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void handleSend()
                }}
                disabled={isLoading}
                className="flex-1 text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
              />
              <Button
                variant="primary"
                size="md"
                disabled={isLoading || !inputText.trim()}
                onClick={() => void handleSend()}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* VIEW 2: AI DEMAND FORECASTING */}
      {activeTab === 'demand' && (
        <div className="space-y-6">
          {/* Crop Selector Chips */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-700">पीक निवडा (Select Crop for AI Demand Forecast):</span>
            <div className="flex flex-wrap gap-2">
              {forecasts.map((f) => (
                <button
                  key={f.cropId}
                  onClick={() => setSelectedCropForecast(f.cropId)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    selectedCropForecast === f.cropId
                      ? 'bg-emerald-700 text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50'
                  }`}
                >
                  <Leaf className="h-3.5 w-3.5" />
                  <span>{f.cropName.split(' ')[0]}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                    selectedCropForecast === f.cropId ? 'bg-emerald-800 text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    +{f.predictedDemandChangePct}%
                  </span>
                </button>
              ))}
            </div>
          </div>

          {currentForecast && (
            <Card className="border-2 border-emerald-200 shadow-md overflow-hidden bg-gradient-to-b from-emerald-50/30 via-white to-white">
              <div className="p-6 space-y-6">
                {/* Forecast Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="success" size="md" className="font-bold">
                        AI अचूकता: {currentForecast.confidenceScore}% विश्वासार्हता
                      </Badge>
                      <Badge variant="primary" size="md">
                        पुढील {currentForecast.forecastPeriodDays} दिवसांचा अंदाज
                      </Badge>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
                      {currentForecast.cropName}
                    </h2>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs text-gray-500 font-semibold">अपेक्षित मागणी वाढ</span>
                    <div className="text-3xl font-black text-emerald-700">
                      +{currentForecast.predictedDemandChangePct}%
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                      तीव्र मागणी (High Demand)
                    </span>
                  </div>
                </div>

                {/* Price Prediction Box */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-center">
                    <span className="text-xs text-gray-500 font-medium">किमान अपेक्षित दर</span>
                    <div className="text-xl font-bold text-gray-800 mt-0.5">
                      ₹{currentForecast.predictedPriceRange.min.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[11px] text-gray-400">प्रति क्विंटल</span>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-300 text-center shadow-xs">
                    <span className="text-xs text-emerald-800 font-bold">सरासरी अपेक्षित दर (Modal)</span>
                    <div className="text-2xl font-black text-emerald-900 mt-0.5">
                      ₹{currentForecast.predictedPriceRange.modal.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[11px] text-emerald-700 font-bold">सर्वोत्तम विक्री लक्ष्य</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-center">
                    <span className="text-xs text-gray-500 font-medium">कमाल अपेक्षित दर</span>
                    <div className="text-xl font-bold text-gray-800 mt-0.5">
                      ₹{currentForecast.predictedPriceRange.max.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[11px] text-gray-400">ग्रेड-अ व थेट ग्राहक पुरवठा</span>
                  </div>
                </div>

                {/* Demand Composition: Direct Consumer vs Bulk Buyer */}
                <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-gray-800">खरेदीदारांची मागणी विभागणी (Demand Source Split):</span>
                    <span className="text-emerald-700">थेट ग्राहक + मोठे खरेदीदार</span>
                  </div>

                  <div className="h-6 w-full bg-gray-100 rounded-xl overflow-hidden flex shadow-inner border border-gray-200">
                    <div
                      style={{ width: `${currentForecast.buyerBreakdown.consumerDemandPct}%` }}
                      className="bg-emerald-600 h-full flex items-center justify-center text-[11px] text-white font-bold"
                    >
                      थेट ग्राहक सोसायट्या ({currentForecast.buyerBreakdown.consumerDemandPct}%)
                    </div>
                    <div
                      style={{ width: `${currentForecast.buyerBreakdown.bulkBuyerDemandPct}%` }}
                      className="bg-sky-600 h-full flex items-center justify-center text-[11px] text-white font-bold"
                    >
                      मोठे खरेदीदार / प्रक्रिया उद्योग ({currentForecast.buyerBreakdown.bulkBuyerDemandPct}%)
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                      <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                        👥 थेट ग्राहक सोसायट्या ({currentForecast.buyerBreakdown.consumerDemandPct}%)
                      </div>
                      <p className="text-[11px] text-gray-600 mt-1">
                        शेतकऱ्याला +२०% हमीभाव मिळतो आणि शहरी ग्राहकांना किरकोळ बाजारापेक्षा -२४% कमी दरात ताजा माल मिळतो.
                      </p>
                    </div>

                    <div className="p-3 bg-sky-50 rounded-xl border border-sky-200">
                      <div className="font-bold text-sky-900 flex items-center gap-1.5">
                        🏢 घाऊक खरेदीदार व उद्योग ({currentForecast.buyerBreakdown.bulkBuyerDemandPct}%)
                      </div>
                      <p className="text-[11px] text-gray-600 mt-1">
                        मोठ्या लॉट खरेदीची खात्री आणि मध्यस्थांशिवाय थेट बँक खात्यात तत्काळ पेमेंट.
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI Insights & Strategy */}
                <div className="space-y-3">
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-amber-900">
                      <span>💡 AI मागणी कारण (Market Driver):</span>
                    </div>
                    <p className="leading-relaxed">{currentForecast.demandDriver}</p>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-950 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-purple-900">
                      <span>🎯 AI विक्री शिफारस (Actionable Strategy):</span>
                    </div>
                    <p className="leading-relaxed font-semibold">{currentForecast.recommendedAction}</p>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-gray-500 font-medium">
                    या पिकाचे इच्छुक सत्यापित ग्राहक आणि मोठे खरेदीदार उपलब्ध आहेत.
                  </span>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => navigate('/farmer/marketplace')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                  >
                    <span>या पिकासाठी थेट खरेदीदार पहा</span>
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* VIEW 3: AI ROUTE OPTIMIZATION */}
      {activeTab === 'route' && (
        <div className="space-y-6">
          {optimizedRoute && (
            <div className="space-y-6">
              {/* Header Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-900 via-sky-800 to-indigo-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    AI व्हेईकल राऊटिंग ऑप्टिमायझेशन (Heuristic VRP)
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black mt-2">
                    शेतकरी संकलन ते थेट ग्राहक व प्लांट वितरण
                  </h2>
                  <p className="text-xs text-sky-100 mt-0.5">
                    वाहतूकदार: <strong>{optimizedRoute.transporterName}</strong> • वाहन: <strong>{optimizedRoute.vehicleType}</strong>
                  </p>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleRunRouteOptimizer}
                  disabled={isOptimizingRoute}
                  className="bg-white text-sky-950 hover:bg-sky-50 font-bold whitespace-nowrap shadow-md text-xs"
                >
                  {isOptimizingRoute ? 'मार्ग मोजत आहे...' : '⚡ पुन्हा ऑप्टिमाइझ करा'}
                </Button>
              </div>

              {/* Optimization KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Card className="border-emerald-200 bg-emerald-50/50">
                  <CardContent className="p-4 space-y-1">
                    <span className="text-xs text-emerald-800 font-bold">पुरवठा साखळी कार्यक्षमता</span>
                    <div className="text-2xl font-black text-emerald-700">+{optimizedRoute.efficiencyGainPct}%</div>
                    <p className="text-[11px] text-gray-500">कमी फेऱ्यांमध्ये जास्तीत जास्त माल</p>
                  </CardContent>
                </Card>

                <Card className="border-sky-200 bg-sky-50/50">
                  <CardContent className="p-4 space-y-1">
                    <span className="text-xs text-sky-800 font-bold">एकूण अंतर बचत</span>
                    <div className="text-2xl font-black text-sky-700">{optimizedRoute.distanceSavedKm} कि.मी.</div>
                    <p className="text-[11px] text-gray-500">{optimizedRoute.totalDistanceKm} km (मूळ: {optimizedRoute.originalDistanceKm} km)</p>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-amber-50/50">
                  <CardContent className="p-4 space-y-1">
                    <span className="text-xs text-amber-800 font-bold">इंधन व पैशांची बचत</span>
                    <div className="text-2xl font-black text-amber-700">₹{optimizedRoute.costSavedRs}</div>
                    <p className="text-[11px] text-gray-500">{optimizedRoute.fuelSavedLiters} लिटर डिझेल वाचले</p>
                  </CardContent>
                </Card>

                <Card className="border-purple-200 bg-purple-50/50">
                  <CardContent className="p-4 space-y-1">
                    <span className="text-xs text-purple-800 font-bold">पर्यावरण व कार्बन घट</span>
                    <div className="text-2xl font-black text-purple-700">{optimizedRoute.co2ReductionKg} kg CO₂</div>
                    <p className="text-[11px] text-gray-500">शून्य रिकामी परतीची फेरी</p>
                  </CardContent>
                </Card>
              </div>

              {/* Waypoint Itinerary Chain */}
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Route className="h-5 w-5 text-sky-700" />
                      <h3 className="font-bold text-gray-900 text-base">
                        AI नियोजित थांबे आणि माल भरणा क्रम (Optimized Sequence)
                      </h3>
                    </div>
                    <Badge variant="success" size="sm">
                      अनुमानित वेळ: {optimizedRoute.estimatedTimeHours} तास
                    </Badge>
                  </div>

                  <div className="relative space-y-4 pl-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-sky-200">
                    {optimizedRoute.stops.map((stop) => (
                      <div key={stop.id} className="relative flex items-start gap-4">
                        <div className={`absolute -left-6 top-1 h-6 w-6 rounded-full flex items-center justify-center text-xs font-black shadow-xs ${
                          stop.type === 'pickup'
                            ? 'bg-amber-500 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}>
                          {stop.stopOrder}
                        </div>

                        <div className="flex-1 p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-900 text-sm">{stop.name}</span>
                            <Badge variant={stop.type === 'pickup' ? 'warning' : 'success'} size="sm">
                              {stop.type === 'pickup' ? 'माल भरणे (Pickup)' : 'माल खाली करणे (Delivery)'} • {stop.eta}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <MapPin className="h-3.5 w-3.5 text-gray-400" />
                            <span>{stop.location}</span>
                            <span>•</span>
                            <span className="font-bold text-gray-800">{stop.crop} ({stop.produceKg} kg)</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span>
                        <strong>पुरवठा साखळी सुधारणा:</strong> या मार्गामुळे ५ शेतकऱ्यांचा माल एकाच फेरीत थेट ग्राहक सोसायटी व कारखान्यापर्यंत विनाथांबा पोहोचतो.
                      </span>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate('/farmer/transport')}
                      className="bg-sky-700 hover:bg-sky-800 text-white font-bold whitespace-nowrap text-xs shadow-xs"
                    >
                      वाहतूक व्यवस्थापनावर जा →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

