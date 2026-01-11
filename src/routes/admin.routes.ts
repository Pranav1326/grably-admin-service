import { Hono } from 'hono';
import { adminController } from '../controllers/admin.controller';

const adminRoutes = new Hono();

// Admin management routes
adminRoutes.get('/', adminController.getUsers);
adminRoutes.post('/', adminController.createUser);
adminRoutes.get('/:id', adminController.getUser);
adminRoutes.put('/:id', adminController.updateUser);
adminRoutes.delete('/:id', adminController.deleteUser);
adminRoutes.patch('/:id/toggle-status', adminController.toggleUserStatus);

export default adminRoutes;