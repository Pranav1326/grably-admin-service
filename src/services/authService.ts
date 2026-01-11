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
  // Get all users
  async getUsers(params?: GetUsersParams) {
    const response = await authServiceClient.get('/api/admin/users', { params });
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
};
