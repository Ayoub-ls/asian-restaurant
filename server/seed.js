require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const MenuItem = require('./models/MenuItem');
const dbConnect = require('./config/db');

// Read old data
const { menuCategories, menuItems } = require('./data/store');

async function seed() {
  try {
    await dbConnect();
    console.log('Connected to MongoDB. Starting seed process...');

    // Clear existing
    await Category.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('Cleared existing data.');

    // Seed Categories
    for (let i = 0; i < menuCategories.length; i++) {
       await Category.create({ name: menuCategories[i], order: i });
    }
    console.log('Categories seeded.');

    // Seed MenuItems
    for (const item of menuItems) {
       // Omit the local `id` field since MongoDB creates its own `_id`
       const { id, ...itemData } = item;
       await MenuItem.create(itemData);
    }
    console.log('Menu items seeded.');

    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
