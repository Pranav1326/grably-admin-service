import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { env } from './config/env';
import authRoutes from './routes/auth.routes';
import adminRoutes from './routes/admin.routes';
import userRoutes from './routes/user.routes';
import shopkeeperRoutes from './routes/shopkeeper.routes';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use('*', prettyJSON());
app.use(
  '*',
  cors()
);

// Health check
app.get('/', (c) => {
  return c.json({
    service: 'Grably Admin Service',
    version: '1.0.0',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.route('/api/auth', authRoutes);
app.route('/api/admins', adminRoutes);
app.route('/api/users', userRoutes);
app.route('/api/shopkeepers', shopkeeperRoutes);

// 404 handler
app.notFound((c) => {
  return c.json(
    {
      error: 'Route not found',
    },
    404
  );
});

// Error handler
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json(
    {
      error: 'Internal server error',
    },
    500
  );
});

// Start the server
console.log(`🚀 Starting Grably Admin Service...`);
console.log('📝 Environment: ', env.NODE_ENV);
console.log(`🔗 Server running on port ${env.PORT || 5004}`);

export default {
  port: env.PORT || 5004,
  fetch: app.fetch,
};