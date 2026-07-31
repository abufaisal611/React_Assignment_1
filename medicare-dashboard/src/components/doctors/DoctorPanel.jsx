// src/components/doctors/DoctorPanel.jsx
import React, { useState } from 'react';
import Card from '../ui/Card.jsx';
import DoctorFilter from './DoctorFilter.jsx';

const DoctorPanel = ({ doctors, children }) => {
  const [activeDepartment, setActiveDepartment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  
  const departments = ['All', ...new Set(doctors.map(d => d.department))];

  
  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = activeDepartment === 'All' || doc.department === activeDepartment;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  
  const childrenWithRenderProps = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, { doctors: filteredDoctors });
    }
    return child;
  });

  return (
    <Card title="Our Doctors" className="space-y-4">
      <DoctorFilter
        departments={departments}
        activeDepartment={activeDepartment}
        onSelectDepartment={setActiveDepartment}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <div className="pt-2">
        {childrenWithRenderProps}
      </div>
    </Card>
  );
};

export default DoctorPanel;