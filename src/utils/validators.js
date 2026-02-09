// Form validation utilities

export const validators = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Phone number validation (basic)
  isValidPhone: (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone && phone.length >= 10 && phoneRegex.test(phone);
  },

  // Required field validation
  isRequired: (value) => {
    if (typeof value === 'string') {
      return value.trim().length > 0;
    }
    return value !== null && value !== undefined && value !== '';
  },

  // Number validation
  isValidNumber: (value) => {
    return !isNaN(value) && value !== '';
  },

  // Positive number validation
  isPositiveNumber: (value) => {
    return !isNaN(value) && Number(value) > 0;
  },

  // Date validation (must be in future)
  isFutureDate: (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    return date > now;
  },

  // Capacity validation
  isValidCapacity: (capacity) => {
    return !isNaN(capacity) && Number(capacity) > 0 && Number(capacity) <= 10000;
  },
};

// Validate user form
export const validateUserForm = (formData) => {
  const errors = {};

  if (!validators.isRequired(formData.email)) {
    errors.email = 'Email is required';
  } else if (!validators.isValidEmail(formData.email)) {
    errors.email = 'Invalid email format';
  }

  if (!validators.isRequired(formData.firstName)) {
    errors.firstName = 'First name is required';
  }

  if (!validators.isRequired(formData.lastName)) {
    errors.lastName = 'Last name is required';
  }

  if (!validators.isRequired(formData.phoneNumber)) {
    errors.phoneNumber = 'Phone number is required';
  } else if (!validators.isValidPhone(formData.phoneNumber)) {
    errors.phoneNumber = 'Invalid phone number format';
  }

  return errors;
};

// Validate event form
export const validateEventForm = (formData) => {
  const errors = {};

  if (!validators.isRequired(formData.event_name)) {
    errors.event_name = 'Event name is required';
  }

  if (!validators.isRequired(formData.event_description)) {
    errors.event_description = 'Event description is required';
  }

  if (!validators.isRequired(formData.event_date_time)) {
    errors.event_date_time = 'Event date and time is required';
  } else if (!validators.isFutureDate(formData.event_date_time)) {
    errors.event_date_time = 'Event date must be in the future';
  }

  if (!validators.isRequired(formData.capacity)) {
    errors.capacity = 'Capacity is required';
  } else if (!validators.isValidCapacity(formData.capacity)) {
    errors.capacity = 'Capacity must be between 1 and 10000';
  }

  if (!validators.isRequired(formData.location)) {
    errors.location = 'Location is required';
  }

  return errors;
};

// Validate booking form
export const validateBookingForm = (formData) => {
  const errors = {};

  if (!validators.isRequired(formData.userId)) {
    errors.userId = 'User is required';
  }

  if (!validators.isRequired(formData.eventId)) {
    errors.eventId = 'Event is required';
  }

  if (!validators.isRequired(formData.numberOfTickets)) {
    errors.numberOfTickets = 'Number of tickets is required';
  } else if (!validators.isPositiveNumber(formData.numberOfTickets)) {
    errors.numberOfTickets = 'Number of tickets must be greater than 0';
  }

  return errors;
};
