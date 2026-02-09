import axiosInstance from './axiosConfig';

const eventService = {
  // Create a new event
  createEvent: async (eventData) => {
    const response = await axiosInstance.post('/api/events', eventData);
    return response.data;
  },

  // Get all events
  getAllEvents: async () => {
    const response = await axiosInstance.get('/api/events');
    return response.data;
  },

  // Get available events (with capacity)
  getAvailableEvents: async () => {
    const response = await axiosInstance.get('/api/events/available');
    return response.data;
  },

  // Get event by ID
  getEventById: async (id) => {
    const response = await axiosInstance.get(`/api/events/${id}`);
    return response.data;
  },

  // Update event
  updateEvent: async (id, eventData) => {
    const response = await axiosInstance.put(`/api/events/${id}`, eventData);
    return response.data;
  },

  // Delete event
  deleteEvent: async (id) => {
    await axiosInstance.delete(`/api/events/${id}`);
  },
};

export default eventService;
