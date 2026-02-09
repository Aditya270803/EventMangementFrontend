import axiosInstance from './axiosConfig';

const bookingService = {
  // Create a new booking
  createBooking: async (bookingData) => {
    const response = await axiosInstance.post('/api/bookings', bookingData);
    return response.data;
  },

  // Get all bookings
  getAllBookings: async () => {
    const response = await axiosInstance.get('/api/bookings');
    return response.data;
  },

  // Get booking by ID
  getBookingById: async (id) => {
    const response = await axiosInstance.get(`/api/bookings/${id}`);
    return response.data;
  },

  // Get bookings by user ID
  getBookingsByUser: async (userId) => {
    const response = await axiosInstance.get(`/api/bookings/user/${userId}`);
    return response.data;
  },

  // Get bookings by event ID
  getBookingsByEvent: async (eventId) => {
    const response = await axiosInstance.get(`/api/bookings/event/${eventId}`);
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (id) => {
    const response = await axiosInstance.put(`/api/bookings/${id}/cancel`);
    return response.data;
  },

  // Delete booking
  deleteBooking: async (id) => {
    await axiosInstance.delete(`/api/bookings/${id}`);
  },
};

export default bookingService;
