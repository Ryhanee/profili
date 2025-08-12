const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a project title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide a project description'],
        maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    technologies: [{
        type: String,
        trim: true
    }],
    imageUrl: {
        type: String,
        default: 'default-project.jpg'
    },
    projectUrl: {
        type: String,
        match: [
            /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
            'Please use a valid URL with HTTP or HTTPS'
        ]
    },
    githubUrl: {
        type: String,
        match: [
            /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
            'Please use a valid URL with HTTP or HTTPS'
        ]
    }
});

const portfolioSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please provide a portfolio title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide a portfolio description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    projects: [projectSchema],
    skills: [{
        type: String,
        trim: true
    }],
    template: {
        type: String,
        enum: ['default', 'modern', 'minimal', 'creative'],
        default: 'default'
    },
    theme: {
        primaryColor: {
            type: String,
            default: '#1976d2'
        },
        secondaryColor: {
            type: String,
            default: '#dc004e'
        },
        fontFamily: {
            type: String,
            default: 'Roboto'
        }
    },
    sections: [{
        type: {
            type: String,
            enum: ['about', 'experience', 'education', 'skills', 'projects', 'services', 'contact'],
            required: true
        },
        title: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        },
        order: {
            type: Number,
            required: true
        },
        visible: {
            type: Boolean,
            default: true
        }
    }],
    published: {
        type: Boolean,
        default: false
    },
    publicUrl: {
        type: String,
        unique: true,
        sparse: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt timestamp before saving
portfolioSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Portfolio', portfolioSchema); 