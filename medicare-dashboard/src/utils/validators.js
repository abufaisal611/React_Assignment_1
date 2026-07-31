
export const validatePatientName = (name) => {
  if (!name || name.trim().length < 3) {
    return 'Patient name must be at least 3 characters.';
  }
  return '';
};

export const validatePhone = (phone) => {
  const phoneRegex = /^01\d{9}$/;
  if (!phone || !phoneRegex.test(phone)) {
    return 'Enter a valid 11-digit phone number.';
  }
  return '';
};

export const validateDoctor = (doctorId) => {
  if (!doctorId) {
    return 'Please select a doctor.';
  }
  return '';
};

export const validateDate = (dateStr) => {
  if (!dateStr) return 'Appointment date cannot be in the past.';
  
  const inputDate = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (inputDate < today) {
    return 'Appointment date cannot be in the past.';
  }
  return '';
};

export const validateTime = (time) => {
  if (!time) {
    return 'Please select a time.';
  }
  return '';
};

export const validateNote = (note) => {
  if (note && note.length > 200) {
    return 'Note cannot exceed 200 characters.';
  }
  return '';
};