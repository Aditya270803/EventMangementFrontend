import axiosInstance from './axiosConfig';

const userService = {
  // Register a new user
  registerUser: async (userData) => {
    const response = await axiosInstance.post('/api/users/register', userData);
    return response.data;
  },

  // Get all users
  getAllUsers: async () => {
    const response = await axiosInstance.get('/api/users');
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await axiosInstance.get(`/api/users/${id}`);
    return response.data;
  },

  // Get user by email
  getUserByEmail: async (email) => {
    const response = await axiosInstance.get(`/api/users/email/${email}`);
    return response.data;
  },

  // Update user
  updateUser: async (id, userData) => {
    const response = await axiosInstance.put(`/api/users/${id}`, userData);
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    await axiosInstance.delete(`/api/users/${id}`);
  },
};

export default userService;
