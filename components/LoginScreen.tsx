import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, User, Phone, Lock, ArrowRight, Loader2, Sparkles, QrCode, Facebook, MessageCircle, Eye, EyeOff, Mail, Globe, Crown, Calendar, CheckCircle, CreditCard, X } from 'lucide-react';
import { Button } from './ui/Button';
import { GOOGLE_SCRIPT_URL } from '../constants';
import { LANGUAGES, TRANSLATIONS } from '../translations';

interface LoginScreenProps {
  onLogin: (user: any) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export default function LoginScreen({ onLogin, language, setLanguage }: LoginScreenProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '', 
    email: '',
    password: '',
    confirmPassword: '',
    facebook: '',
  });

  // Get current text resources
  const t = TRANSLATIONS[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // --- VALIDATION FOR REGISTER ---
    if (isRegister) {
       if (formData.password !== formData.confirmPassword) {
         alert(t.alert_password_mismatch);
         return;
       }
       // DIRECT REGISTRATION WITHOUT PAYMENT SELECTION
       handleCompleteRegistration();
    } else {
       // Normal Login Flow
       handleLoginProcess();
    }
  };

  // Helper to check 24h trial
  const checkTrialStatus = (user: any) => {
    // If already a permanent VIP or Admin, ignore trial logic
    if (user.role === 'admin' || (user.isVip && !user.isTrial)) {
      return user;
    }

    const ONE_DAY_MS = 24 * 60 * 60 * 1000;
    const now = Date.now();
    const joinedAt = user.createdAt || 0; // 0 means old account without timestamp

    // If account created within 24 hours
    if (joinedAt > 0 && (now - joinedAt < ONE_DAY_MS)) {
      return { ...user, isVip: true, isTrial: true };
    } 
    
    // Trial expired
    return { ...user, isVip: false, isTrial: false };
  };

  const handleLoginProcess = async () => {
    setIsLoading(true);

    // --- ADMIN CHECK (0866866320) ---
    if (formData.phone === '0866866320' && formData.password === 'Chi1tinhyeu!') {
      setTimeout(() => {
        const adminUser = {
          name: 'Admin Đức Vịnh',
          phone: formData.phone,
          isVip: true,
          role: 'admin',
          id: 'admin_01',
          createdAt: Date.now()
        };
        localStorage.setItem('wedding_user', JSON.stringify(adminUser));
        setIsLoading(false);
        onLogin(adminUser);
      }, 1000);
      return;
    }

    // --- SPECIAL VIP CHECK (0972451674) ---
    if (formData.phone === '0972451674' && formData.password === 'Chi1tinhyeu!') {
      setTimeout(() => {
        const vipUser = {
          name: 'VIP Member',
          phone: formData.phone,
          email: 'vip@16studio.vn',
          isVip: true,
          role: 'user',
          id: 'vip_01',
          createdAt: Date.now()
        };
        localStorage.setItem('wedding_user', JSON.stringify(vipUser));
        setIsLoading(false);
        onLogin(vipUser);
      }, 1000);
      return;
    }

    // Standard Login Simulation
    setTimeout(() => {
      const identifier = formData.phone;
      const isEmailLogin = identifier.includes('@');

      // Try to find existing user in local DB to preserve createdAt
      let existingUserTimestamp = 0;
      try {
        const existingData = localStorage.getItem('wedding_registrations_db');
        if (existingData) {
          const db = JSON.parse(existingData);
          const found = db.find((u: any) => u.phone === identifier || u.email === identifier);
          if (found && found.createdAt) {
            existingUserTimestamp = found.createdAt;
          }
        }
      } catch(e) {}

      // If logging in but no timestamp found (legacy or fresh login), 
      // we DON'T give trial unless it's a fresh registration flow.
      // However, for simplicity in this demo, we can assume 'Khách Hàng' 
      // without DB record is NOT a new registration unless isRegister is true.
      
      const baseUser = {
        name: isRegister ? formData.name : 'Khách Hàng',
        phone: isRegister ? formData.phone : (isEmailLogin ? '' : identifier),
        email: isRegister ? formData.email : (isEmailLogin ? identifier : ''),
        isVip: false, 
        role: 'user',
        id: Date.now().toString(),
        createdAt: existingUserTimestamp || (isRegister ? Date.now() : 0) 
      };

      // Apply Trial Logic
      const finalUser = checkTrialStatus(baseUser);
      
      localStorage.setItem('wedding_user', JSON.stringify(finalUser));
      setIsLoading(false);
      onLogin(finalUser);
    }, 1500);
  };

  const handleCompleteRegistration = () => {
    setIsLoading(true);
    
    // Calculate Dates
    const startDate = new Date();
    const createdAtTimestamp = Date.now();

    const registrationData = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      password: formData.password,
      facebook: formData.facebook,
      date: startDate.toLocaleString("vi-VN"),
      // VIP Fields - Default to Free/Trial
      vipPackage: 'Trial (24h)',
      vipPrice: 0,
      startDate: startDate.toLocaleDateString("vi-VN"),
      endDate: 'Trial 24h',
      status: 'active',
      createdAt: createdAtTimestamp // Store timestamp for trial logic
    };

    // A. Gửi lên Google Sheet (Production)
    if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('http') && !GOOGLE_SCRIPT_URL.includes('...')) {
      try {
        const formBody = new FormData();
        formBody.append('name', formData.name);
        formBody.append('phone', formData.phone);
        formBody.append('email', formData.email);
        formBody.append('password', formData.password);
        formBody.append('facebook', formData.facebook);
        formBody.append('vipPackage', 'Trial (24h)');
        formBody.append('totalPaid', '0');
        formBody.append('endDate', 'Trial 24h');

        fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: formBody,
          mode: 'no-cors' 
        }).catch(err => console.error("Sheet Error:", err));
      } catch (error) {
        console.error("Lỗi khi gửi lên Sheet:", error);
      }
    }

    // B. Lưu vào Local Storage
    try {
      const existingData = localStorage.getItem('wedding_registrations_db');
      const db = existingData ? JSON.parse(existingData) : [];
      db.push(registrationData);
      localStorage.setItem('wedding_registrations_db', JSON.stringify(db));
    } catch (e) {
      console.error("Local DB Error", e);
    }

    // Finish -> Auto Login with Trial
    const newUser = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      role: 'user',
      isVip: true, // Enable trial immediately
      isTrial: true,
      id: Date.now().toString(),
      createdAt: createdAtTimestamp
    };
    
    localStorage.setItem('wedding_user', JSON.stringify(newUser));
    setIsLoading(false);
    onLogin(newUser);
  };

  const handleForgotPassword = () => {
    if (window.confirm(t.alert_forgot_password)) {
      window.open(`https://zalo.me/0866866320`, '_blank');
    }
  };

  const aiStudioLink = "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2217kXQfCfP2rDpx1r4R5wtmi73e6NAJtSM%22%5D,%22action%22:%22open%22,%22userId%22:%22106263033770214491006%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing";
  const promptQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(aiStudioLink)}`;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        
        {/* Left Side */}
        <div className="w-full md:w-1/2 bg-rose-600 relative overflow-hidden flex flex-col justify-between p-8 text-white">
          <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" 
               alt="Wedding Background" 
               className="w-full h-full object-cover opacity-60 mix-blend-multiply"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-rose-900/90 to-transparent"></div>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <HeartHandshake className="w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">16 Studio Wedding</span>
            </div>
            <p className="text-rose-100 text-sm tracking-widest uppercase">AI Wedding Concept</p>
          </div>
          <div className="relative z-10 space-y-4">
            <h1 className="text-4xl font-bold leading-tight whitespace-pre-line">
              {t.hero_title}
            </h1>
            <p className="text-rose-100/80 max-w-sm">
              {t.hero_subtitle}
            </p>
          </div>
          <div className="relative z-10 flex flex-col gap-6 mt-4">
             <div>
               <div className="flex items-center gap-2 text-rose-200 font-semibold mb-3">
                  <Phone className="w-4 h-4" />
                  <span>{t.hotline}</span>
               </div>
               <div className="flex items-center gap-2 text-xs font-medium bg-white/10 backdrop-blur-md w-fit px-3 py-1.5 rounded-full border border-white/20">
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                  <span>{t.users_count}</span>
               </div>
             </div>
          </div>
          <div className="absolute bottom-6 right-6 z-20 hover:scale-105 transition-transform cursor-pointer">
             <img src={promptQrCodeUrl} alt="QR Code" className="w-12 h-12 object-contain opacity-90 hover:opacity-100" />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white relative overflow-y-auto max-h-[100vh]">
          
          <div className="absolute top-6 right-6 md:right-8 flex items-center gap-1.5 z-20">
             {LANGUAGES.map((lang) => (
               <button
                 key={lang.code}
                 onClick={() => setLanguage(lang.code)}
                 className={`w-8 h-8 rounded-full flex items-center justify-center transition-all border ${language === lang.code ? 'bg-white border-rose-500 shadow-md scale-110' : 'bg-slate-50 border-transparent opacity-60'}`}
               >
                 <span className="text-lg leading-none">{lang.flag}</span>
               </button>
             ))}
          </div>

          <div className="max-w-sm mx-auto w-full space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-900">
                {isRegister ? t.register_title : t.login_title}
              </h2>
              <p className="text-slate-500 text-sm mt-2">
                {isRegister ? t.register_desc : t.login_desc}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t.label_name}</label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                    <input type="text" required={isRegister} placeholder={t.placeholder_name} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">{isRegister ? t.label_phone_zalo : t.label_phone_email}</label>
                <div className="relative">
                  <User className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                  <input type={isRegister ? "tel" : "text"} required placeholder={isRegister ? t.placeholder_phone_zalo : t.placeholder_phone_email} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              {isRegister && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">{t.label_email}</label>
                    <div className="relative">
                      <Mail className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                      <input type="email" placeholder={t.placeholder_email} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">{t.label_facebook}</label>
                    <div className="relative">
                      <Facebook className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                      <input type="text" placeholder={t.placeholder_facebook} className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.facebook} onChange={e => setFormData({...formData, facebook: e.target.value})} />
                    </div>
                  </div>
                  {/* VIP PACKAGE SELECTION REMOVED */}
                </>
              )}

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">{t.label_password}</label>
                <div className="relative">
                  <Lock className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                  <input type={showPassword ? "text" : "password"} required placeholder={t.placeholder_password} className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-400">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {!isRegister && (
                  <div className="text-right">
                    <button type="button" onClick={handleForgotPassword} className="text-xs text-rose-600 hover:underline">{t.forgot_password}</button>
                  </div>
                )}
              </div>

              {isRegister && (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">{t.label_confirm_password}</label>
                  <div className="relative">
                    <Lock className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                    <input type={showConfirmPassword ? "text" : "password"} required placeholder={t.placeholder_password} className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-3 text-slate-400">
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-lg py-6 shadow-lg shadow-rose-200/50" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <span className="flex items-center gap-2">{isRegister ? t.btn_register : t.btn_login} <ArrowRight className="w-5 h-5" /></span>}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-200" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400">{t.or}</span></div>
            </div>

            <div className="text-center">
              <p className="text-slate-600 text-sm">
                {isRegister ? t.have_account : t.no_account}
                <button onClick={() => setIsRegister(!isRegister)} className="ml-2 font-bold text-rose-600 hover:underline">{isRegister ? t.action_login : t.action_register}</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}