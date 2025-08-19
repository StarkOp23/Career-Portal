const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');
// const { sendEmail } = require('../utils/email');
const sendEmail = require('../utils/mailer');


const router = express.Router();

// ensure uploads dir
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

// Multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
        const safe = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
        cb(null, safe);
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowed = ['.pdf', '.doc', '.docx'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (!allowed.includes(ext)) return cb(new Error('Only .pdf, .doc, .docx allowed'));
        cb(null, true);
    }
});

/**
 * Submit application (candidate)
 * POST /api/applications
 * form-data: jobId, coverLetter (opt), resume (file)
 */
router.post('/', protect('candidate'), upload.single('resume'), async (req, res) => {
    try {
        const { jobId, coverLetter, phone } = req.body;
        const userId = req.user.id;

        if (!jobId) return res.status(400).json({ message: 'jobId is required' });
        if (!req.file) return res.status(400).json({ message: 'Resume file is required' });

        // Check job exists
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        // Check phone
        if (!phone) return res.status(400).json({ message: 'Phone number is required' });

        // Prevent duplicate application by same user for same job
        const existing = await Application.findOne({ jobId, userId });
        if (existing) return res.status(400).json({ message: 'You have already applied for this job' });

        const application = new Application({
            jobId,
            userId,
            phone: phone,
            resume: req.file.filename,
            coverLetter: coverLetter || ''
        });
        await application.save();

        // send notification email to candidate (optional)
        // try {
        //     const user = await User.findById(userId);
        //     if (user && user.email) {
        //         await sendEmail({
        //             to: user.email,
        //             subject: `Application Received: ${job.title}`,
        //             text: `Hi ${user.name},\n\nYour application for "${job.title}" has been received. We will contact you with next steps.\n\nRegards,\nRecruitment Team`,
        //         });
        //     }
        // } catch (e) {
        //     console.warn('Email send failed:', e.message);
        // }


        //! send email to candidate
        const user = await User.findById(userId);

        if (user && user.email) {
            await sendEmail(
                user.email,
                `Application Received: ${job.title}`,
                `<p>Hi ${user.name},</p>
         <p>Your application for <strong>${job.title}</strong> has been received.</p>
         <p>We will contact you with next steps.</p>
         <br/>
         <p>Regards,<br/>Recruitment Team</p>`
            );
        }

        console.log("Email Sent for Application");



        return res.status(201).json(application);
    } catch (err) {
        console.error(err);
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ message: err.message });
        }
        return res.status(500).json({ message: 'Server error' });
    }
});

/**
 * Get applications for a job (admin)
 * GET /api/applications/job/:jobId
 */
// router.get('/job/:jobId', protect('admin'), async (req, res) => {
//     try {
//         const apps = await Application.find({ jobId: req.params.jobId })
//             .populate('userId', 'name email phone')
//             .populate('jobId', 'title');
//         return res.json(apps);
//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({ message: 'Server error' });
//     }
// });

