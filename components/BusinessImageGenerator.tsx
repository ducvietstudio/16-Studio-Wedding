import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Check, User, Briefcase, Image as ImageIcon, Sparkles, Download, RefreshCcw, AlertCircle, Ratio, Watch, Scan, Heart, Copy, Maximize2, X, MessageSquarePlus, Zap, Crown, Users, Lock, Clock, QrCode, Send, ShieldCheck, Mail, MessageCircle, Aperture, Camera, Palette, Loader2, CreditCard, CheckCircle, ArrowRight, Gem, Battery } from "lucide-react";
import { Button } from "./ui/Button";
import { BACKGROUND_OPTIONS, BACKGROUND_STUDIO, BACKGROUND_OUTDOOR, OUTFIT_TRADITIONAL, OUTFIT_PREWEDDING, ALL_OUTFITS, ASPECT_RATIO_OPTIONS, ACCESSORY_OPTIONS, COMPOSITION_OPTIONS, SUBJECT_COUNT_OPTIONS, BEAUTY_OPTIONS } from "../constants";
import { generateProfessionalImage } from "../services/geminiService";
import { GenerationStatus, Option } from "../types";
import { TRANSLATIONS } from "../translations";

interface Props {
  currentUser?: {
    name?: string;
    phone?: string;
    isVip?: boolean;
    isTrial?: boolean;
  };
  language?: string;
}

const BASIC_PACKAGES = [
  { id: 'b_1m', months: 1, pricePerMonth: 99000, discount: '0%' },
  { id: 'b_3m', months: 3, pricePerMonth: 89000, discount: '-10%' },
  { id: 'b_6m', months: 6, pricePerMonth: 79000, discount: '-20%' },
  { id: 'b_12m', months: 12, pricePerMonth: 59000, discount: '-40%' },
];

const VIP_PACKAGES = [
  { id: '1m', months: 1, pricePerMonth: 199000, discount: '0%' },
  { id: '3m', months: 3, pricePerMonth: 189000, discount: '-5%' },
  { id: '6m', months: 6, pricePerMonth: 179000, discount: '-10%' },
  { id: '12m', months: 12, pricePerMonth: 159000, discount: '-20%' },
];

const V_VIP_PACKAGES = [
  { id: 'v_1m', months: 1, pricePerMonth: 399000, discount: '0%' },
  { id: 'v_3m', months: 3, pricePerMonth: 359000, discount: '-10%' },
  { id: 'v_6m', months: 6, pricePerMonth: 299000, discount: '-25%' },
  { id: 'v_12m', months: 12, pricePerMonth: 259000, discount: '-35%' },
];

const S_VIP_PACKAGES = [
  { id: 's_1m', months: 1, pricePerMonth: 699000, discount: '0%' },
  { id: 's_3m', months: 3, pricePerMonth: 599000, discount: '-15%' },
  { id: 's_6m', months: 6, pricePerMonth: 499000, discount: '-30%' },
  { id: 's_12m', months: 12, pricePerMonth: 399000, discount: '-45%' },
];

// Usage Limits
const LIMIT_1K = 50;
const LIMIT_2K = 6;
const LIMIT_4K = 4;
const LIMIT_6K = 1;

