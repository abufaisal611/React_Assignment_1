
import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0F766E] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';
  
  const variants = {
    primary: 'bg-[#0F766E] text-white hover:bg-[#0F766E]/90',
    secondary: 'bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9]',
    danger: 'bg-[#DC2626] text-white hover:bg-[#DC2626]/90'
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;