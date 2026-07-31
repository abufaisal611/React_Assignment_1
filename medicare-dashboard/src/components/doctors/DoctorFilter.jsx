
import React from 'react';

const DoctorFilter = ({ departments, activeDepartment, onSelectDepartment, searchTerm, onSearchChange }) => {
  return (
    <div className="space-y-4">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search doctor by name..."
          className="w-full pl-9 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A] placeholder-slate-400 bg-white"
        />
      </div>
      
      <div className="flex flex-wrap gap-2">
        {departments.map((dept) => {
          const isActive = activeDepartment === dept;
          return (
            <button
              key={dept}
              onClick={() => onSelectDepartment(dept)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-sm'
                  : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9]'
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DoctorFilter;