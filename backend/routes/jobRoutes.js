const express = require('express');
const Job = require('../models/Job');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Create job (admin only)
 * POST /api/jobs
 */
router.post('/', protect('admin'), async (req, res) => {
  try {
    const { title, description, requirements, location, employmentType, salaryRange } = req.body;
    if (!title) return res.status(400).json({ message: 'Job title required' });

    const job = new Job({ title, description, requirements, location, employmentType, salaryRange });
    await job.save();
    return res.status(201).json(job);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

/**
 * Get jobs (public) with optional search & filter:
 * GET /api/jobs?q=keyword&location=City
 */
router.get('/', async (req, res) => {
  try {
    const { q, location } = req.query;
    const filter = {};

    if (q) {
      // search in title, description, requirements (case-insensitive)
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { requirements: { $regex: q, $options: 'i' } }
      ];
    }
    if (location) filter.location = { $regex: location, $options: 'i' };

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

/**
 * Update job (admin)
 * PUT /api/jobs/:id
 */
router.put('/:id', protect('admin'), async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    return res.json(job);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

/**
 * Delete job (admin)
 * DELETE /api/jobs/:id
 */
router.delete('/:id', protect('admin'), async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    return res.json({ message: 'Job deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});



module.exports = router;
