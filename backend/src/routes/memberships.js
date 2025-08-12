const express = require('express');
const {
    getMemberships,
    getMembership,
    createMembership,
    updateMembership,
    deleteMembership,
    getMembershipFeatures
} = require('../controllers/memberships');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

// Route publique pour obtenir les caractéristiques des abonnements
router.get('/features/:type', getMembershipFeatures);

// Routes protégées pour l'administration
router
    .route('/')
    .get(protect, authorize('admin'), getMemberships)
    .post(protect, authorize('admin'), createMembership);

router
    .route('/:id')
    .get(protect, authorize('admin'), getMembership)
    .put(protect, authorize('admin'), updateMembership)
    .delete(protect, authorize('admin'), deleteMembership);

module.exports = router; 