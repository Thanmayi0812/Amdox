const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    jobSeeker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    employer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    resumeUrl: {
        type: String,
        default: '',
    },
    coverLetter: {
        type: String,
        default: '',
    },
    status: {
        type: String,
        enum: ['applied', 'under_review', 'interview', 'rejected', 'accepted'],
        default: 'applied',
    }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
