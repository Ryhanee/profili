const mongoose = require('mongoose');

const portfolioCreationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    step: {
        type: Number,
        enum: [1, 2, 3, 4],
        default: 1
    },
    // Étape 1: Contenu initial
    initialContent: {
        source: {
            type: String,
            enum: ['cv', 'manual'],
            required: true
        },
        cvFile: {
            type: String, // URL du fichier CV
            required: function() {
                return this.initialContent.source === 'cv';
            }
        },
        parsedContent: {
            type: mongoose.Schema.Types.Mixed, // Contenu parsé du CV
            required: function() {
                return this.initialContent.source === 'cv';
            }
        },
        manualContent: {
            personalInfo: {
                name: String,
                title: String,
                email: String,
                phone: String,
                location: String,
                summary: String
            },
            experience: [{
                company: String,
                position: String,
                startDate: Date,
                endDate: Date,
                description: String
            }],
            education: [{
                institution: String,
                degree: String,
                fieldOfStudy: String,
                startDate: Date,
                endDate: Date
            }],
            skills: [{
                name: String,
                level: String
            }]
        }
    },
    // Étape 2: Sélection du template
    template: {
        id: {
            type: String,
            required: true
        },
        name: String,
        category: {
            type: String,
            enum: ['free', 'premium', 'exclusive'],
            required: true
        }
    },
    // Étape 3: Personnalisation
    customization: {
        sections: [{
            type: {
                type: String,
                enum: ['about', 'experience', 'education', 'skills', 'projects', 'services', 'contact'],
                required: true
            },
            title: String,
            content: mongoose.Schema.Types.Mixed,
            order: Number,
            visible: Boolean,
            style: {
                backgroundColor: String,
                textColor: String,
                padding: String,
                margin: String
            }
        }],
        theme: {
            primaryColor: String,
            secondaryColor: String,
            fontFamily: String,
            fontSize: String
        },
        layout: {
            type: String,
            enum: ['default', 'modern', 'minimal', 'creative']
        }
    },
    // Étape 4: Projets et Services
    projects: [{
        title: String,
        description: String,
        technologies: [String],
        imageUrl: String,
        projectUrl: String,
        githubUrl: String,
        order: Number
    }],
    services: [{
        title: String,
        description: String,
        icon: String,
        order: Number
    }],
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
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

// Mettre à jour le timestamp avant chaque sauvegarde
portfolioCreationSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('PortfolioCreation', portfolioCreationSchema); 