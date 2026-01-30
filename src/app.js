const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');
const { errorHandler, notFoundHandler } = require('./middlewares/error.middleware');

/**
 * Express Application Setup
 * Configures middleware and routes
 */

const app = express();

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// Enable CORS for all origins
app.use(cors());

// Body parser middleware
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request logging middleware (development only)
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.path}`);
    next();
  });
}

// ============================================
// ROUTES
// ============================================

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API version 1 routes
app.use(`/api/${process.env.API_VERSION}/tasks`, taskRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Task Management API',
    version: process.env.API_VERSION,
    documentation: '/api/v1/tasks',
    endpoints: {
      tasks: {
        getAll: 'GET /api/v1/tasks',
        getById: 'GET /api/v1/tasks/:id',
        create: 'POST /api/v1/tasks',
        update: 'PUT /api/v1/tasks/:id',
        delete: 'DELETE /api/v1/tasks/:id',
        stats: 'GET /api/v1/tasks/stats',
        search: 'GET /api/v1/tasks/search?q=keyword',
      },
    },
  });
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 handler - must be after all routes
app.use(notFoundHandler);

// Global error handler - must be last
app.use(errorHandler);

module.exports = app;
