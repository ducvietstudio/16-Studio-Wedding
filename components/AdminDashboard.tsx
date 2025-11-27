import React, { useEffect, useState } from 'react';
import { GOOGLE_SCRIPT_URL } from '../constants';
import { Button } from './ui/Button';
import { Loader2, RefreshCw, Search, ShieldCheck, DollarSign, Users, Crown, TrendingUp } from 'lucide-react';

interface UserData {
  name: string;
  phone: string;
  email?: string;
  password: string;
  zalo?: string; // Legacy support
  facebook: string;
  date: string;
  vipPackage?: string;
  vipPrice?: string; // Stored as string or number in JSON
  startDate?: string;
  endDate?: string;
}

// Helper Card Component
const StatsCard = ({ title, value, icon: Icon, colorClass }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h4 className="text-2xl font-bold text-slate-900">{value}</h4>
    </div>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Stats
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [vipCount, setVipCount] = useState(0);

  const fetchData = async () => {
    setIsLoading(true);
    let allUsers: UserData[] = [];

    // 1. Fetch from Local Storage (Demo/Backup DB)
    try {
      const localData = localStorage.getItem('wedding_registrations_db');
      if (localData) {
        const parsedLocal = JSON.parse(localData);
        if (Array.isArray(parsedLocal)) {
          allUsers = [...parsedLocal];
        }
      }
    } catch (e) {
      console.warn("Failed to read local mock db", e);
    }

    // 2. Fetch from Google Sheets (Production)
    if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('http') && !GOOGLE_SCRIPT_URL.includes('...')) {
      try {
        const response = await fetch(GOOGLE_SCRIPT_URL);
        if (response.ok) {
          const sheetData = await response.json();
          if (Array.isArray(sheetData)) {
            allUsers = [...allUsers, ...sheetData];
          }
        }
      } catch (error) {
        console.error("Error fetching data from Sheet (Ignored):", error);
      }
    }

    // Deduplicate based on Phone + Date
    const uniqueUsers = Array.from(new Map(allUsers.map(item => [item.phone + item.date, item])).values());
    const reversedData = uniqueUsers.reverse();

    // Calculate Stats
    let revenue = 0;
    let vips = 0;
    reversedData.forEach(u => {
      if (u.vipPrice) revenue += Number(u.vipPrice);
      if (u.vipPackage) vips++;
    });

    setTotalRevenue(revenue);
    setVipCount(vips);
    setUsers(reversedData);
    setFilteredUsers(reversedData);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const results = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm) ||
      (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredUsers(results);
  }, [searchTerm, users]);

  return (
    <div className="max-w-7xl mx-auto p-6 bg-slate-50 min-h-screen">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-rose-600" />
            Admin Dashboard
          </h1>
          <p className="text-slate-500 text-sm">Quản lý thành viên & Doanh thu</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
             <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
             <input 
                type="text" 
                placeholder="Tìm tên, SĐT, Email..." 
                className="w-full pl-9 pr-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-rose-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>
          <Button onClick={fetchData} variant="secondary" className="gap-2">
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Làm mới
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard 
           title="Tổng Thành Viên" 
           value={users.length} 
           icon={Users} 
           colorClass="bg-blue-500" 
        />
        <StatsCard 
           title="Thành Viên VIP" 
           value={vipCount} 
           icon={Crown} 
           colorClass="bg-amber-500" 
        />
        <StatsCard 
           title="Doanh Thu Ước Tính" 
           value={`${(totalRevenue/1000000).toFixed(1)}M VNĐ`} 
           icon={TrendingUp} 
           colorClass="bg-green-500" 
        />
      </div>

      <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-rose-500" />
            <p>Đang tải dữ liệu...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-xs border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Gói Đăng Ký</th>
                  <th className="px-6 py-4">Khách Hàng</th>
                  <th className="px-6 py-4">Liên Hệ</th>
                  <th className="px-6 py-4">Facebook</th>
                  <th className="px-6 py-4">Ngày Đăng Ký</th>
                  <th className="px-6 py-4">Hết Hạn</th>
                  <th className="px-6 py-4 text-right">Thanh Toán</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        {user.vipPackage ? (
                          <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold border border-amber-200">
                            VIP {user.vipPackage}
                          </span>
                        ) : (
                          <span className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-xs font-bold">
                            Miễn Phí
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                         <p className="font-medium text-slate-900">{user.name}</p>
                         <p className="text-xs text-slate-400 font-mono">PWD: {user.password}</p>
                      </td>
                      <td className="px-6 py-4">
                         <p className="text-rose-600 font-mono font-medium">{user.phone}</p>
                         <p className="text-slate-500 text-xs">{user.email}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-600 max-w-xs truncate">
                        {user.facebook ? (
                          <a href={user.facebook} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
                            Link Profile
                          </a>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs">{user.startDate || user.date}</td>
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs">
                         {user.endDate ? (
                            <span className="text-green-600 font-medium">{user.endDate}</span>
                         ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-700">
                         {user.vipPrice ? Number(user.vipPrice).toLocaleString() : '0'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                      Không tìm thấy dữ liệu nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-right text-xs text-slate-400">
        Tổng số: {filteredUsers.length} khách hàng
        <span className="block mt-1 italic text-[10px] text-slate-300">
           Data Source: Local Storage & Google Sheets
        </span>
      </div>
    </div>
  );
}
