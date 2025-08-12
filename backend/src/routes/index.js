const express = require('express');

const authRoutes = require('./auth');
const userRoutes = require('./users');
const portfolioRoutes = require('./portfolios');
const portfolioCreationRoutes = require('./portfolioCreation');
const membershipRoutes = require('./memberships');
const resumeRoutes = require('./resumes');
const adminRoutes = require('./admin');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/portfolios', portfolioRoutes);
router.use('/portfolio-creation', portfolioCreationRoutes);
router.use('/memberships', membershipRoutes);
router.use('/resumes', resumeRoutes);
router.use('/admin', adminRoutes);

module.exports = router; 