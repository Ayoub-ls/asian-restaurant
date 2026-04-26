const dbConnect = require('../config/db');
const MenuItem = require('../models/MenuItem');
const cloudinary = require('cloudinary').v2;

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    await dbConnect();

    if (req.method === 'GET') {
      const items = await MenuItem.find();
      return res.status(200).json(items);
    } 
    
    if (req.method === 'POST') {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      
      // Upload to Cloudinary if it's a Base64 string
      if (data.image && data.image.startsWith('data:image')) {
        const uploadResponse = await cloudinary.uploader.upload(data.image, {
          folder: 'asian-restaurant'
        });
        data.image = uploadResponse.secure_url;
      }

      const newItem = new MenuItem(data);
      const savedItem = await newItem.save();
      return res.status(201).json({ success: true, data: savedItem });
    }
    
    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'ID required' });
      
      const deletedItem = await MenuItem.findByIdAndDelete(id);
      if (!deletedItem) return res.status(404).json({ success: false, message: 'Item not found' });
      return res.status(200).json({ success: true, message: 'Item deleted' });
    }

    return res.status(405).json({ message: 'Method Not Allowed' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
