const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    confidenceScore: {
        type: Number,
        required: true,
        min: 0,
        max: 1
    }
});

const experienceSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true,
        trim: true
    },
    position: {
        type: String,
        required: true,
        trim: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date
    },
    description: {
        type: String,
        required: true
    }
});

const educationSchema = new mongoose.Schema({
    institution: {
        type: String,
        required: true,
        trim: true
    },
    degree: {
        type: String,
        required: true,
        trim: true
    },
    fieldOfStudy: {
        type: String,
        required: true,
        trim: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date
    }
});

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    file: {
        type: String,
        required: true
    },
    uploadedAt: {
        type: Date,
        default: Date.now
    },
    processed: {
        type: Boolean,
        default: false
    },
    analysis: {
        summary: {
            type: String
        },
        confidenceScore: {
            type: Number,
            min: 0,
            max: 1
        },
        skills: [skillSchema],
        experience: [experienceSchema],
        education: [educationSchema],
        analyzedAt: {
            type: Date
        }
    }
});

// Add index for faster queries
resumeSchema.index({ user: 1, uploadedAt: -1 });

module.exports = mongoose.model('Resume', resumeSchema); 