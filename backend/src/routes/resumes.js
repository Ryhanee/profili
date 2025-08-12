const express = require('express');
const {
    getResumes,
    getResume,
    createResume,
    updateResume,
    deleteResume
} = require('../controllers/resumes');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(protect, getResumes)
    .post(protect, createResume);

router
    .route('/:id')
    .get(protect, getResume)
    .put(protect, updateResume)
    .delete(protect, deleteResume);

module.exports = router; 