const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST api/applications
// @desc    Apply for a job
// @access  Private (Job Seeker)
router.post('/', authMiddleware, applicationController.applyForJob);

// @route   GET api/applications/my
// @desc    Get job seeker's applications
// @access  Private (Job Seeker)
router.get('/my', authMiddleware, applicationController.getMyApplications);

// @route   GET api/applications/employer
// @desc    Get applications for employer's jobs
// @access  Private (Employer)
router.get('/employer', authMiddleware, applicationController.getApplicationsForEmployer);

// @route   PUT api/applications/:id
// @desc    Update application status
// @access  Private (Employer)
router.put('/:id', authMiddleware, applicationController.updateApplicationStatus);

module.exports = router;
