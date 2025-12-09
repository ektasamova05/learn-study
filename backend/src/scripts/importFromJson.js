require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Course = require('../models/Course');

// MongoDB connection
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/online_learning_platform';

async function importFromJson() {
  try {
    // Read JSON file (expects structure created by exportToJson.js)
    const dataPath = path.join(__dirname, '../../data/courses-latest.json');
    if (!fs.existsSync(dataPath)) {
      console.error('❌ Data file not found:', dataPath);
      process.exit(1);
    }

    const raw = fs.readFileSync(dataPath, 'utf8');
    const parsed = JSON.parse(raw);

    const docs = Array.isArray(parsed) ? parsed : (parsed.data || []);
    if (!docs.length) {
      console.log('ℹ️ No records found to import in', dataPath);
      process.exit(0);
    }

    // Clean documents to avoid duplicate _id or __v issues
    const cleaned = docs.map(d => {
      const copy = { ...d };
      delete copy._id;
      delete copy.__v;
      return copy;
    });

    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Insert documents (ordered:false so one bad doc doesn't stop the rest)
    const result = await Course.insertMany(cleaned, { ordered: false });
    console.log(`✅ Imported ${result.length} record(s) into courses collection`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error importing data:', err.message || err);
    process.exit(1);
  }
}

importFromJson();
