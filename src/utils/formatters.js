import { format, parseISO, formatDistanceToNow } from 'date-fns';

// Format date to readable string
export const formatDate = (dateString) => {
  if (!dateString) return '';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, 'MMM dd, yyyy @ hh:mm a');
  } catch {
    return dateString;
  }
};

// Format date for input field
export const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return format(date, "yyyy-MM-dd'T'HH:mm");
  } catch {
    return '';
  }
};

// Get relative time
export const getRelativeTime = (dateString) => {
  if (!dateString) return '';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return dateString;
  }
};

// Format number with commas
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// Format booking status
export const formatBookingStatus = (status) => {
  if (!status) return '';
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

// Get status badge color
export const getStatusColor = (status) => {
  const statusMap = {
    CONFIRMED: 'success',
    PENDING: 'warning',
    CANCELLED: 'danger',
  };
  return statusMap[status] || 'default';
};
