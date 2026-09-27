import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sprout, 
  Building2, 
  ShoppingCart,
  Truck,
  Lock, 
  Phone, 
  Mail,
  Eye, 
  EyeOff, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  HelpCircle,
  User,
  MapPin
} from 'lucide-react';

export const LoginPage = () => {
  const { t, language, loginAs, addToast, setCurrentView, updateProfile } = useApp();
  const txt = (en, mr, hi) => language === 'mr' ? mr : language === 'hi' ? hi : en;

  // Role selection
  const [selectedRole, setSelectedRole] = useState('farmer'); // 'farmer' | 'fpo' | 'buyer' | 'transport'

  // Tab: 'login' | 'register'
  const [activeTab, setActiveTab] = useState('login');

  // Auth method: 'password' | 'otp'
  const [authMethod, setAuthMethod] = useState('password');

  // Form inputs
  const [identifier, setIdentifier] = useState('9822076543');
  const [password, setPassword] = useState('kisan123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // OTP inputs
  const [otpStep, setOtpStep] = useState('send'); // 'send' | 'verify'
  const [otpDigits, setOtpDigits] = useState(['4', '4', '1', '2']);
  const [resendTimer, setResendTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Register Form
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regLocation, setRegLocation] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const roles = [
    {
      id: 'farmer',
      title: txt('🌾 Farmer', '🌾 शेतकरी', '🌾 किसान'),
      subtitle: txt('Easy Login', 'सोपे लॉगिन', 'सरल लॉग इन'),
      demoIdentifier: '9822076543',
      name: 'Ramesh Tukaram Patil',
    },
    {
      id: 'fpo',
      title: txt('🏢 FPO Org', '🏢 FPO संस्था', '🏢 FPO संस्था'),
      subtitle: txt('FPC Management', 'शेतकरी एफपीओ', 'किसान FPO'),
      demoIdentifier: '9765432109',
      name: 'Dr. Vinay Deshmukh',
    },
    {
      id: 'buyer',
      title: txt('🛒 Buyer', '🛒 खरेदीदार', '🛒 खरीदार'),
      subtitle: txt('Merchant', 'व्यापारी', 'व्यापारी'),
      demoIdentifier: '9822054321',
      name: 'Anand Rathi',
    },
    {
      id: 'transport',
      title: txt('🚚 Transport', '🚚 वाहतूक ऑपरेटर', '🚚 परिवहन ऑपरेटर'),
      subtitle: txt('Logistics', 'वाहतूक सेवा', 'परिवहन सेवा'),
      demoIdentifier: '9822114455',
      name: 'Shankar Mahadev Shinde',
    }
  ];

  // Sync prefilled identifier on role select
  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    setErrorMsg('');
    const found = roles.find(r => r.id === roleId);
    if (found) {
      setIdentifier(found.demoIdentifier);
    }
  };

  // OTP countdown timer
  useEffect(() => {
    let interval = null;
    if (isTimerActive && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, resendTimer]);

  const handleSendOtp = () => {
    if (!identifier || identifier.trim().length < 10) {
      setErrorMsg(txt('Please enter a valid 10-digit mobile number.', 'कृपया योग्य १०-अंकी मोबाईल नंबर टाका.', 'कृपया सही १०-अंकीय मोबाइल नंबर दर्ज करें.'));
      return;
    }
    setErrorMsg('');
    setOtpStep('verify');
    setResendTimer(30);
    setIsTimerActive(true);
    setOtpDigits(['4', '4', '1', '2']);
    addToast(
      txt('📲 OTP sent! Demo OTP: 4412', '📲 मोबाईलवर OTP पाठवला आहे! डेमो OTP: 4412', '📲 मोबाइल पर OTP भेजा गया है! डेमो OTP: 4412'),
      'success'
    );
  };

  const handleOtpDigitChange = (index, value) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Submit Password Login
  const handlePasswordLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!identifier || identifier.trim().length < 5) {
      setErrorMsg(txt('Please enter a valid mobile number or email.', 'कृपया योग्य मोबाईल नंबर किंवा ईमेल टाका.', 'कृपया मान्य मोबाइल नंबर या ईमेल दर्ज करें.'));
      return;
    }

    if (!password || password.length < 4) {
      setErrorMsg(txt('Please enter your password.', 'कृपया पासवर्ड टाका.', 'कृपया पासवर्ड दर्ज करें.'));
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      loginAs(selectedRole);
    }, 600);
  };

  // Submit OTP Login
  const handleVerifyOtpLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const code = otpDigits.join('');
    if (code.length < 4) {
      setErrorMsg(txt('Please enter full 4-digit OTP.', 'कृपया पूर्ण ४-अंकी OTP टाका.', 'कृपया पूरा ४-अंकीय OTP दर्ज करें.'));
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      loginAs(selectedRole);
    }, 600);
  };

  // Submit Registration
  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName.trim()) {
      setErrorMsg(txt('Please enter your name.', 'कृपया आपले नाव टाका.', 'कृपया अपना नाम दर्ज करें.'));
      return;
    }
    if (!regPhone.trim() || regPhone.length < 10) {
      setErrorMsg(txt('Please enter a valid mobile number.', 'कृपया योग्य मोबाईल नंबर टाका.', 'कृपया सही मोबाइल नंबर दर्ज करें.'));
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      updateProfile({
        name: regName,
        phone: regPhone,
        location: regLocation || 'Maharashtra, India'
      });
      addToast(txt('Registration successful!', 'नोंदणी यशस्वी झाली!', 'पंजीकरण सफल रहा!'), 'success');
      loginAs(selectedRole);
    }, 700);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-10 px-4 sm:px-6 bg-gradient-to-b from-[#E9FFF1]/70 via-[#F4FBF7] to-[#E9FFF1]/40">
      
      {/* Centered Login Card (Matches Reference Screenshot 2) */}
      <div className="w-full max-w-md sm:max-w-[460px] bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-950/5 border border-emerald-100/90 relative">
        
        {/* Top Header with Agriculture Icon */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E9FFF1] border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-2xs">
            <Sprout className="w-6 h-6" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            {txt('ShetiMitra Login', 'शेतीमित्र लॉगिन', 'शेतीमित्र लॉग इन')}
          </h1>

          <p className="text-xs sm:text-[13px] font-semibold text-[#52635A]">
            {txt(
              'Farmer • Farmer Producer Org (FPO) • Verified Buyer',
              'शेतकरी • शेतकरी उत्पादक कंपनी (FPO) • अधिकृत खरेदीदार',
              'किसान • किसान उत्पादक संगठन (FPO) • सत्यापित खरीदार'
            )}
          </p>
        </div>

        {/* 1-Click Role Quick Access Box */}
        <div className="bg-[#F8FAF9] rounded-2xl p-3 border border-emerald-100/80 mb-5">
          <div className="text-[11px] font-bold text-[#123B24] mb-2 px-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>{txt('Select for quick 1-click test:', 'त्वरित १-क्लिक चाचणीसाठी निवडा:', 'त्वरित १-क्लिक डेमो के लिए चुनें:')}</span>
          </div>

          {/* 4 Equal Main Role Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {roles.map((r) => {
              const isSelected = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRoleSelect(r.id)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-[#E9FFF1] border-emerald-500 shadow-xs'
                      : 'bg-white border-gray-200/80 hover:bg-emerald-50/50'
                  }`}
                >
                  <div className="text-xs font-black text-[#123B24] whitespace-nowrap">
                    {r.title}
                  </div>
                  <div className="text-[10px] text-[#52635A] font-medium mt-0.5 whitespace-nowrap">
                    {r.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Segmented Control / Tabs: लॉगिन | नोंदणी */}
        <div className="grid grid-cols-2 p-1 bg-gray-100/90 rounded-2xl mb-5 border border-gray-200/70 select-none">
          <button
            type="button"
            onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
            className={`py-2 text-sm font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-white text-[#123B24] shadow-xs'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {txt('Login', 'लॉगिन', 'लॉग इन')}
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('register'); setErrorMsg(''); }}
            className={`py-2 text-sm font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'register'
                ? 'bg-white text-[#123B24] shadow-xs'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {txt('Register', 'नोंदणी', 'पंजीकरण')}
          </button>
        </div>

        {/* Error message banner */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl animate-in fade-in">
            {errorMsg}
          </div>
        )}

        {/* TAB 1: LOGIN FORM */}
        {activeTab === 'login' && (
          <div>
            {authMethod === 'password' ? (
              /* Password Login Form */
              <form onSubmit={handlePasswordLogin} className="space-y-4">
                
                {/* Field 1: Mobile or Email */}
                <div>
                  <label className="block text-xs font-bold text-[#123B24] mb-1.5">
                    {txt('Mobile Number or Email', 'मोबाईल नंबर किंवा ईमेल', 'मोबाइल नंबर या ईमेल')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={txt("e.g. 9820001234 or farmer@shetimitra.in", "उदा. ९८२०००१२३४ किंवा farmer@shetimitra.in", "उदा. ९८२०००१२३४ या farmer@shetimitra.in")}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Field 2: Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-[#123B24]">
                      {txt('Password', 'पासवर्ड', 'पासवर्ड')}
                    </label>
                    <button
                      type="button"
                      onClick={() => addToast(txt('Demo Password: kisan123', 'डेमो पासवर्ड: kisan123', 'डेमो पासवर्ड: kisan123'), 'info')}
                      className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                    >
                      {txt('Forgot Password?', 'पासवर्ड विसरलात?', 'पासवर्ड भूल गए?')}
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all tracking-wider"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Main Submit CTA */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-[#16B957] hover:bg-[#139E4A] active:scale-[0.99] text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{txt('Verifying...', 'प्रक्रिया सुरू आहे...', 'सत्यापित हो रहा है...')}</span>
                    </div>
                  ) : (
                    <>
                      <span>{txt('Login', 'लॉगिन करा', 'लॉग इन करें')}</span>
                      <span className="text-lg">→</span>
                    </>
                  )}
                </button>

                {/* Seamless OTP Switcher */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => { setAuthMethod('otp'); setOtpStep('send'); }}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>📱 {txt('Login via Mobile OTP instead', 'मोबाईल OTP द्वारे झटपट लॉगिन करा', 'मोबाइल OTP से त्वरित लॉग इन करें')}</span>
                  </button>
                </div>
              </form>
            ) : (
              /* Mobile OTP Login Flow */
              <div className="space-y-4">
                {otpStep === 'send' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#123B24] mb-1.5">
                        {txt('Mobile Number', 'मोबाईल नंबर', 'मोबाइल नंबर')}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="tel"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          placeholder="९८२०००१२३४"
                          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="w-full py-3.5 bg-[#16B957] hover:bg-[#139E4A] text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{txt('Send OTP', 'OTP पाठवा', 'OTP भेजें')}</span>
                      <span>→</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVerifyOtpLogin} className="space-y-4">
                    <div className="text-center space-y-1">
                      <p className="text-xs text-gray-600">
                        {language === 'mr' 
                          ? `मोबाईल +91 ******${identifier.slice(-4)} वर पाठवलेला ४-अंकी OTP टाका:` 
                          : language === 'hi' 
                          ? `मोबाइल +91 ******${identifier.slice(-4)} पर भेजा गया ४-अंकीय OTP दर्ज करें:` 
                          : `Enter 4-digit OTP sent to +91 ******${identifier.slice(-4)}:`}
                      </p>
                      <button
                        type="button"
                        onClick={() => { setOtpDigits(['4', '4', '1', '2']); addToast('Demo OTP 4412 filled!', 'info'); }}
                        className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100"
                      >
                        ⚡ {txt('Use Demo OTP (4412)', 'डेमो OTP वापरा (4412)', 'डेमो OTP भरें (4412)')}
                      </button>
                    </div>

                    {/* 4 Discrete OTP Input Boxes */}
                    <div className="flex justify-center gap-3 py-1">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`otp-input-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          className="w-12 h-14 text-center text-xl font-black bg-white border-2 border-emerald-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 rounded-xl"
                        />
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>
                        {isTimerActive ? `${resendTimer}s ${txt('wait', 'थांबा', 'रुकें')}` : ''}
                      </span>
                      <button
                        type="button"
                        disabled={isTimerActive}
                        onClick={handleSendOtp}
                        className="font-bold text-emerald-700 disabled:opacity-50 cursor-pointer"
                      >
                        {txt('Resend OTP', 'पुन्हा OTP पाठवा', 'पुनः OTP भेजें')}
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 bg-[#16B957] hover:bg-[#139E4A] text-white font-bold text-base rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{txt('Verifying...', 'पडताळणी होत आहे...', 'सत्यापित हो रहा है...')}</span>
                        </div>
                      ) : (
                        <>
                          <span>{txt('Verify & Login', 'सत्यापित करून लॉगिन करा', 'सत्यापित कर लॉग इन करें')}</span>
                          <span>🚀</span>
                        </>
                      )}
                    </button>
                  </form>
                )}

                <div className="pt-1 text-center">
                  <button
                    type="button"
                    onClick={() => setAuthMethod('password')}
                    className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    🔑 {txt('Back to Password Login', 'पासवर्ड द्वारे लॉगिन करा', 'पासवर्ड द्वारा लॉग इन करें')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: REGISTER FORM */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#123B24] mb-1">
                {txt('Full Name', 'पूर्ण नाव', 'पूरा नाम')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder={txt("e.g. Ramesh Patil", "उदा. रमेश तुकाराम पाटील", "उदा. रमेश तुकाराम पाटिल")}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123B24] mb-1">
                {txt('Mobile Number', 'मोबाईल नंबर', 'मोबाइल नंबर')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="९८२०००१२३४"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123B24] mb-1">
                {txt('Village & District', 'गाव व जिल्हा', 'गाँव व ज़िला')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={regLocation}
                  onChange={(e) => setRegLocation(e.target.value)}
                  placeholder={txt("e.g. Dindori, Nashik", "उदा. दिंडोरी, नाशिक", "उदा. दिंडोरी, नासिक")}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#123B24] mb-1">
                {txt('Create Password', 'पासवर्ड तयार करा', 'पासवर्ड बनाएं')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 bg-[#16B957] hover:bg-[#139E4A] text-white font-bold text-base rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{txt('Register & Get Started', 'नोंदणी करा व सुरू करा', 'पंजीकरण करें और शुरू करें')}</span>
              <span>→</span>
            </button>
          </form>
        )}

        {/* Bottom Trust Badge */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>{txt('100% Free & Secure Digital Platform', '१००% मोफत व सुरक्षित डिजिटल व्यासपीठ', '१००% निःशुल्क व सुरक्षित डिजिटल मंच')}</span>
        </div>
      </div>
    </div>
  );
};
