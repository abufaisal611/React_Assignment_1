
import React, { useState, useRef } from 'react';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import * as validators from '../../utils/validators.js';
import { logError } from '../../utils/logger.js';


const AppointmentForm = ({ selectedDoctorId, doctors, onAddAppointment, onClearSelection }) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  
  const referenceIdRef = useRef(null);

  
  React.useEffect(() => {
    if (selectedDoctorId) {
      setDoctorId(String(selectedDoctorId));
    }
  }, [selectedDoctorId]);

  const handleResetForm = () => {
    setPatientName('');
    setPhone('');
    setDoctorId('');
    setDate('');
    setTime('');
    setNote('');
    setErrors({});
    if (referenceIdRef.current) referenceIdRef.current.value = '';
    onClearSelection();
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = {
      patientName: validators.validatePatientName(patientName),
      phone: validators.validatePhone(phone),
      doctorId: validators.validateDoctor(doctorId),
      date: validators.validateDate(date),
      time: validators.validateTime(time),
      note: validators.validateNote(note)
    };

    const activeErrors = Object.keys(validationErrors).reduce((acc, key) => {
      if (validationErrors[key]) acc[key] = validationErrors[key];
      return acc;
    }, {});

    if (Object.keys(activeErrors).length > 0) {
      setErrors(activeErrors);
      return;
    }

    try {
      
      const explicitRefId = referenceIdRef.current ? referenceIdRef.current.value : '';

      const newAppointment = {
        id: Date.now(),
        patientName: patientName.trim(),
        phone: phone.trim(),
        doctorId: parseInt(doctorId, 10),
        date,
        time,
        status: 'Pending',
        note: note.trim(),
        referenceId: explicitRefId
      };

      onAddAppointment(newAppointment);
      setSuccessMessage(`Appointment booked successfully for ${newAppointment.patientName}.`);
      handleResetForm();

      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);

    } catch (err) {
      logError('AppointmentFormSubmit', err);
      setErrors({ global: 'Critical structural processing breakdown occurred inside form pipeline.' });
    }
  };

  const isButtonDisabled = !patientName || !phone || !doctorId || !date || !time;

  return (
    <Card title="Book New Appointment">
      {}
      {successMessage && (
        <div className="mb-4 p-3 bg-[#DCFCE7] border border-[#15803D]/20 text-[#15803D] text-xs font-semibold rounded-lg">
          ✓ {successMessage}
        </div>
      )}

      {errors.global && (
        <div className="mb-4 p-3 bg-[#FEE2E2] border border-[#DC2626]/20 text-[#DC2626] text-xs font-semibold rounded-lg">
          ⚠️ {errors.global}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-sm" noValidate>
        <div>
          <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Patient Name *</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
            placeholder="Enter full name"
          />
          {errors.patientName && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.patientName}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Phone Number *</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
              placeholder="01XXXXXXXXX"
            />
            {errors.phone && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Doctor *</label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A] bg-white"
            >
              <option value="">Choose Practitioner</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id} disabled={!d.available}>
                  {d.name} ({d.department}) {!d.available ? '- Not available' : ''}
                </option>
              ))}
            </select>
            {errors.doctorId && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.doctorId}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
            />
            {errors.date && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.date}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Time *</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
            />
            {errors.time && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.time}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">Note (Optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows="2"
            placeholder="Write a short note..."
            className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
          />
          {errors.note && <p className="text-xs text-[#DC2626] mt-1 font-medium">{errors.note}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">
            Reference Document ID <span className="lowercase font-normal text-slate-400">(Uncontrolled Input Example)</span>
          </label>
          <input
            type="text"
            ref={referenceIdRef}
            placeholder="REF-XXXXX"
            className="w-full p-2.5 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] text-sm text-[#0F172A]"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button 
            type="submit" 
            variant="primary" 
            disabled={isButtonDisabled}
            className="flex-1"
          >
            Book Appointment
          </Button>
          <Button 
            type="button" 
            variant="secondary" 
            onClick={handleResetForm}
          >
            Reset
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default AppointmentForm;