const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// CREATE course
router.post('/', async (req, res) => {
  try {
    const course = new Course(req.body);
    const saved = await course.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Error creating course', error: err.message });
  }
});

// READ all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching courses', error: err.message });
  }
});

// READ single course
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching course', error: err.message });
  }
});

// UPDATE course
router.put('/:id', async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Course not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Error updating course', error: err.message });
  }
});

// DELETE course
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Course.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Course not found' });
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting course', error: err.message });
  }
});

// EXPORT all courses to JSON format
router.get('/export/json', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    const exportData = {
      exportDate: new Date().toISOString(),
      database: 'online_learning_platform',
      collection: 'courses',
      totalRecords: courses.length,
      data: courses
    };
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=courses-export-${Date.now()}.json`);
    res.json(exportData);
  } catch (err) {
    res.status(500).json({ message: 'Error exporting courses', error: err.message });
  }
});

module.exports = router;


