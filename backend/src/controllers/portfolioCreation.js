const PortfolioCreation = require('../models/PortfolioCreation');
const Membership = require('../models/Membership');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Démarrer la création d'un portfolio
// @route   POST /api/v1/portfolio-creation
// @access  Private
exports.startCreation = async (req, res, next) => {
    try {
        const { source } = req.body;

        // Vérifier si l'utilisateur a déjà un portfolio en cours de création
        const existingCreation = await PortfolioCreation.findOne({
            user: req.user.id,
            status: 'draft'
        });

        if (existingCreation) {
            return res.status(200).json({
                success: true,
                data: existingCreation
            });
        }

        // Créer un nouveau processus de création
        const portfolioCreation = await PortfolioCreation.create({
            user: req.user.id,
            initialContent: {
                source
            }
        });

        res.status(201).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Mettre à jour l'étape 1 (Contenu initial)
// @route   PUT /api/v1/portfolio-creation/:id/step1
// @access  Private
exports.updateStep1 = async (req, res, next) => {
    try {
        const { cvFile, parsedContent, manualContent } = req.body;

        let portfolioCreation = await PortfolioCreation.findById(req.params.id);

        if (!portfolioCreation) {
            return next(
                new ErrorResponse(`Portfolio creation not found with id of ${req.params.id}`, 404)
            );
        }

        // Vérifier que l'utilisateur est le propriétaire
        if (portfolioCreation.user.toString() !== req.user.id) {
            return next(
                new ErrorResponse(`User ${req.user.id} is not authorized to update this portfolio creation`, 401)
            );
        }

        // Mettre à jour le contenu initial
        portfolioCreation.initialContent = {
            ...portfolioCreation.initialContent,
            cvFile,
            parsedContent,
            manualContent
        };

        // Passer à l'étape suivante
        portfolioCreation.step = 2;

        await portfolioCreation.save();

        res.status(200).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Mettre à jour l'étape 2 (Sélection du template)
// @route   PUT /api/v1/portfolio-creation/:id/step2
// @access  Private
exports.updateStep2 = async (req, res, next) => {
    try {
        const { templateId, templateName, templateCategory } = req.body;

        let portfolioCreation = await PortfolioCreation.findById(req.params.id);

        if (!portfolioCreation) {
            return next(
                new ErrorResponse(`Portfolio creation not found with id of ${req.params.id}`, 404)
            );
        }

        // Vérifier que l'utilisateur est le propriétaire
        if (portfolioCreation.user.toString() !== req.user.id) {
            return next(
                new ErrorResponse(`User ${req.user.id} is not authorized to update this portfolio creation`, 401)
            );
        }

        // Vérifier l'abonnement de l'utilisateur
        const membership = await Membership.findOne({ user: req.user.id, status: 'active' });
        
        if (templateCategory === 'premium' && (!membership || membership.type === 'free')) {
            return next(
                new ErrorResponse('Premium templates are only available for premium members', 403)
            );
        }

        if (templateCategory === 'exclusive' && (!membership || membership.type !== 'extra_premium')) {
            return next(
                new ErrorResponse('Exclusive templates are only available for extra premium members', 403)
            );
        }

        // Mettre à jour le template
        portfolioCreation.template = {
            id: templateId,
            name: templateName,
            category: templateCategory
        };

        // Passer à l'étape suivante
        portfolioCreation.step = 3;

        await portfolioCreation.save();

        res.status(200).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Mettre à jour l'étape 3 (Personnalisation)
// @route   PUT /api/v1/portfolio-creation/:id/step3
// @access  Private
exports.updateStep3 = async (req, res, next) => {
    try {
        const { sections, theme, layout } = req.body;

        let portfolioCreation = await PortfolioCreation.findById(req.params.id);

        if (!portfolioCreation) {
            return next(
                new ErrorResponse(`Portfolio creation not found with id of ${req.params.id}`, 404)
            );
        }

        // Vérifier que l'utilisateur est le propriétaire
        if (portfolioCreation.user.toString() !== req.user.id) {
            return next(
                new ErrorResponse(`User ${req.user.id} is not authorized to update this portfolio creation`, 401)
            );
        }

        // Mettre à jour la personnalisation
        portfolioCreation.customization = {
            sections,
            theme,
            layout
        };

        // Passer à l'étape suivante
        portfolioCreation.step = 4;

        await portfolioCreation.save();

        res.status(200).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Mettre à jour l'étape 4 (Projets et Services)
// @route   PUT /api/v1/portfolio-creation/:id/step4
// @access  Private
exports.updateStep4 = async (req, res, next) => {
    try {
        const { projects, services } = req.body;

        let portfolioCreation = await PortfolioCreation.findById(req.params.id);

        if (!portfolioCreation) {
            return next(
                new ErrorResponse(`Portfolio creation not found with id of ${req.params.id}`, 404)
            );
        }

        // Vérifier que l'utilisateur est le propriétaire
        if (portfolioCreation.user.toString() !== req.user.id) {
            return next(
                new ErrorResponse(`User ${req.user.id} is not authorized to update this portfolio creation`, 401)
            );
        }

        // Vérifier les limites de l'abonnement
        const membership = await Membership.findOne({ user: req.user.id, status: 'active' });
        const features = membership ? membership.getFeatures() : new Membership().getFeatures()['free'];

        if (features.limits.maxProjects !== -1 && projects.length > features.limits.maxProjects) {
            return next(
                new ErrorResponse(`You can only add ${features.limits.maxProjects} projects with your current plan`, 403)
            );
        }

        // Mettre à jour les projets et services
        portfolioCreation.projects = projects;
        portfolioCreation.services = services;

        // Marquer comme publié
        portfolioCreation.status = 'published';

        await portfolioCreation.save();

        res.status(200).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Obtenir l'état actuel de la création
// @route   GET /api/v1/portfolio-creation/:id
// @access  Private
exports.getCreationStatus = async (req, res, next) => {
    try {
        const portfolioCreation = await PortfolioCreation.findById(req.params.id);

        if (!portfolioCreation) {
            return next(
                new ErrorResponse(`Portfolio creation not found with id of ${req.params.id}`, 404)
            );
        }

        // Vérifier que l'utilisateur est le propriétaire
        if (portfolioCreation.user.toString() !== req.user.id) {
            return next(
                new ErrorResponse(`User ${req.user.id} is not authorized to access this portfolio creation`, 401)
            );
        }

        res.status(200).json({
            success: true,
            data: portfolioCreation
        });
    } catch (err) {
        next(err);
    }
}; 