const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['free', 'premium', 'extra_premium'],
        default: 'free'
    },
    startDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    endDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'expired', 'cancelled'],
        default: 'active'
    },
    features: {
        templates: {
            type: String,
            enum: ['limited', 'all', 'exclusive'],
            default: 'limited'
        },
        storage: {
            type: Number, // en MB
            default: 100
        },
        ads: {
            type: Boolean,
            default: true
        },
        customDomain: {
            type: Boolean,
            default: false
        },
        resumeAnalyzer: {
            type: Boolean,
            default: false
        },
        aiContentRecommender: {
            type: Boolean,
            default: false
        },
        customizationOptions: {
            type: String,
            enum: ['basic', 'advanced', 'full'],
            default: 'basic'
        }
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    // Configuration des limites spécifiques
    limits: {
        maxProjects: {
            type: Number,
            default: 3
        },
        maxResumes: {
            type: Number,
            default: 1
        },
        maxCustomSections: {
            type: Number,
            default: 3
        }
    }
});

// Check if membership is active
membershipSchema.methods.isActive = function() {
    return this.status === 'active' && new Date() < this.endDate;
};

// Calculate remaining days
membershipSchema.methods.getRemainingDays = function() {
    const now = new Date();
    const end = new Date(this.endDate);
    const diffTime = end - now;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Get features based on membership type
membershipSchema.methods.getFeatures = function() {
    const features = {
        free: {
            templates: 'limited',
            storage: 100,
            ads: true,
            customDomain: false,
            resumeAnalyzer: false,
            aiContentRecommender: false,
            customizationOptions: 'basic',
            limits: {
                maxProjects: 3,
                maxResumes: 1,
                maxCustomSections: 3
            }
        },
        premium: {
            templates: 'all',
            storage: 500,
            ads: false,
            customDomain: true,
            resumeAnalyzer: false,
            aiContentRecommender: false,
            customizationOptions: 'advanced',
            limits: {
                maxProjects: 10,
                maxResumes: 3,
                maxCustomSections: 8
            }
        },
        extra_premium: {
            templates: 'exclusive',
            storage: 1000,
            ads: false,
            customDomain: true,
            resumeAnalyzer: true,
            aiContentRecommender: true,
            customizationOptions: 'full',
            limits: {
                maxProjects: -1, // illimité
                maxResumes: -1, // illimité
                maxCustomSections: -1 // illimité
            }
        }
    };

    return features[this.type];
};

module.exports = mongoose.model('Membership', membershipSchema); 