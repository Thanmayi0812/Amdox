const Job = require('../models/Job');

// Create a job
exports.createJob = async (req, res) => {
    try {
        if (req.user.role !== 'employer') {
            return res.status(403).json({ message: 'Only employers can create jobs' });
        }

        const { title, description, qualifications, responsibilities, location, salaryRange } = req.body;

        const job = new Job({
            title,
            description,
            qualifications,
            responsibilities,
            location,
            salaryRange,
            employer: req.user.id,
        });

        await job.save();
        res.status(201).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating job' });
    }
};

// Get all jobs (public or for job seekers)
exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate('employer', 'name email').sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching jobs' });
    }
};

// Get employer's own jobs
exports.getMyJobs = async (req, res) => {
    try {
        if (req.user.role !== 'employer') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const jobs = await Job.find({ employer: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching your jobs' });
    }
};

// Get single job
exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('employer', 'name email');
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.status(200).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching job' });
    }
};

// Update a job
exports.updateJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Make sure user owns job
        if (job.employer.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        job = await Job.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        res.status(200).json(job);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error updating job' });
    }
};

// Delete a job
exports.deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Make sure user owns job
        if (job.employer.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await job.deleteOne();

        res.status(200).json({ message: 'Job removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error deleting job' });
    }
};
