import { Hono } from 'hono';
import { userController } from '../controllers/user.controller';

const userRoutes = new Hono();

// User management routes
userRoutes.get('/', userController.getUsers);
userRoutes.post('/', userController.createUser);
userRoutes.get('/:id', userController.getUser);
userRoutes.put('/:id', userController.updateUser);
userRoutes.delete('/:id', userController.deleteUser);
userRoutes.patch('/:id/toggle-status', userController.toggleUserStatus);

export default userRoutes;
