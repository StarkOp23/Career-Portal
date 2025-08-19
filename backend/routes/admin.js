// routes/admin.js
const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');

// GET /api/admin/analytics
router.get('/analytics', async (req, res) => {
    try {
        const jobs = await Job.find({});
        const analytics = await Promise.all(
            jobs.map(async (job) => {
                const total = await Application.countDocuments({ jobId: job._id });
                const shortlisted = await Application.countDocuments({ jobId: job._id, status: 'shortlisted' });
                const hired = await Application.countDocuments({ jobId: job._id, status: 'hired' });

                return {
                    jobTitle: job.title,
                    total,
                    shortlisted,
                    hired
                };
            })
        );
        res.json(analytics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
