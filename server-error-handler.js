/**
 * Global server error handler for Next.js
 * Suppresses harmless ECONNRESET errors from browser disconnections
 */

// Suppress ECONNRESET errors (harmless - browser closed connection)
process.on('uncaughtException', error => {
  if (error.code === 'ECONNRESET' || error.message === 'aborted') {
    // Ignore - this is expected when browser closes connection
    return;
  }

  // Log other errors
  console.error('Uncaught Exception:', error);
});

// Suppress unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

module.exports = {};
