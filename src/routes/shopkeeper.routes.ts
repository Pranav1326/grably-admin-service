import { Hono } from 'hono';
import { shopkeeperController } from '../controllers/shopkeeper.controller';

const shopkeeperRoutes = new Hono();

// Shopkeeper management routes
shopkeeperRoutes.get('/', shopkeeperController.getShopkeepers);
shopkeeperRoutes.post('/', shopkeeperController.createShopkeeper);
shopkeeperRoutes.get('/:id', shopkeeperController.getShopkeeper);
shopkeeperRoutes.put('/:id', shopkeeperController.updateShopkeeper);
shopkeeperRoutes.delete('/:id', shopkeeperController.deleteShopkeeper);
shopkeeperRoutes.patch('/:id/toggle-status', shopkeeperController.toggleShopkeeperStatus);

export default shopkeeperRoutes;
