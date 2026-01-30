require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

/**
 * Server Entry Point
 * Initializes database connection and starts the server
 */

const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Start server
const server = app.listen(PORT, () => {
  console.log('');
  console.log('═══════════════════════════════════════════════════');
  console.log('🚀 Task Management API Server');
  console.log('═══════════════════════════════════════════════════');
  console.log(`📡 Server running in ${process.env.NODE_ENV} mode`);
  console.log(`🌐 Server URL: http://localhost:${PORT}`);
  console.log(`📚 API Version: ${process.env.API_VERSION}`);
  console.log(`📋 API Endpoint: http://localhost:${PORT}/api/${process.env.API_VERSION}/tasks`);
  console.log('═══════════════════════════════════════════════════');
  console.log('');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error(`❌ Uncaught Exception: ${err.message}`);
  process.exit(1);
});
