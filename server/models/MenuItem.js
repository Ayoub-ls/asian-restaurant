const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  price: {
    type: String, // Keeping as string to match schema like "$28"
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String, // Expected to be a Cloudinary URL or filename
    required: true
  },
  category: {
    type: String, // Could refer to ObjectIds but keeping simple string to match client
    required: true
  },
  badge: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.models.MenuItem || mongoose.model('MenuItem', MenuItemSchema);
