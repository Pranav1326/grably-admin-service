import type { Context } from 'hono';
import { authService } from '../services/authService';

export const adminController = {
  async getUsers(c: Context) {
    try {
      const params = {
        page: c.req.query('page'),
        limit: c.req.query('limit'),
        search: c.req.query('search'),
      };

      const data = await authService.getAdmins(params);
      return c.json(data);
    } catch (error: any) {
      console.error('Get users error:', error);
      return c.json({ 
        error: 'Failed to fetch users',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async createUser(c: Context) {
    try {
      const body = await c.req.json();
      const data = await authService.createAdmin(body);
      return c.json(data);
    } catch (error: any) {
      console.error('Create user error:', error);
      return c.json({ 
        error: 'Failed to create user',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },
  
  async getUser(c: Context) {
    try {
      const userId = c.req.param('id');
      const data = await authService.getAdmin(userId);
      return c.json(data);
    } catch (error: any) {
      console.error('Get user error:', error);
      return c.json({ 
        error: 'Failed to fetch user',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 404);
    }
  },

  async updateUser(c: Context) {
    try {
      const userId = c.req.param('id');
      const body = await c.req.json();
      const data = await authService.updateAdmin(userId, body);
      return c.json(data);
    } catch (error: any) {
      console.error('Update user error:', error);
      return c.json({
        error: 'Failed to update user',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async deleteUser(c: Context) {
    try {
      const userId = c.req.param('id');
      const data = await authService.deleteAdmin(userId);
      return c.json(data);
    } catch (error: any) {
      console.error('Delete user error:', error);
      return c.json({ 
        error: 'Failed to delete user',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async toggleUserStatus(c: Context) {
    try {
      const userId = c.req.param('id');
      const data = await authService.toggleAdminStatus(userId);
      return c.json(data);
    } catch (error: any) {
      console.error('Toggle user status error:', error);
      return c.json({ 
        error: 'Failed to toggle user status',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },
}