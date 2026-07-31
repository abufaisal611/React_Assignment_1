
import React from 'react';

const Badge = ({ variant, children, className = '' }) => {
  const variants = {
    Pending: 'bg-[#FEF3C7] text-[#B45309]',
    Confirmed: 'bg-[#DBEAFE] text-[#1D4ED8]',
    Completed: 'bg-[#DCFCE7] text-[#15803D]',
    Cancelled: 'bg-[#FEE2E2] text-[#B91C1C]',
    Danger: 'bg-[#FEE2E2] text-[#DC2626]'
  };

  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${variants[variant] || 'bg-slate-100 text-slate-700'} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;