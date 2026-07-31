
import React from 'react';

const StatCard = ({ icon, label, value }) => {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-[#CCFBF1] flex items-center justify-center text-xl text-[#0F766E]">
        {icon}
      </div>
      <div>
        <span className="block text-[13px] font-medium text-[#64748B] uppercase tracking-[0.04em]">{label}</span>
        <span className="text-[28px] font-bold text-[#0F172A] leading-none mt-1 block">{value}</span>
      </div>
    </div>
  );
};

export default StatCard;