import { authServiceClient } from '../lib/httpClient';

interface GetUsersParams {
  page?: string | number;
  limit?: string | number;
  search?: string;
  role?: string;
}

interface UpdateUserData {
  name?: string;
  phone?: string;
  isActive?: boolean;
}

export const authService = {
  // Login
  async login(data: { email: string; password: string }) {
    const response = await authServiceClient.post('/api/admin/login', data);
    return response.data;
  },
  
  // Get all users
  async getUsers(params?: GetUsersParams) {
    const response = await authServiceClient.get('/api/admin/users', { params });
    return response.data;
  },

  // Create new user
  async createUser(data: { name: string; email: string; phone: string; password: string; role: string }) {
    const response = await authServiceClient.post('/api/admin/users', data);
    return response.data;
  },
  
  // Get single user
  async getUser(userId: string) {
    const response = await authServiceClient.get(`/api/admin/users/${userId}`);
    return response.data;
  },

  // Update user
  async updateUser(userId: string, data: UpdateUserData) {
    const response = await authServiceClient.put(`/api/admin/users/${userId}`, data);
    return response.data;
  },

  // Delete user
  async deleteUser(userId: string) {
    const response = await authServiceClient.delete(`/api/admin/users/${userId}`);
    return response.data;
  },

  // Toggle user status
  async toggleUserStatus(userId: string) {
    const response = await authServiceClient.patch(`/api/admin/users/${userId}/toggle-status`);
    return response.data;
  },

  // Get shopkeepers
  async getShopkeepers(params?: GetUsersParams) {
    const response = await authServiceClient.get('/api/admin/shopkeepers', { params });
    return response.data;
  },

  // Create new shopkeeper
  async createShopkeeper(data: { name: string; email: string; phone: string; password: string }) {
    const response = await authServiceClient.post('/api/admin/shopkeepers', data);
    return response.data;
  },
  
  // Get single shopkeeper
  async getShopkeeper(shopkeeperId: string) {
    const response = await authServiceClient.get(`/api/admin/shopkeepers/${shopkeeperId}`);
    return response.data;
  },

  // Update shopkeeper
  async updateShopkeeper(shopkeeperId: string, data: UpdateUserData) {
    const response = await authServiceClient.put(`/api/admin/shopkeepers/${shopkeeperId}`, data);
    return response.data;
  },

  // Delete shopkeeper
  async deleteShopkeeper(shopkeeperId: string) {
    const response = await authServiceClient.delete(`/api/admin/shopkeepers/${shopkeeperId}`);
    return response.data;
  },

  // Toggle shopkeeper status
  async toggleShopkeeperStatus(shopkeeperId: string) {
    const response = await authServiceClient.patch(`/api/admin/shopkeepers/${shopkeeperId}/toggle-status`);
    return response.data;
  },

  // Get all admins
  async getAdmins(params?: GetUsersParams) {
    const response = await authServiceClient.get('/api/admin/admins', { params });
    return response.data;
  },

  // Create new admin
  async createAdmin(data: { name: string; email: string; phone: string; password: string }) {
    const response = await authServiceClient.post('/api/admin/admins', data);
    return response.data;
  },

  // Get single admin
  async getAdmin(adminId: string) {
    const response = await authServiceClient.get(`/api/admin/admins/${adminId}`);
    return response.data;
  },

  // Update admin
  async updateAdmin(adminId: string, data: UpdateUserData) {
    const response = await authServiceClient.put(`/api/admin/admins/${adminId}`, data);
    return response.data;
  },

  // Delete admin
  async deleteAdmin(adminId: string) {
    const response = await authServiceClient.delete(`/api/admin/admins/${adminId}`);
    return response.data;
  },

  // Toggle admin status
  async toggleAdminStatus(adminId: string) {
    const response = await authServiceClient.patch(`/api/admin/admins/${adminId}/toggle-status`);
    return response.data;
  },
};
