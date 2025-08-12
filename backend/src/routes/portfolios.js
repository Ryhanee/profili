const express = require('express');
const {
    getPortfolios,
    getPortfolio,
    createPortfolio,
    updatePortfolio,
    deletePortfolio
} = require('../controllers/portfolios');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(protect, getPortfolios)
    .post(protect, createPortfolio);

router
    .route('/:id')
    .get(protect, getPortfolio)
    .put(protect, updatePortfolio)
    .delete(protect, deletePortfolio);

module.exports = router; 