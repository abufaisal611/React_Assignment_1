
import React from 'react';
import CrashTest from '../error/CrashTest.jsx';

const Header = () => {
  return (
    <header className="h-[72px] bg-white border-b border-[#E2E8F0] px-6 sticky top-0 z-40 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <div className="max-w-[1200px] h-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center font-bold text-white text-base">
            M
          </div>
          <span className="text-[20px] font-bold text-[#0F172A]">MediCare Clinic</span>
          <span className="text-xs text-[#64748B] ml-2 hidden sm:inline border-l border-[#E2E8F0] pl-3">
            Front Desk Dashboard
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-xs text-[#64748B] hidden md:inline">
            {}
            {(() => {
              const currentHour = new Date().getHours();
              if (currentHour < 12) return '🌅 Morning Duty Shift';
              if (currentHour < 18) return '☀️ Afternoon Duty Shift';
              return '🌙 Night Duty Shift';
            })()}
          </span>
          <CrashTest />
        </div>
      </div>
    </header>
  );
};

export default Header;