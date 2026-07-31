// src/components/appointments/AppointmentList.jsx
import React, { useState } from 'react';
import Card from '../ui/Card.jsx';
import AppointmentRow from './AppointmentRow.jsx';
import EmptyState from '../ui/EmptyState.jsx';

const AppointmentList = ({ appointments, doctors, onStatusChange, onDelete }) => {
  const [statusFilter, setStatusFilter] = useState('All');

  const filterOptions = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

  const getCount = (status) => {
    if (status === 'All') return appointments.length;
    return appointments.filter(a => a.status === status).length;
  };

  // Sort: Newest dynamic elements appear first inside operational rendering stack grids
  const processedAppointments = [...appointments]
    .sort((a, b) => b.id - a.id)
    .filter(a => statusFilter === 'All' || a.status === statusFilter);

  const listBadgeCountElement = (
    <div className="w-5 h-5 rounded-full bg-[#CCFBF1] text-[#0F766E] text-[11px] font-bold flex items-center justify-center">
      {processedAppointments.length}
    </div>
  );

  return (
    <Card title="Appointments" action={listBadgeCountElement} className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-3">
        {filterOptions.map((status) => {
          const isActive = statusFilter === status;
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-sm'
                  : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9]'
              }`}
            >
              {status} ({getCount(status)})
            </button>
          );
        })}
      </div>

      {/* [REQ-2a] Conditional Rendering style: Ternary operational allocation rendering out EmptyState boxes */}
      {processedAppointments.length === 0 ? (
        <EmptyState 
          message="No appointments yet" 
          subtitle="Book the first one from the form above or adjust your active category filter." 
        />
      ) : (
        <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-[#E2E8F0] text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Date & Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {/* [REQ-1] Render iterative elements via mapping configurations */}
              {processedAppointments.map((app) => {
                const associatedDoctor = doctors.find(d => d.id === app.doctorId);
                return (
                  <AppointmentRow
                    key={app.id}
                    appointment={app}
                    doctor={associatedDoctor}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default AppointmentList;