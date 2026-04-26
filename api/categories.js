const dbConnect = require('../config/db');
const Category = require('../models/Category');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    try {
      await dbConnect();
      const categories = await Category.find().sort('order');
      // Map to array of names since the frontend expects simple string array
      const categoryNames = categories.map(c => c.name);
      res.status(200).json(categoryNames);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
};
