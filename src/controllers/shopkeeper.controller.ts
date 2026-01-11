import type { Context } from 'hono';
import { authService } from '../services/authService';

export const shopkeeperController = {
  async getShopkeepers(c: Context) {
    try {
      const params = {
        page: c.req.query('page'),
        limit: c.req.query('limit'),
        search: c.req.query('search'),
      };

      const data = await authService.getShopkeepers(params);
      return c.json(data);
    } catch (error: any) {
      console.error('Get shopkeepers error:', error);
      return c.json({ 
        error: 'Failed to fetch shopkeepers',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async createShopkeeper(c: Context) {
    try {
      const body = await c.req.json();
      const data = await authService.createShopkeeper(body);
      return c.json(data);
    } catch (error: any) {
      console.error('Create shopkeeper error:', error);
      return c.json({ 
        error: 'Failed to create shopkeeper',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },
  
  async getShopkeeper(c: Context) {
    try {
      const shopkeeperId = c.req.param('id');
      const data = await authService.getShopkeeper(shopkeeperId);
      return c.json(data);
    } catch (error: any) {
      console.error('Get shopkeeper error:', error);
      return c.json({ 
        error: 'Failed to fetch shopkeeper',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 404);
    }
  },

  async updateShopkeeper(c: Context) {
    try {
      const shopkeeperId = c.req.param('id');
      const body = await c.req.json();
      const data = await authService.updateShopkeeper(shopkeeperId, body);
      return c.json(data);
    } catch (error: any) {
      console.error('Update shopkeeper error:', error);
      return c.json({ 
        error: 'Failed to update shopkeeper',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async deleteShopkeeper(c: Context) {
    try {
      const shopkeeperId = c.req.param('id');
      const data = await authService.deleteShopkeeper(shopkeeperId);
      return c.json(data);
    } catch (error: any) {
      console.error('Delete shopkeeper error:', error);
      return c.json({ 
        error: 'Failed to delete shopkeeper',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },

  async toggleShopkeeperStatus(c: Context) {
    try {
      const shopkeeperId = c.req.param('id');
      const data = await authService.toggleShopkeeperStatus(shopkeeperId);
      return c.json(data);
    } catch (error: any) {
      console.error('Toggle shopkeeper status error:', error);
      return c.json({ 
        error: 'Failed to toggle shopkeeper status',
        message: error.response?.data?.error || error.message 
      }, error.response?.status || 500);
    }
  },
};