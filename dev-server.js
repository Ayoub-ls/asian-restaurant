require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Load serverless function handlers
const menuHandler = require('./api/menu');
const categoriesHandler = require('./api/categories');
const bookingsHandler = require('./api/bookings');

// Route mapping
app.all('/api/menu', (req, res) => menuHandler(req, res));
app.all('/api/categories', (req, res) => categoriesHandler(req, res));
app.all('/api/bookings', (req, res) => bookingsHandler(req, res));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Local dev server running on http://localhost:${PORT}`);
  console.log('API routes mapped:');
  console.log(' - GET /api/menu');
  console.log(' - GET /api/categories');
  console.log(' - POST /api/bookings');
});
