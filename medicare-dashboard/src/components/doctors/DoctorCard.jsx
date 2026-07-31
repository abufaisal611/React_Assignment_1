
import React from 'react';
import { formatCurrency } from '../../utils/format.js';

const DoctorCard = ({ doctor, isSelected, onSelect }) => {
  const { name, department, specialization, visitingFee, available } = doctor;

  
  const initials = name.split(' ').filter(n => n !== 'Dr.').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'DR';

  return (
    <div 
      className={`border rounded-xl p-4 transition-all flex items-start gap-4 bg-white hover:border-[#0F766E] hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)] ${
        isSelected 
          ? 'bg-[#CCFBF1] border-[#0F766E] ring-1 ring-[#0F766E]' 
          : 'border-[#E2E8F0]'
      }`}
    >
      <div className="w-10 h-10 rounded-lg bg-[#CCFBF1] text-[#0F766E] font-bold text-xs flex items-center justify-center border border-[#E2E8F0] shrink-0">
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <h4 className="text-sm font-semibold text-[#0F172A] truncate">{name}</h4>
          {!available && (
            <span className="bg-[#FEE2E2] text-[#B91C1C] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Not available
            </span>
          )}
        </div>
        
        <p className="text-xs text-[#64748B] font-medium">{department} • <span className="font-normal">{specialization}</span></p>
        <p className="text-xs font-semibold text-[#0F172A] mt-2">Fee: <span className="font-medium text-[#64748B]">{formatCurrency(visitingFee)}</span></p>
      </div>

      {}
      <button
        type="button"
        disabled={!available}
        onClick={() => onSelect(doctor.id)}
        className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
          isSelected
            ? 'bg-[#0F766E] text-white border-[#0F766E] cursor-default'
            : available
              ? 'bg-white border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer'
              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-60'
        }`}
      >
        {isSelected ? 'Selected' : 'Select'}
      </button>
    </div>
  );
};

export default DoctorCard;