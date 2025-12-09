require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Course = require('../models/Course');

// MongoDB connection
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/online_learning_platform';

async function exportToJson() {
  try {
    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Fetch all courses
    const courses = await Course.find().sort({ createdAt: -1 });
    console.log(`📚 Found ${courses.length} course(s)`);

    // Create data directory if it doesn't exist
    const dataDir = path.join(__dirname, '../../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Create JSON file with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `courses-backup-${timestamp}.json`;
    const filepath = path.join(dataDir, filename);

    // Prepare data for export
    const exportData = {
      exportDate: new Date().toISOString(),
      database: 'online_learning_platform',
      collection: 'courses',
      totalRecords: courses.length,
      data: courses
    };

    // Write to JSON file
    fs.writeFileSync(filepath, JSON.stringify(exportData, null, 2), 'utf8');
    
    console.log(`✅ Data exported successfully to: ${filepath}`);
    console.log(`📄 File: ${filename}`);
    console.log(`📊 Total records: ${courses.length}`);

    // Also create/update a latest backup file
    const latestFilepath = path.join(dataDir, 'courses-latest.json');
    fs.writeFileSync(latestFilepath, JSON.stringify(exportData, null, 2), 'utf8');
    console.log(`✅ Latest backup saved to: courses-latest.json`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error exporting data:', error.message);
    process.exit(1);
  }
}

// Run the export
exportToJson();

