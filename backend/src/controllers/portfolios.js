const Portfolio = require('../models/Portfolio');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all portfolios
// @route   GET /api/v1/portfolios
// @access  Private
exports.getPortfolios = async (req, res, next) => {
    try {
        const portfolios = await Portfolio.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            count: portfolios.length,
            data: portfolios
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single portfolio
// @route   GET /api/v1/portfolios/:id
// @access  Private
exports.getPortfolio = async (req, res, next) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);

        if (!portfolio) {
            return next(
                new ErrorResponse(`Portfolio not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is portfolio owner
        if (portfolio.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} is not authorized to access this portfolio`,
                    401
                )
            );
        }

        res.status(200).json({
            success: true,
            data: portfolio
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new portfolio
// @route   POST /api/v1/portfolios
// @access  Private
exports.createPortfolio = async (req, res, next) => {
    try {
        // Add user to req.body
        req.body.user = req.user.id;

        const portfolio = await Portfolio.create(req.body);

        res.status(201).json({
            success: true,
            data: portfolio
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update portfolio
// @route   PUT /api/v1/portfolios/:id
// @access  Private
exports.updatePortfolio = async (req, res, next) => {
    try {
        let portfolio = await Portfolio.findById(req.params.id);

        if (!portfolio) {
            return next(
                new ErrorResponse(`Portfolio not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is portfolio owner
        if (portfolio.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} is not authorized to update this portfolio`,
                    401
                )
            );
        }

        portfolio = await Portfolio.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: portfolio
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete portfolio
// @route   DELETE /api/v1/portfolios/:id
// @access  Private
exports.deletePortfolio = async (req, res, next) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);

        if (!portfolio) {
            return next(
                new ErrorResponse(`Portfolio not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is portfolio owner
        if (portfolio.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} is not authorized to delete this portfolio`,
                    401
                )
            );
        }

        await portfolio.remove();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
}; 