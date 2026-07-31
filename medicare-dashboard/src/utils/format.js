
export const formatCurrency = (amount) => {
  return `৳ ${Number(amount).toLocaleString('en-BD')}`;
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export const formatTime = (timeString) => {
  if (!timeString) return '';
  const [hour, minute] = timeString.split(':');
  const H = parseInt(hour, 10);
  const ampm = H >= 12 ? 'PM' : 'AM';
  const formattedHour = H % 12 || 12;
  return `${formattedHour}:${minute} ${ampm}`;
};