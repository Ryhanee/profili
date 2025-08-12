const express = require('express');
const {
    startCreation,
    updateStep1,
    updateStep2,
    updateStep3,
    updateStep4,
    getCreationStatus
} = require('../controllers/portfolioCreation');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
    .post(startCreation);

router.route('/:id')
    .get(getCreationStatus);

router.route('/:id/step1')
    .put(updateStep1);

router.route('/:id/step2')
    .put(updateStep2);

router.route('/:id/step3')
    .put(updateStep3);

router.route('/:id/step4')
    .put(updateStep4);

module.exports = router; 