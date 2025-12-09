# 📄 MongoDB Data Export to JSON

This project includes functionality to export all MongoDB data to JSON files for backup and portability.

## 📍 Data Storage Location

**MongoDB Database:**
- Database Name: `online_learning_platform`
- Collection: `courses`
- Connection: `mongodb://127.0.0.1:27017/online_learning_platform`

**JSON Export Files:**
- Location: `backend/data/`
- Latest Backup: `backend/data/courses-latest.json`
- Timestamped Backups: `backend/data/courses-backup-[timestamp].json`

## 🚀 How to Export Data

### Method 1: PowerShell Script (Easiest)

```powershell
.\export-data.ps1
```

This will:
- Connect to MongoDB
- Export all courses to JSON
- Create a timestamped backup file
- Update the `courses-latest.json` file

### Method 2: NPM Script

```powershell
cd backend
npm run export
```

### Method 3: API Endpoint

If your backend server is running, you can export via API:

```powershell
# Download JSON file
Invoke-WebRequest -Uri "http://localhost:5000/api/courses/export/json" -OutFile "courses-export.json"

# Or view in browser
# http://localhost:5000/api/courses/export/json
```

### Method 4: Direct Node.js Script

```powershell
cd backend
node src/scripts/exportToJson.js
```

## 📋 JSON File Structure

The exported JSON file contains:

```json
{
  "exportDate": "2025-12-03T16:49:09.359Z",
  "database": "online_learning_platform",
  "collection": "courses",
  "totalRecords": 1,
  "data": [
    {
      "_id": "ObjectId('...')",
      "title": "Course Title",
      "description": "Course Description",
      "instructor": "Instructor Name",
      "category": "Category Name",
      "level": "Beginner",
      "duration": 10,
      "createdAt": "2025-12-03T16:32:37.364Z",
      "updatedAt": "2025-12-03T16:32:48.319Z",
      "__v": 0
    }
  ]
}
```

## 📁 File Locations

**Current Export Files:**
- `backend/data/courses-latest.json` - Always contains the most recent export
- `backend/data/courses-backup-[timestamp].json` - Timestamped backups

**Example:**
```
backend/
  data/
    courses-latest.json
    courses-backup-2025-12-03T16-49-09-359Z.json
```

## 🔄 Auto-Export on Server Start (Optional)

You can modify `server.js` to auto-export on startup by adding:

```javascript
// Auto-export on server start
const exportScript = require('./src/scripts/exportToJson');
// This will run the export automatically
```

## 📊 Viewing JSON Files

### In PowerShell:
```powershell
Get-Content backend\data\courses-latest.json | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

### In Browser:
Open the JSON file directly in any modern browser for formatted viewing.

### In VS Code:
Simply open the `.json` file - it will be automatically formatted.

## 🔐 Backup Recommendations

1. **Regular Backups**: Run export script daily/weekly
2. **Before Major Changes**: Always export before bulk operations
3. **Version Control**: Keep JSON files in a backup folder outside the project
4. **Cloud Storage**: Upload JSON backups to cloud storage (Google Drive, Dropbox, etc.)

## 🔄 Restore Data from JSON

To restore data from a JSON file, you can use MongoDB import:

```powershell
# Using MongoDB Compass: Import JSON file directly
# Or using mongosh:
mongosh online_learning_platform
db.courses.insertMany([...]) # Paste your JSON data array
```

## 📝 Notes

- JSON files are stored in `backend/data/` directory
- The `data/` folder is in `.gitignore` to avoid committing backups
- Each export creates a new timestamped file
- `courses-latest.json` is always updated with the most recent export
- All MongoDB ObjectIds are preserved in the JSON export

## 🆘 Troubleshooting

**Export fails:**
- Make sure MongoDB is running
- Check MongoDB connection string in `.env` file
- Verify database and collection names

**No data exported:**
- Check if there are courses in the database
- Verify MongoDB connection is working
- Check console for error messages

---

**Last Export:** Check `courses-latest.json` for the most recent export timestamp.

