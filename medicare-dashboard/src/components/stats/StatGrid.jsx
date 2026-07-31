
import React from 'react';
import StatCard from './StatCard.jsx';

const StatGrid = ({ appointments, doctors }) => {
  const totalDoctors = String(doctors.length).padStart(2, '0');
  const totalAppointments = String(appointments.length).padStart(2, '0');
  
  const pendingCount = String(appointments.filter(a => a.status === 'Pending').length).padStart(2, '0');
  const completedCount = String(appointments.filter(a => a.status === 'Completed').length).padStart(2, '0');

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <StatCard icon="🩺" label="Total Doctors" value={totalDoctors} />
      <StatCard icon="📅" label="Total Appointments" value={totalAppointments} />
      <StatCard icon="⏳" label="Pending Appointments" value={pendingCount} />
      <StatCard icon="✅" label="Completed Appointments" value={completedCount} />
    </div>
  );
};

export default StatGrid;