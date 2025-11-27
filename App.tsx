import React, { useState, useEffect } from 'react';
import BusinessImageGenerator from './components/BusinessImageGenerator';
import LoginScreen from './components/LoginScreen';
import AdminDashboard from './components/AdminDashboard';
import { Sparkles, HeartHandshake, LogOut, User as UserIcon, ShieldCheck, LayoutDashboard, Palette, Crown } from 'lucide-react';
import { LANGUAGES } from './translations';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [language, setLanguage] = useState('vi');

  useEffect(() => {
    // Check local storage for user session
    const storedUser = localStorage.getItem('wedding_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        
        // --- Re-validate Trial Status ---
        // If user is on trial, check if 24h passed. If so, remove VIP status.
        if (parsedUser && !parsedUser.role.includes('admin') && parsedUser.isTrial) {
             const ONE_DAY_MS = 24 * 60 * 60 * 1000;
             const now = Date.now();
             const joinedAt = parsedUser.createdAt || 0;
             if (now - joinedAt >= ONE_DAY_MS) {
                // Expire the trial
                parsedUser.isVip = false;
                parsedUser.isTrial = false;
                // Update local storage
                localStorage.setItem('wedding_user', JSON.stringify(parsedUser));
             }
        }

        setCurrentUser(parsedUser);
        // Nếu là admin, mặc định vào Dashboard lần đầu load trang
        if (parsedUser.role === 'admin') {
          setShowAdminDashboard(true);
        }
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setShowAdminDashboard(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('wedding_user');
    setCurrentUser(null);
    setShowAdminDashboard(false);
  };

  if (loading) return null;

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-rose-500 p-2 rounded-xl shadow-lg shadow-rose-200">
              <HeartHandshake className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-900 leading-none">
                16 Studio <span className="text-rose-600">Wedding</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mt-1">
                AI Wedding Concept
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             {/* Language Selector in Header - Visible on Mobile too */}
             <div className="flex items-center gap-1">
                {LANGUAGES.map(lang => (
                   <button
                     key={lang.code}
                     onClick={() => setLanguage(lang.code)}
                     className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${language === lang.code ? 'ring-2 ring-rose-500 bg-rose-50' : 'opacity-70 hover:opacity-100'}`}
                     title={lang.label}
                   >
                     <span className="text-sm">{lang.flag}</span>
                   </button>
                ))}
             </div>

             <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

             {/* Admin Switcher Button */}
             {isAdmin && (
               <button
                 onClick={() => setShowAdminDashboard(!showAdminDashboard)}
                 className={`
                   hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all
                   ${showAdminDashboard 
                     ? 'bg-rose-600 text-white shadow-md hover:bg-rose-700' 
                     : 'bg-slate-800 text-white shadow-md hover:bg-slate-900'}
                 `}
               >
                 {showAdminDashboard ? (
                   <>
                     <Palette className="w-4 h-4" />
                     <span>Vào Tạo Ảnh VIP</span>
                   </>
                 ) : (
                   <>
                     <LayoutDashboard className="w-4 h-4" />
                     <span>Quản Lý Admin</span>
                   </>
                 )}
               </button>
             )}

             {!isAdmin && (
               <div className="hidden md:flex items-center gap-2 text-xs font-medium text-rose-600 bg-rose-50 px-3 py-1.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>Powered by Gemini</span>
               </div>
             )}

             <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

             <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                   <span className="text-sm font-bold text-slate-800">{currentUser.name || currentUser.phone}</span>
                   <span className="text-[10px] text-slate-500 uppercase tracking-wide">
                     {isAdmin ? 'ADMINISTRATOR' : (currentUser.isVip ? (currentUser.isTrial ? 'VIP TRIAL' : 'VIP MEMBER') : 'Member')}
                   </span>
                </div>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center border ${isAdmin ? 'bg-rose-100 border-rose-200' : (currentUser.isVip ? 'bg-amber-100 border-amber-200' : 'bg-slate-100 border-slate-200')}`}>
                   {isAdmin ? <ShieldCheck className="w-5 h-5 text-rose-600" /> : (currentUser.isVip ? <Crown className="w-5 h-5 text-amber-500" /> : <UserIcon className="w-5 h-5 text-slate-500" />)}
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-rose-600 transition-colors"
                  title="Đăng xuất"
                >
                  <LogOut className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 sm:px-6 pt-8 pb-12">
        {/* Mobile Admin Switcher */}
        {isAdmin && (
          <div className="md:hidden mb-6">
            <button
               onClick={() => setShowAdminDashboard(!showAdminDashboard)}
               className={`
                 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all shadow-sm
                 ${showAdminDashboard 
                   ? 'bg-rose-600 text-white' 
                   : 'bg-slate-800 text-white'}
               `}
             >
               {showAdminDashboard ? (
                 <>
                   <Palette className="w-4 h-4" />
                   <span>Chuyển sang Tạo Ảnh VIP</span>
                 </>
               ) : (
                 <>
                   <LayoutDashboard className="w-4 h-4" />
                   <span>Chuyển sang Quản Lý Admin</span>
                 </>
               )}
             </button>
          </div>
        )}

        {/* Conditional Rendering */}
        {isAdmin && showAdminDashboard ? (
          <AdminDashboard />
        ) : (
          <BusinessImageGenerator currentUser={currentUser} language={language} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-2">
          <p className="font-bold text-slate-900 tracking-wider uppercase text-sm">16 Studio Wedding Concept</p>
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Wedding AI. Design by Duc Vinh 16 Entertainment.</p>
        </div>
      </footer>
    </div>
  );
}