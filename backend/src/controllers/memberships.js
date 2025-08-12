const Membership = require('../models/Membership');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all memberships
// @route   GET /api/v1/memberships
// @access  Private/Admin
exports.getMemberships = async (req, res, next) => {
    try {
        const memberships = await Membership.find();

        res.status(200).json({
            success: true,
            count: memberships.length,
            data: memberships
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single membership
// @route   GET /api/v1/memberships/:id
// @access  Private/Admin
exports.getMembership = async (req, res, next) => {
    try {
        const membership = await Membership.findById(req.params.id);

        if (!membership) {
            return next(
                new ErrorResponse(`Membership not found with id of ${req.params.id}`, 404)
            );
        }

        res.status(200).json({
            success: true,
            data: membership
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new membership
// @route   POST /api/v1/memberships
// @access  Private/Admin
exports.createMembership = async (req, res, next) => {
    try {
        const { type, duration } = req.body;

        // Définir les prix et durées par défaut
        const prices = {
            free: 0,
            premium: 9.99,
            extra_premium: 19.99
        };

        const durations = {
            monthly: 30,
            yearly: 365
        };

        // Calculer la date de fin
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + durations[duration]);

        // Créer l'abonnement avec les caractéristiques par défaut
        const membership = await Membership.create({
            ...req.body,
            price: prices[type],
            endDate,
            features: new Membership().getFeatures()[type]
        });

        res.status(201).json({
            success: true,
            data: membership
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update membership
// @route   PUT /api/v1/memberships/:id
// @access  Private/Admin
exports.updateMembership = async (req, res, next) => {
    try {
        let membership = await Membership.findById(req.params.id);

        if (!membership) {
            return next(
                new ErrorResponse(`Membership not found with id of ${req.params.id}`, 404)
            );
        }

        // Si le type d'abonnement change, mettre à jour les caractéristiques
        if (req.body.type && req.body.type !== membership.type) {
            req.body.features = new Membership().getFeatures()[req.body.type];
        }

        membership = await Membership.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: membership
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete membership
// @route   DELETE /api/v1/memberships/:id
// @access  Private/Admin
exports.deleteMembership = async (req, res, next) => {
    try {
        const membership = await Membership.findById(req.params.id);

        if (!membership) {
            return next(
                new ErrorResponse(`Membership not found with id of ${req.params.id}`, 404)
            );
        }

        await membership.remove();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get membership features
// @route   GET /api/v1/memberships/features/:type
// @access  Public
exports.getMembershipFeatures = async (req, res, next) => {
    try {
        const { type } = req.params;
        const features = new Membership().getFeatures()[type];

        if (!features) {
            return next(
                new ErrorResponse(`Invalid membership type: ${type}`, 400)
            );
        }

        res.status(200).json({
            success: true,
            data: features
        });
    } catch (err) {
        next(err);
    }
}; 