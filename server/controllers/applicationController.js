const Application = require('../models/Application');
const Job = require('../models/Job');

// Job seeker applies to a job
exports.applyForJob = async (req, res) => {
    try {
        if (req.user.role !== 'jobseeker') {
            return res.status(403).json({ message: 'Only job seekers can apply for jobs' });
        }

        const { jobId, resumeUrl, coverLetter } = req.body;

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check if already applied
        const existingApp = await Application.findOne({ job: jobId, jobSeeker: req.user.id });
        if (existingApp) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const application = new Application({
            job: jobId,
            employer: job.employer,
            jobSeeker: req.user.id,
            resumeUrl,
            coverLetter,
            status: 'applied'
        });

        await application.save();
        res.status(201).json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating application' });
    }
};

// Job seeker views their own applications
exports.getMyApplications = async (req, res) => {
    try {
        if (req.user.role !== 'jobseeker') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ jobSeeker: req.user.id })
            .populate({
                path: 'job',
                select: 'title location salaryRange',
                populate: { path: 'employer', select: 'name email' }
            })
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching your applications' });
    }
};

// Employer views applications for all their jobs
exports.getApplicationsForEmployer = async (req, res) => {
    try {
        if (req.user.role !== 'employer') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const applications = await Application.find({ employer: req.user.id })
            .populate('job', 'title location')
            .populate('jobSeeker', 'name email profileData')
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching applications' });
    }
};

// Employer updates status of an application
exports.updateApplicationStatus = async (req, res) => {
    try {
        if (req.user.role !== 'employer') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const { status } = req.body;
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.employer.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        application.status = status;
        await application.save();

        res.status(200).json(application);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error updating application' });
    }
};
