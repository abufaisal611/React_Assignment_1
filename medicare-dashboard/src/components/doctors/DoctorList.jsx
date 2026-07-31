
import React from 'react';
import DoctorCard from './DoctorCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';

const DoctorList = ({ doctors, selectedDoctorId, onSelectDoctor }) => {
  if (doctors.length === 0) {
    return (
      <EmptyState 
        message="No doctor found" 
        subtitle="Try a different search or department filter." 
      />
    );
  }

  return (
    <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
      {}
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          isSelected={selectedDoctorId === doctor.id}
          onSelect={onSelectDoctor}
        />
      ))}
    </div>
  );
};

export default DoctorList;