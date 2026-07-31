
import React from 'react';

// [REQ-5] Component Composition: Generic box using children injection
const Card = ({ title, action, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-all ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-4">
          {title && <h3 className="text-base font-semibold text-[#0F172A]">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
};

export default Card;