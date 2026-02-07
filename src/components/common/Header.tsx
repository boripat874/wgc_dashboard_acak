'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
// import { LogOut } from 'lucide-react'; // อย่าลืม npm install lucide-react

interface HeaderProps {
  date_start: string;
  date_end: string;
  onChangePeriod: (value: string) => void;
  onChangeDate_start: (value: string) => void;
  onChangeDate_end: (value: string) => void;
  pagereport?: boolean; // prop เช็คว่าเป็นหน้า Report หรือไม่
}

const Header: React.FC<HeaderProps> = ({
  date_start,
  date_end,
  onChangePeriod,
  onChangeDate_start,
  onChangeDate_end,
  pagereport = false
}) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // ลบ Token (ถ้ามี) แล้วเด้งไปหน้า Login หรือหน้าแรก
    localStorage.removeItem('token');
    router.push('/login'); 
  };

  // Helper function เพื่อดูว่าเมนูไหน Active อยู่
  const isActive = (path: string) => pathname.includes(path);

  return (
    <header className="w-full bg-white shadow-md p-4 flex flex-col xl:flex-row justify-between items-center gap-4 z-50">
      
      {/* 1. Logo Section */}
      <div className="flex items-center gap-4 min-w-[200px]">
        {/* ใส่รูป Logo ใน public/Logo.png หรือเปลี่ยน path ตามจริง */}
        <div className="w-[50px] h-[50px] relative">
            {/* <Image 
                src="/report/Logo.png" // ตรวจสอบว่ามีไฟล์นี้ในโฟลเดอร์ public
                alt="WGC Logo" 
                fill
                className="object-contain"
                priority
            /> */}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-[#000000] leading-none">WGC Dashboard</h1>
          <p className="text-xs text-gray-500 font-medium">World's Best Hydrolyzed Starch</p>
        </div>
      </div>

      {/* 2. Navigation Menu */}
      <nav className="flex gap-2 sm:gap-4 text-sm font-bold text-gray-600 bg-gray-100 p-1 rounded-full">
        <Link 
            href="/dashboard/alkali" 
            className={`px-6 py-2 rounded-full transition-all duration-300 ${isActive('/alkali') ? 'bg-[#B162AF] text-white shadow-md' : 'hover:bg-white hover:text-[#B162AF]'}`}
        >
            Alkaline (NaOH)
        </Link>
        <Link 
            href="/dashboard/acid" 
            className={`px-6 py-2 rounded-full transition-all duration-300 ${isActive('/acid') ? 'bg-[#B9792B] text-white shadow-md' : 'hover:bg-white hover:text-[#B9792B]'}`}
        >
            Acid (HCI)
        </Link>
        <Link 
            href="/dashboard/report" 
            className={`px-6 py-2 rounded-full transition-all duration-300 ${isActive('/report') ? 'bg-[#414141] text-white shadow-md' : 'hover:bg-white hover:text-[#414141]'}`}
        >
            Report
        </Link>
      </nav>

      {/* 3. Controls (Date Picker & User) */}
      <div className="flex items-center gap-4">
        
        {/* แสดงตัวเลือกวันที่เฉพาะหน้า Dashboard (ไม่ใช่หน้า Report) */}
        {!pagereport && (
            <div className="hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 p-2 rounded-lg shadow-sm">
                <select 
                    className="bg-transparent text-sm font-semibold text-gray-700 outline-none cursor-pointer"
                    onChange={(e) => onChangePeriod(e.target.value)}
                    defaultValue="today"
                >
                    <option value="today">Today</option>
                    {/* <option value="yesterday">Yesterday</option> */}
                    <option value="this7days">This Week</option>
                    <option value="thismonth">This Month</option>
                </select>
                <div className="w-[1px] h-4 bg-gray-300 mx-1"></div>
                <div className="flex items-center gap-1">
                    <input 
                        type="date" 
                        value={date_start} 
                        onChange={(e) => {
                            onChangePeriod("bydate")
                            onChangeDate_start(e.target.value)
                        }}
                        className="bg-transparent text-xs text-gray-600 outline-none"
                    />
                    <span className="text-gray-400">-</span>
                    <input 
                        type="date" 
                        value={date_end}
                        onChange={(e) => {
                            onChangePeriod("bydate")
                            onChangeDate_end(e.target.value)
                        }}
                        className="bg-transparent text-xs text-gray-600 outline-none"
                    />
                </div>
            </div>
        )}

        {/* User / Logout */}
        {/* <div className="flex items-center gap-3 pl-4 border-l">
            <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-gray-700">Admin User</p>
                <p className="text-[10px] text-green-500">● Online</p>
            </div>
            <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                title="Sign Out"
            >
                <LogOut size={20} />
            </button>
        </div> */}
      </div>
    </header>
  );
};

export default Header;