//! Only application level
router.get('/job/:jobId', protect('admin'), async (req, res) => {
    try {
        const apps = await Application.find({ jobId: req.params.jobId })
            .populate('userId', 'name email') // no phone here
            .populate('jobId', 'title');

        // merge phone from application level
        const response = apps.map(app => ({
            ...app.toObject(),
            phone: app.phone  // 👈 include application-level phone
        }));

        return res.json(response);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});




/**
 * Candidate's own applications (candidate)
 * GET /api/applications/me
 */
router.get('/me', protect(['candidate', 'admin']), async (req, res) => {
    try {
        const userId = req.user.id;
        // admin can optionally pass ?userId=someid to view other user's apps
        const { userId: queryUserId } = req.query;
        const targetUser = (req.user.role === 'admin' && queryUserId) ? queryUserId : userId;

        const apps = await Application.find({ userId: targetUser })
            .populate('jobId', 'title location')
            .sort({ appliedAt: -1 });

        return res.json(apps);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});

/**
 * Update application status (admin)
 * PUT /api/applications/:id/status
 * body: { status: 'shortlisted' }
 */
// router.put('/:id/status', protect('admin'), async (req, res) => {
//     try {
//         const { status } = req.body;
//         if (!['applied', 'shortlisted', 'rejected', 'hired'].includes(status)) {
//             return res.status(400).json({ message: 'Invalid status' });
//         }

//         const app = await Application.findById(req.params.id).populate('userId', 'name email').populate('jobId', 'title');
//         if (!app) return res.status(404).json({ message: 'Application not found' });

//         app.status = status;
//         await app.save();

//         // notify candidate by email
//         // try {
//         //     if (app.userId && app.userId.email) {
//         //         await sendEmail({
//         //             to: app.userId.email,
//         //             subject: `Application Status Updated: ${app.jobId?.title || ''}`,
//         //             text: `Hi ${app.userId.name},\n\nYour application for "${app.jobId?.title || ''}" is now: ${status}.\n\nRegards,\nRecruitment Team`
//         //         });
//         //     }
//         // } catch (e) {
//         //     console.warn('Email send failed:', e.message);
//         // }

//         //! Send Email When Admin Changes the job status




//         return res.json(app);
//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({ message: 'Server error' });
//     }
// });



router.put('/:id/status', protect('admin'), async (req, res) => {
    try {
        const { status } = req.body;
        if (!['applied', 'shortlisted', 'rejected', 'hired'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const app = await Application.findById(req.params.id)
            .populate('userId', 'name email')
            .populate('jobId', 'title');
        if (!app) return res.status(404).json({ message: 'Application not found' });

        app.status = status;
        await app.save();

        //! Different Email Templates Based on Status
        let subject = '';
        let html = '';

        switch (status) {
            case 'shortlisted':
                subject = `🎉 Congratulations! You are shortlisted for ${app.jobId?.title}`;
                html = `
                    <p>Hi ${app.userId.name},</p>
                    <p>We are pleased to inform you that your application for <strong>${app.jobId?.title}</strong> has been <span style="color:green;"><b>SHORTLISTED</b></span>.</p>
                    <p>Our HR team will reach out to you for the next steps (interviews, assessments, etc.).</p>
                    <br/>
                    <p>Best of luck!<br/>Recruitment Team</p>
                `;
                break;

            case 'rejected':
                subject = `Update on your application for ${app.jobId?.title}`;
                html = `
                    <p>Hi ${app.userId.name},</p>
                    <p>Thank you for applying for <strong>${app.jobId?.title}</strong>. Unfortunately, your application has been <span style="color:red;"><b>REJECTED</b></span> at this stage.</p>
                    <p>We encourage you to apply again for future openings that match your profile.</p>
                    <br/>
                    <p>Wishing you success,<br/>Recruitment Team</p>
                `;
                break;

            case 'hired':
                subject = `🎊 Welcome Aboard! You are hired for ${app.jobId?.title}`;
                html = `
                    <p>Hi ${app.userId.name},</p>
                    <p>Congratulations! We are excited to inform you that you have been <span style="color:blue;"><b>HIRED</b></span> for the role of <strong>${app.jobId?.title}</strong>.</p>
                    <p>Our HR team will contact you shortly with your joining details and formalities.</p>
                    <br/>
                    <p>Welcome to the team!<br/>Recruitment Team</p>
                `;
                break;

            default: // applied
                subject = `✅ Application Received: ${app.jobId?.title}`;
                html = `
                    <p>Hi ${app.userId.name},</p>
                    <p>Your application for <strong>${app.jobId?.title}</strong> has been successfully received.</p>
                    <p>We will review your profile and keep you updated on further steps.</p>
                    <br/>
                    <p>Regards,<br/>Recruitment Team</p>
                `;
                break;
        }

        // send email
        if (app.userId?.email) {
            await sendEmail(app.userId.email, subject, html);
        }

        return res.json(app);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});



/**
 * Delete application (candidate)
 * DELETE /api/applications/:id
 */
router.delete('/:id', protect('candidate'), async (req, res) => {
    try {
        const app = await Application.findById(req.params.id);
        if (!app) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Only the candidate who created it can delete
        if (app.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this application' });
        }

        // remove resume file if it exists
        const filePath = path.join(UPLOAD_DIR, app.resume);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await app.deleteOne();

        return res.json({ message: 'Application deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});



module.exports = router;
