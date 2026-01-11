import type { Context } from 'hono';
import { authService } from '../services/authService';

export const login = async (c: Context) => {
  try {
    const body = await c.req.json();
    const data = await authService.login(body);
    return c.json(data);
  } catch (error: any) {
    console.error('Login error:', error);
    return c.json({ 
      error: 'Failed to login',
      message: error.response?.data?.error || error.message 
    }, error.response?.status || 500);
  }
}