const BusinessImageGenerator: React.FC<Props> = ({ currentUser, language = 'vi' }) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Form State
  const [subjectCount, setSubjectCount] = useState<string>(SUBJECT_COUNT_OPTIONS[0].value);
  const [composition, setComposition] = useState<string>(COMPOSITION_OPTIONS[0].value);
  const [background, setBackground] = useState<string>(BACKGROUND_STUDIO[0].value);
  const [outfit, setOutfit] = useState<string>(OUTFIT_TRADITIONAL[0].value);
  const [accessory, setAccessory] = useState<string>(ACCESSORY_OPTIONS[0].value);
  const [beautyStyle, setBeautyStyle] = useState<string>(BEAUTY_OPTIONS[0].value);
  const [aspectRatio, setAspectRatio] = useState<string>(ASPECT_RATIO_OPTIONS[0].value);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [resolution, setResolution] = useState<'1K' | '2K' | '4K' | '6K'>('1K');
  
  // Tab States
  const [outfitTab, setOutfitTab] = useState<'traditional' | 'prewedding'>('traditional');
  const [backgroundTab, setBackgroundTab] = useState<'studio' | 'outdoor'>('studio');

  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // VIP Verification Modal State
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [vipTier, setVipTier] = useState<'basic' | 'standard' | 'vvip' | 'svip'>('standard');
  const [verificationCode, setVerificationCode] = useState("");
  const [selectedPackageId, setSelectedPackageId] = useState('1m');
  
  // Manual Verification Form State
  const [showVerificationForm, setShowVerificationForm] = useState(false);

  // Usage Tracking (Object for multiple tiers)
  const [usageCounts, setUsageCounts] = useState({
    '1K': 0,
    '2K': 0,
    '4K': 0,
    '6K': 0
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Translations
  const t = TRANSLATIONS[language]?.app || TRANSLATIONS.vi.app;
  const tVip = TRANSLATIONS[language]?.vip_modal || TRANSLATIONS.vi.vip_modal;

  // Init Usage Count
  useEffect(() => {
    // Load individual counts
    const c1k = parseInt(localStorage.getItem('wedding_gen_count_1K') || '0', 10);
    const c2k = parseInt(localStorage.getItem('wedding_gen_count_2K') || '0', 10);
    const c4k = parseInt(localStorage.getItem('wedding_gen_count_4K') || '0', 10);
    const c6k = parseInt(localStorage.getItem('wedding_gen_count_6K') || '0', 10);
    
    // Legacy support (migrate old counter to 1K)
    const legacyCount = parseInt(localStorage.getItem('wedding_gen_count') || '0', 10);
    const final1k = Math.max(c1k, legacyCount);

    setUsageCounts({
      '1K': final1k,
      '2K': c2k,
      '4K': c4k,
      '6K': c6k
    });
  }, []);

  // Helper to get translated options
  const getTranslatedOptions = (originalOptions: any[]) => {
    const tOptions = TRANSLATIONS[language]?.options || {};
    return originalOptions.map(opt => ({
      ...opt,
      label: tOptions[opt.value] || opt.label // Fallback to original label if no translation
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      // Reset previous results
      setGeneratedImages([]); 
      setStatus(GenerationStatus.IDLE);
    }
  };

  const checkApiKey = async () => {
    // Check for High Res (2K/4K/6K) which uses Pro model
    if (resolution !== '1K') {
       const aistudio = (window as any).aistudio;
       if (aistudio && aistudio.hasSelectedApiKey) {
          const hasKey = await aistudio.hasSelectedApiKey();
          if (!hasKey) {
             await aistudio.openSelectKey();
          }
       }
    }
  };

  const handleResolutionSelect = (res: '1K' | '2K' | '4K' | '6K') => {
    // Determine limit and current usage for the selected resolution
    let limit = 0;
    let currentUsage = 0;
    let requiredTier: 'basic' | 'standard' | 'vvip' | 'svip' = 'standard';

    if (res === '1K') {
      limit = LIMIT_1K;
      currentUsage = usageCounts['1K'];
      requiredTier = 'basic';
    } else if (res === '2K') {
      limit = LIMIT_2K;
      currentUsage = usageCounts['2K'];
      requiredTier = 'standard';
    } else if (res === '4K') {
      limit = LIMIT_4K;
      currentUsage = usageCounts['4K'];
      requiredTier = 'vvip';
    } else if (res === '6K') {
      limit = LIMIT_6K;
      currentUsage = usageCounts['6K'];
      requiredTier = 'svip';
    }

    // VIP Users bypass all limits
    if (currentUser?.isVip) {
      setResolution(res);
      return;
    }

    // Non-VIP Check
    if (currentUsage >= limit) {
      // Limit reached, trigger modal
      setVipTier(requiredTier);
      
      let defaultPkg = '1m';
      if (requiredTier === 'basic') defaultPkg = 'b_1m';
      if (requiredTier === 'vvip') defaultPkg = 'v_1m';
      if (requiredTier === 'svip') defaultPkg = 's_1m';

      setSelectedPackageId(defaultPkg);
      setShowDonateModal(true);
    } else {
      // Free quota available
      setResolution(res);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    // Final limit check before API call
    if (!currentUser?.isVip) {
       const currentUsage = usageCounts[resolution];
       let limit = 0;
       let requiredTier: 'basic' | 'standard' | 'vvip' | 'svip' = 'standard';
       
       if (resolution === '1K') { limit = LIMIT_1K; requiredTier = 'basic'; }
       if (resolution === '2K') { limit = LIMIT_2K; requiredTier = 'standard'; }
       if (resolution === '4K') { limit = LIMIT_4K; requiredTier = 'vvip'; }
       if (resolution === '6K') { limit = LIMIT_6K; requiredTier = 'svip'; }

       if (currentUsage >= limit) {
          setVipTier(requiredTier);
          let defaultPkg = '1m';
          if (requiredTier === 'basic') defaultPkg = 'b_1m';
          if (requiredTier === 'vvip') defaultPkg = 'v_1m';
          if (requiredTier === 'svip') defaultPkg = 's_1m';
          setSelectedPackageId(defaultPkg);
          setShowDonateModal(true);
          return;
       }
    }
    
    setStatus(GenerationStatus.LOADING);
    setErrorMsg(null);
    setGeneratedImages([]);

    try {
      await checkApiKey();

      // Find descriptions
      const bgDesc = [...BACKGROUND_STUDIO, ...BACKGROUND_OUTDOOR].find(o => o.value === background)?.promptDescription || "";
      const outfitDesc = ALL_OUTFITS.find(o => o.value === outfit)?.promptDescription || "";
      const accDesc = ACCESSORY_OPTIONS.find(o => o.value === accessory)?.promptDescription || "";
      const compDesc = COMPOSITION_OPTIONS.find(o => o.value === composition)?.promptDescription || "";
      const subjDesc = SUBJECT_COUNT_OPTIONS.find(o => o.value === subjectCount)?.promptDescription || "";
      const beautyDesc = BEAUTY_OPTIONS.find(o => o.value === beautyStyle)?.promptDescription || "";

      const images = await generateProfessionalImage(
        selectedImage,
        bgDesc,
        outfitDesc,
        accDesc,
        compDesc,
        subjDesc,
        beautyDesc,
        customPrompt,
        aspectRatio,
        resolution,
        currentUser?.isVip || false
      );

      // Increment Usage Count for specific resolution
      const newCounts = { ...usageCounts };
      newCounts[resolution] += 1;
      setUsageCounts(newCounts);
      localStorage.setItem(`wedding_gen_count_${resolution}`, newCounts[resolution].toString());

      setGeneratedImages(images);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Đã có lỗi xảy ra. Vui lòng thử lại.");
      setStatus(GenerationStatus.ERROR);
    }
  };

  const handleDownload = (url: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `16Studio_Wedding_${Date.now()}_${index}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper component for Grid Options List
  const GridSelector = ({ 
    label, 
    value, 
    setValue, 
    options 
  }: { 
    label: string, 
    value: string, 
    setValue: (val: string) => void, 
    options: any[] 
  }) => {
    const isVip = currentUser?.isVip;
    const limit = isVip ? options.length : 10;
    const visibleOptions = options.slice(0, limit);
    const hiddenCount = options.length - limit;

    return (
      <div className="space-y-3">
        {label && (
          <label className="text-base font-bold text-slate-700 block"> 
            {label}
          </label>
        )}
        <div className="grid grid-cols-3 gap-3 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar bg-slate-50/50 p-2 rounded-xl border border-slate-100">
          {visibleOptions.map((opt) => {
            const isSelected = value === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setValue(opt.value)}
                className={`
                  flex flex-col items-center justify-center p-2 rounded-xl border text-sm text-center transition-all h-[100px] group relative
                  ${isSelected
                    ? 'border-rose-500 bg-white text-rose-700 font-bold shadow-md ring-1 ring-rose-200' 
                    : 'border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:text-rose-600 hover:shadow-sm'}
                `}
              >
                {opt.iconClass && (
                  <div className={`w-6 h-6 border-2 border-current mb-2 rounded-sm opacity-80 ${opt.iconClass}`}></div>
                )}
                {!opt.iconClass && isSelected && (
                  <div className="absolute top-1.5 right-1.5">
                    <Check className="w-4 h-4 text-rose-500" />
                  </div>
                )}
                
                <span className="line-clamp-3 leading-snug px-1">{opt.label}</span>
              </button>
            );
          })}
          
          {/* Unlock Button for Non-VIP */}
          {!isVip && hiddenCount > 0 && (
            <button
              onClick={() => {
                // Determine tier based on current resolution
                let tier: 'standard' | 'vvip' | 'svip' = 'standard';
                let pkgId = '1m';
                
                if (resolution === '4K') {
                    tier = 'vvip';
                    pkgId = 'v_1m';
                } else if (resolution === '6K') {
                    tier = 'svip';
                    pkgId = 's_1m';
                } else {
                    // For 1K and 2K, Content Unlock maps to Standard VIP
                    tier = 'standard';
                    pkgId = '1m';
                }

                setVipTier(tier);
                setSelectedPackageId(pkgId);
                setShowDonateModal(true);
              }}
              className="flex flex-col items-center justify-center p-2 rounded-xl border border-dashed border-amber-300 bg-amber-50 text-amber-700 h-[100px] hover:bg-amber-100 transition-colors"
            >
              <Lock className="w-5 h-5 mb-1" />
              <span className="font-bold text-sm">{t.unlock_more}</span>
              <span className="text-xs opacity-80">+{hiddenCount}</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  // VIP & PRICE LOGIC
  let currentPackages = VIP_PACKAGES;
  if (vipTier === 'basic') currentPackages = BASIC_PACKAGES;
  if (vipTier === 'vvip') currentPackages = V_VIP_PACKAGES;
  if (vipTier === 'svip') currentPackages = S_VIP_PACKAGES;

  const selectedPackage = currentPackages.find(p => p.id === selectedPackageId) || currentPackages[0];
  const totalPrice = selectedPackage.months * selectedPackage.pricePerMonth;
  
  // Transfer Content Prefix
  let transferPrefix = 'VIP';
  if (vipTier === 'basic') transferPrefix = 'BASIC';
  if (vipTier === 'vvip') transferPrefix = 'V VIP';
  if (vipTier === 'svip') transferPrefix = 'S VIP';

  const transferContent = `${transferPrefix} ${currentUser?.phone || 'SDT'} ${currentUser?.name || 'TEN'}`;
  const qrBankId = 'TPB';
  const qrAccount = '02632631993';
  const qrUrl = `https://img.vietqr.io/image/${qrBankId}-${qrAccount}-compact.png?amount=${totalPrice}&addInfo=${encodeURIComponent(transferContent)}`;
  
  // Theme colors based on tier
  let modalTheme = {
    bgHeader: 'bg-rose-50', 
    borderHeader: 'border-rose-100', 
    textHeader: 'text-rose-700', 
    textSub: 'text-rose-500',
    activeBorder: 'border-rose-500', 
    activeBg: 'bg-rose-50', 
    activeRing: 'ring-rose-200',
    iconColor: 'text-rose-600'
  };

  if (vipTier === 'basic') {
    modalTheme = { 
      bgHeader: 'bg-sky-50', 
      borderHeader: 'border-sky-100', 
      textHeader: 'text-sky-700', 
      textSub: 'text-sky-500',
      activeBorder: 'border-sky-500', 
      activeBg: 'bg-sky-50', 
      activeRing: 'ring-sky-200',
      iconColor: 'text-sky-500' 
    };
  } else if (vipTier === 'vvip') {
    modalTheme = { 
      bgHeader: 'bg-indigo-50', 
      borderHeader: 'border-indigo-100', 
      textHeader: 'text-indigo-700', 
      textSub: 'text-indigo-500',
      activeBorder: 'border-indigo-500', 
      activeBg: 'bg-indigo-50', 
      activeRing: 'ring-indigo-200',
      iconColor: 'text-indigo-500' 
    };
  } else if (vipTier === 'svip') {
    modalTheme = { 
      bgHeader: 'bg-emerald-50', 
      borderHeader: 'border-emerald-100', 
      textHeader: 'text-emerald-700', 
      textSub: 'text-emerald-500',
      activeBorder: 'border-emerald-500', 
      activeBg: 'bg-emerald-50', 
      activeRing: 'ring-emerald-200',
      iconColor: 'text-emerald-500' 
    };
  }

  // Tier Title Logic
  let tierTitle = t.unlock_vip;
  let tierDesc = 'Nâng cấp để mở khóa toàn bộ tính năng & bối cảnh';
  if (vipTier === 'basic') {
     tierTitle = 'Nâng cấp Gói Basic (1K)';
     tierDesc = 'Mở khóa lượt tạo ảnh không giới hạn';
  } else if (vipTier === 'vvip') {
    tierTitle = 'Nâng cấp V-VIP (4K Pro Max)';
    tierDesc = 'Mở khóa tính năng 4K & Xử lý ưu tiên';
  } else if (vipTier === 'svip') {
    tierTitle = 'Nâng cấp S-VIP (6K Ultra Pro)';
    tierDesc = 'Đỉnh cao chất lượng 6K & Chi tiết siêu thực';
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* TRIAL BANNER */}
      {currentUser?.isTrial && (
         <div className="col-span-1 lg:col-span-12 bg-teal-50 border border-teal-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
               <div className="bg-teal-100 p-2 rounded-full">
                  <Clock className="w-6 h-6 text-teal-600" />
               </div>
               <div>
                  <h4 className="font-bold text-teal-800 text-sm md:text-base">Dùng Thử VIP 24 Giờ</h4>
                  <p className="text-teal-600 text-xs md:text-sm">Bạn đang trải nghiệm miễn phí tính năng tạo ảnh 2K và toàn bộ kho concept.</p>
               </div>
            </div>
            <button 
              onClick={() => {
                setVipTier('standard');
                setSelectedPackageId('1m');
                setShowDonateModal(true);
              }} 
              className="px-4 py-2 bg-teal-600 text-white text-xs md:text-sm font-bold rounded-lg hover:bg-teal-700"
            >
               Gia hạn VIP
            </button>
         </div>
      )}

      {/* LEFT COLUMN: Input Image & Preview */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Camera className="w-6 h-6 text-rose-600" />
              {t.step1}
            </h3>
            
            <div 
              className={`
                relative w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-dashed transition-all cursor-pointer group
                ${previewUrl ? 'border-transparent' : 'border-slate-300 hover:border-rose-400 bg-slate-50'}
              `}
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? (
                <>
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 border border-white/30 text-lg">
                      <RefreshCcw className="w-5 h-5" />
                      {t.change_photo}
                    </span>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-slate-400 group-hover:text-rose-500" />
                  </div>
                  <p className="font-bold text-lg text-slate-600 mb-2">{t.upload_title}</p>
                  <p className="text-base text-slate-400">{t.upload_desc}</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>
          </div>
        </div>

        {/* RESULTS SECTION */}
        {status !== GenerationStatus.IDLE && (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
               <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                 <Sparkles className="w-6 h-6 text-rose-600" />
                 {t.results_title}
               </h3>
            </div>
            
            <div className="p-6">
              {status === GenerationStatus.LOADING ? (
                 <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full border-4 border-rose-100 border-t-rose-600 animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-rose-600 animate-pulse" />
                      </div>
                    </div>
                    <div>
                       <p className="font-bold text-slate-900 text-xl">{t.processing}</p>
                       <p className="text-slate-500 text-base">{t.processing_desc}</p>
                    </div>
                 </div>
              ) : status === GenerationStatus.ERROR ? (
                 <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
                       <AlertCircle className="w-10 h-10" />
                    </div>
                    <div>
                       <p className="font-bold text-red-600 text-xl">{t.error_title}</p>
                       <p className="text-slate-500 max-w-xs mx-auto text-base">{errorMsg}</p>
                    </div>
                    <Button onClick={handleGenerate} variant="secondary" size="lg" className="mt-4">
                       Thử lại
                    </Button>
                 </div>
              ) : (
                <div className="space-y-8">
                  {generatedImages.map((img, idx) => (
                    <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-md border border-slate-100">
                      <img src={img} alt={`Generated ${idx}`} className="w-full h-auto" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
                         <button 
                           onClick={() => handleDownload(img, idx)}
                           className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 hover:bg-rose-50 hover:text-rose-600 transition-colors shadow-lg"
                         >
                           <Download className="w-5 h-5" />
                           {t.btn_download}
                         </button>
                         <button 
                            onClick={() => window.open(img, '_blank')}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-white hover:text-slate-900 transition-colors"
                         >
                            <Maximize2 className="w-6 h-6" />
                         </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-6 border-t border-slate-100">
                    <Button onClick={handleGenerate} variant="outline" size="lg" className="w-full gap-2 text-base">
                      <RefreshCcw className="w-5 h-5" />
                      {t.btn_retry}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Controls */}
      <div className="lg:col-span-6 space-y-6">
         
         {/* SECTION 2: QUALITY & REQUESTS */}
         <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
               <Zap className="w-6 h-6 text-amber-500" />
               {t.step2}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Quality Selection */}
               <div className="space-y-3">
                  <div className="flex items-center justify-between">
                     <label className="text-base font-bold text-slate-700">{t.quality_high}</label>
                     {resolution !== '1K' && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${resolution === '2K' ? 'bg-amber-100 text-amber-700 border-amber-200' : resolution === '4K' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
                           PRO
                        </span>
                     )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl w-full">
                     {/* 1K BUTTON */}
                     <button
                       onClick={() => handleResolutionSelect('1K')}
                       className={`px-2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex flex-col items-center justify-center ${resolution === '1K' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                       <span>1K (Fast)</span>
                       {!currentUser?.isVip && (
                          <span className={`text-[10px] ${usageCounts['1K'] >= LIMIT_1K ? 'text-red-500' : 'text-green-500'}`}>
                             {usageCounts['1K'] >= LIMIT_1K ? 'Hết lượt miễn phí' : `Free: ${LIMIT_1K - usageCounts['1K']}`}
                          </span>
                       )}
                     </button>
                     
                     {/* 2K BUTTON */}
                     <button
                       onClick={() => handleResolutionSelect('2K')}
                       className={`px-2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex flex-col items-center justify-center ${resolution === '2K' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                       <span className="flex items-center gap-1">2K <Crown className="w-3 h-3 text-amber-500" /></span>
                       {!currentUser?.isVip && (
                          <span className={`text-[10px] ${usageCounts['2K'] >= LIMIT_2K ? 'text-red-500' : 'text-green-500'}`}>
                             {usageCounts['2K'] >= LIMIT_2K ? 'Hết lượt' : `Free: ${LIMIT_2K - usageCounts['2K']}`}
                          </span>
                       )}
                     </button>

                     {/* 4K BUTTON */}
                     <button
                       onClick={() => handleResolutionSelect('4K')}
                       className={`px-2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex flex-col items-center justify-center ${resolution === '4K' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                        <span className="flex items-center gap-1">4K (Pro Max) <Zap className="w-3 h-3 text-blue-500" /></span>
                        {!currentUser?.isVip && (
                          <span className={`text-[10px] ${usageCounts['4K'] >= LIMIT_4K ? 'text-red-500' : 'text-green-500'}`}>
                             {usageCounts['4K'] >= LIMIT_4K ? 'Hết lượt' : `Free: ${LIMIT_4K - usageCounts['4K']}`}
                          </span>
                       )}
                     </button>

                     {/* 6K BUTTON */}
                     <button
                       onClick={() => handleResolutionSelect('6K')}
                       className={`px-2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all flex flex-col items-center justify-center ${resolution === '6K' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                     >
                        <span className="flex items-center gap-1">6K (Ultra Pro) <Gem className="w-3 h-3 text-emerald-500" /></span>
                        {!currentUser?.isVip && (
                          <span className={`text-[10px] ${usageCounts['6K'] >= LIMIT_6K ? 'text-red-500' : 'text-green-500'}`}>
                             {usageCounts['6K'] >= LIMIT_6K ? 'Hết lượt' : `Free: ${LIMIT_6K - usageCounts['6K']}`}
                          </span>
                       )}
                     </button>
                  </div>
               </div>

               {/* Custom Prompt */}
               <div className="space-y-3">
                  <label className="text-base font-bold text-slate-700 block">{t.req_optional}</label>
                  <div className="relative">
                     <MessageSquarePlus className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                     <textarea
                       value={customPrompt}
                       onChange={(e) => setCustomPrompt(e.target.value)}
                       placeholder={t.req_placeholder}
                       className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none text-sm min-h-[100px] resize-none"
                     />
                  </div>
               </div>
            </div>
         </div>

         {/* SECTION 3: ASPECT RATIO */}
         <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
               <Ratio className="w-6 h-6 text-blue-600" />
               {t.step3}
            </h3>

            <div className="flex flex-wrap gap-3">
               {getTranslatedOptions(ASPECT_RATIO_OPTIONS).map((opt) => (
                  <button
                  key={opt.value}
                  onClick={() => setAspectRatio(opt.value)}
                  className={`
                     flex flex-col items-center justify-center w-[5rem] h-[5rem] rounded-xl border text-xs transition-all
                     ${aspectRatio === opt.value
                        ? 'border-rose-500 bg-rose-50 text-rose-700 font-bold shadow-md'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-rose-300'}
                  `}
                  >
                     <div className={`w-7 h-7 border-2 border-current mb-1.5 rounded-sm opacity-80 ${opt.iconClass}`}></div>
                     <span className="text-xs font-semibold">{opt.label}</span>
                  </button>
               ))}
            </div>
         </div>

         {/* SECTION 4: CONCEPT DETAILS */}
         <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
               <Palette className="w-6 h-6 text-purple-600" />
               {t.step4}
            </h3>

            <div className="space-y-8">
               {/* 4.1 Subject Count */}
               <GridSelector 
                 label={t.step4_1} 
                 value={subjectCount} 
                 setValue={setSubjectCount} 
                 options={getTranslatedOptions(SUBJECT_COUNT_OPTIONS)} 
               />

               {/* 4.2 Composition */}
               <GridSelector 
                 label={t.step4_2} 
                 value={composition} 
                 setValue={setComposition} 
                 options={getTranslatedOptions(COMPOSITION_OPTIONS)} 
               />

               {/* 4.3 Background */}
               <div className="space-y-4">
                  <label className="text-base font-bold text-slate-700 block">{t.step4_3}</label>
                  <div className="flex border-b border-slate-200 mb-2">
                     <button
                        onClick={() => setBackgroundTab('studio')}
                        className={`flex-1 pb-3 text-base font-medium transition-colors border-b-2 ${backgroundTab === 'studio' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                     >
                        {t.tab_bg_studio}
                     </button>
                     <button
                        onClick={() => setBackgroundTab('outdoor')}
                        className={`flex-1 pb-3 text-base font-medium transition-colors border-b-2 ${backgroundTab === 'outdoor' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                     >
                        {t.tab_bg_outdoor}
                     </button>
                  </div>

                   {backgroundTab === 'studio' ? (
                     <GridSelector 
                       label="" 
                       value={background} 
                       setValue={setBackground} 
                       options={getTranslatedOptions(BACKGROUND_STUDIO)} 
                     />
                  ) : (
                     <GridSelector 
                       label="" 
                       value={background} 
                       setValue={setBackground} 
                       options={getTranslatedOptions(BACKGROUND_OUTDOOR)} 
                     />
                  )}
               </div>
               
               {/* 4.4 Outfits (Tabs) */}
               <div className="space-y-4">
                  <label className="text-base font-bold text-slate-700 block">{t.step4_4}</label>
                  <div className="flex border-b border-slate-200 mb-2">
                     <button
                        onClick={() => setOutfitTab('traditional')}
                        className={`flex-1 pb-3 text-base font-medium transition-colors border-b-2 ${outfitTab === 'traditional' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                     >
                        {t.tab_traditional}
                     </button>
                     <button
                        onClick={() => setOutfitTab('prewedding')}
                        className={`flex-1 pb-3 text-base font-medium transition-colors border-b-2 ${outfitTab === 'prewedding' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                     >
                        {t.tab_prewedding}
                     </button>
                  </div>
                  
                  {outfitTab === 'traditional' ? (
                     <GridSelector 
                       label="" 
                       value={outfit} 
                       setValue={setOutfit} 
                       options={getTranslatedOptions(OUTFIT_TRADITIONAL)} 
                     />
                  ) : (
                     <GridSelector 
                       label="" 
                       value={outfit} 
                       setValue={setOutfit} 
                       options={getTranslatedOptions(OUTFIT_PREWEDDING)} 
                     />
                  )}
               </div>

               {/* 4.5 Accessories */}
               <GridSelector 
                 label={t.step4_5} 
                 value={accessory} 
                 setValue={setAccessory} 
                 options={getTranslatedOptions(ACCESSORY_OPTIONS)} 
               />

               {/* SECTION 5: BEAUTY / MAKEUP */}
               <GridSelector 
                 label={t.step5} 
                 value={beautyStyle} 
                 setValue={setBeautyStyle} 
                 options={getTranslatedOptions(BEAUTY_OPTIONS)} 
               />
            </div>
         </div>

         {/* GENERATE BUTTON */}
         <div className="sticky bottom-4 z-10">
            <Button 
               onClick={handleGenerate}
               disabled={!selectedImage || status === GenerationStatus.LOADING}
               className="w-full py-5 text-xl font-bold shadow-2xl shadow-rose-300/50 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 border-none rounded-2xl"
            >
               {status === GenerationStatus.LOADING ? (
                  <span className="flex items-center gap-3">
                     <Loader2 className="w-6 h-6 animate-spin" />
                     {t.btn_generating}
                  </span>
               ) : (
                  <span className="flex items-center gap-3">
                     <Sparkles className="w-6 h-6 fill-current" />
                     {t.btn_generate}
                  </span>
               )}
            </Button>
            {!selectedImage && (
               <p className="text-center text-sm text-rose-500 mt-3 font-medium bg-rose-50 py-1.5 rounded-lg border border-rose-100">
                  * {t.select_image_first}
               </p>
            )}
         </div>

      </div>

      {/* VIP UNLOCK MODAL */}
      <AnimatePresence>
        {showDonateModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
            >
              <button 
                 onClick={() => setShowDonateModal(false)}
                 className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors z-10"
              >
                 <X className="w-5 h-5 text-slate-600" />
              </button>

              <div className={`p-6 border-b text-center ${modalTheme.bgHeader} ${modalTheme.borderHeader}`}>
                 <h3 className={`text-xl font-bold flex items-center justify-center gap-2 ${modalTheme.textHeader}`}>
                    {vipTier === 'basic' ? <Battery className="w-6 h-6 fill-current" /> : (vipTier === 'vvip' || vipTier === 'svip' ? <Gem className="w-6 h-6 fill-current" /> : <Crown className="w-6 h-6 fill-current" />)}
                    {tierTitle}
                 </h3>
                 <p className={`text-sm mt-1 ${modalTheme.textSub}`}>
                    {tierDesc}
                 </p>
              </div>

              <div className="p-6 overflow-y-auto">
                 {!showVerificationForm ? (
                    <div className="flex flex-col items-center space-y-5">
                       
                       {/* Package Selector */}
                       <div className="w-full grid grid-cols-2 gap-2">
                          {currentPackages.map((pkg) => (
                             <div 
                                key={pkg.id}
                                onClick={() => setSelectedPackageId(pkg.id)}
                                className={`
                                   cursor-pointer border rounded-xl p-2.5 text-center transition-all relative overflow-hidden
                                   ${selectedPackageId === pkg.id 
                                     ? `${modalTheme.activeBorder} ${modalTheme.activeBg} ring-1 ${modalTheme.activeRing}` 
                                     : 'border-slate-200 hover:border-rose-300 hover:bg-slate-50'}
                                `}
                             >
                                {pkg.discount !== '0%' && (
                                   <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-bl-lg font-bold">
                                      {pkg.discount} {tVip?.discount}
                                   </span>
                                )}
                                <p className="font-bold text-slate-800 text-sm">
                                  {pkg.months === 12 ? `1 ${tVip?.unit_year}` : `${pkg.months} ${tVip?.unit_month}`}
                                </p>
                                <p className={`text-xs font-semibold mt-0.5 ${modalTheme.iconColor}`}>
                                   {(pkg.pricePerMonth / 1000).toLocaleString('vi-VN')}k{tVip?.per_month}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5">
                                   {tVip?.total}: {((pkg.months * pkg.pricePerMonth)/1000).toLocaleString('vi-VN')}k
                                </p>
                             </div>
                          ))}
                       </div>

                       {/* QR Code */}
                       <div className="bg-white p-2 rounded-xl shadow-lg border border-slate-100">
                          <img src={qrUrl} alt="QR Payment" className="w-48 h-48 md:w-56 md:h-56 object-contain" />
                       </div>
                       
                       {/* Transfer Info */}
                       <div className="w-full bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                          <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                             <span className="text-slate-500">Ngân hàng:</span>
                             <span className="font-bold text-slate-800">TPBank</span>
                          </div>
                          <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                             <span className="text-slate-500">Số tài khoản:</span>
                             <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-slate-800 text-base">02632631993</span>
                                <button className="text-rose-500 hover:text-rose-700" title="Copy"><ArrowRight className="w-3 h-3" /></button>
                             </div>
                          </div>
                          <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                             <span className="text-slate-500">Chủ thẻ:</span>
                             <span className="font-bold text-slate-800 uppercase">Duong Duc Vinh</span>
                          </div>
                          <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-2">
                             <span className="text-slate-500">Số tiền:</span>
                             <span className="font-bold text-rose-600 text-lg">{totalPrice.toLocaleString('vi-VN')} đ</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                             <span className="text-slate-500">Nội dung:</span>
                             <span className="font-mono font-bold text-slate-800 bg-yellow-100 px-2 py-1 rounded truncate max-w-[150px]" title={transferContent}>{transferContent}</span>
                          </div>
                          {/* Zalo Contact */}
                          <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-200">
                             <span className="text-slate-500">Zalo Hỗ trợ:</span>
                             <span className="font-bold text-blue-600">0866866320</span>
                          </div>
                       </div>
                       
                       <Button onClick={() => setShowVerificationForm(true)} size="lg" className="w-full bg-green-600 hover:bg-green-700 gap-2 text-base">
                          <CheckCircle className="w-5 h-5" />
                          Đã chuyển khoản / Nhập mã
                       </Button>
                    </div>
                 ) : (
                    <div className="space-y-5">
                       <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-center space-y-2">
                          <p className="text-sm text-slate-700 font-medium">
                             Vui lòng nhập mã kích hoạt Admin đã gửi cho bạn sau khi xác nhận thanh toán.
                          </p>
                          <a 
                             href="https://zalo.me/0866866320" 
                             target="_blank" 
                             rel="noreferrer"
                             className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
                          >
                             <MessageCircle className="w-4 h-4" />
                             Nhắn tin Zalo để nhận mã ngay
                          </a>
                       </div>
                       <div className="space-y-3">
                          <input 
                            type="text" 
                            placeholder="Mã kích hoạt..."
                            className="w-full px-4 py-3 border rounded-xl text-center font-mono uppercase tracking-widest text-lg focus:ring-2 focus:ring-rose-500 outline-none"
                            value={verificationCode}
                            onChange={e => setVerificationCode(e.target.value)}
                          />
                          <Button 
                             size="lg"
                             className="w-full"
                             onClick={() => {
                                const validCodes = ["VIP16", "Q7X9P2LMD8RA"];
                                if (validCodes.includes(verificationCode)) {
                                   alert("Kích hoạt thành công! Vui lòng đăng nhập lại để cập nhật trạng thái VIP.");
                                   setShowDonateModal(false);
                                } else {
                                   alert("Mã không đúng. Vui lòng liên hệ Admin 0866866320.");
                                }
                             }}
                          >
                             Kích Hoạt Ngay
                          </Button>
                          <button 
                             onClick={() => setShowVerificationForm(false)}
                             className="w-full text-slate-500 text-sm hover:text-slate-800 underline mt-2"
                          >
                             Quay lại thông tin thanh toán
                          </button>
                       </div>
                    </div>
                 )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BusinessImageGenerator;