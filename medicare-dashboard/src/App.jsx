
import React, { useState } from 'react';
import { doctors as seedDoctors } from './data/doctors.js';
import { appointments as seedAppointments } from './data/appointments.js';
import Header from './components/layout/Header.jsx';
import PageContainer from './components/layout/PageContainer.jsx';
import StatGrid from './components/stats/StatGrid.jsx';
import DoctorPanel from './components/doctors/DoctorPanel.jsx';
import DoctorList from './components/doctors/DoctorList.jsx';
import AppointmentForm from './components/appointments/AppointmentForm.jsx';
import AppointmentList from './components/appointments/AppointmentList.jsx';
import ErrorBoundary from './components/error/ErrorBoundary.jsx';
import { logInfo } from './utils/logger.js';

const App = () => {
  // [REQ-3] Lifting state up: Unified global state structures declared at the master application container level
  const [doctors] = useState(seedDoctors);
  const [appointments, setAppointments] = useState(seedAppointments);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  // [REQ-4] Passing callback methods to children handles flow orchestration seamlessly
  const handleSelectDoctor = (id) => {
    setSelectedDoctorId(id);
    logInfo('StateManagementFlow', `Doctor ID ${id} focused for form synchronization allocation.`);
  };

  const handleAddAppointment = (newApp) => {
    setAppointments((prev) => [newApp, ...prev]);
    logInfo('StateManagementFlow', `Successfully appended appointment entry ID: ${newApp.id} inside memory.`);
  };

  const handleStatusChange = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
    logInfo('StateManagementFlow', `Shifted record entry status ID: ${id} to state: ${newStatus}.`);
  };

  const handleDeleteAppointment = (id) => {
    setAppointments((prev) => prev.filter((app) => app.id !== id));
    logInfo('StateManagementFlow', `Evicted appointment entry record item ID: ${id} out of memory array.`);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-[#0F172A] flex flex-col antialiased">
      <Header />
      
      <PageContainer>
        {/* Dynamic calculation board parameters mapped directly via props pipelines */}
        <StatGrid appointments={appointments} doctors={doctors} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          
          {/* Left Layout Container Column */}
          <div className="lg:col-span-2">
            {/* [REQ-9] Prop Drilling Solution via Component Composition framework: 
                Instead of forcing raw hooks across multiple layers, DoctorPanel acts as an intermediary container 
                handling internal filter metrics, which injects processed arrays down directly to the inner layout. */}
            <DoctorPanel doctors={doctors}>
              <DoctorList 
                selectedDoctorId={selectedDoctorId} 
                onSelectDoctor={handleSelectDoctor} 
              />
            </DoctorPanel>
          </div>

          {/* Right Layout Container Column */}
          <div className="lg:col-span-3 space-y-6">
            <AppointmentForm
              selectedDoctorId={selectedDoctorId}
              doctors={doctors}
              onAddAppointment={handleAddAppointment}
              onClearSelection={() => setSelectedDoctorId(null)}
            />
            
            {/* Isolated Section Operational Error Layer to protect main window view contexts */}
            <ErrorBoundary>
              <AppointmentList
                appointments={appointments}
                doctors={doctors}
                onStatusChange={handleStatusChange}
                onDelete={handleDeleteAppointment}
              />
            </ErrorBoundary>
          </div>

        </div>
      </PageContainer>

      <footer className="mt-auto py-5 border-t border-[#E2E8F0] bg-white text-center text-xs text-[#64748B] font-medium tracking-wide">
        MediCare Clinic © 2026 | Built with React
      </footer>
    </div>
  );
};

export default App;