const dbConnect = require('../config/db');
const Booking = require('../models/Booking');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    await dbConnect();

    if (req.method === 'GET') {
      const bookings = await Booking.find().sort({ createdAt: -1 });
      return res.status(200).json(bookings);
    } 
    
    if (req.method === 'POST') {
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const booking = new Booking(data);
      const savedBooking = await booking.save();
      return res.status(201).json({ 
        success: true, 
        message: 'Booking created successfully',
        data: savedBooking 
      });
    }

    if (req.method === 'PUT') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'ID required' });
      
      const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const updatedBooking = await Booking.findByIdAndUpdate(id, data, { new: true });
      if (!updatedBooking) return res.status(404).json({ success: false, message: 'Booking not found' });
      
      return res.status(200).json({ success: true, data: updatedBooking });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'ID required' });
      
      const deletedBooking = await Booking.findByIdAndDelete(id);
      if (!deletedBooking) return res.status(404).json({ success: false, message: 'Booking not found' });
      
      return res.status(200).json({ success: true, message: 'Booking deleted' });
    }

    return res.status(405).json({ message: 'Method Not Allowed' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
