
import React from 'react';

const EmptyState = ({ message = 'No entries found', subtitle }) => {
  return (
    <div className="py-12 px-4 text-center border-2 border-dashed border-[#E2E8F0] rounded-xl bg-slate-50/50">
      <div className="text-2xl mb-2 text-slate-400 select-none">🔍</div>
      <p className="text-sm font-medium text-[#0F172A]">{message}</p>
      {subtitle && <p className="text-xs text-[#64748B] mt-1">{subtitle}</p>}
    </div>
  );
};

export default EmptyState;