
const express = require('express');
const router = express.Router();
const providersController = require('../controllers/providers.controller');
const stagesController = require('../controllers/stages.controller');
const processesController = require('../controllers/processes.controller');

const authRoutes = require('./auth.routes');
const authenticateToken = require('../middleware/auth.middleware');

// Public Routes
router.use('/auth', authRoutes);

// Protected Routes
router.use(authenticateToken); // Apply middleware to all subsequent routes

// Providers
router.post('/providers', providersController.create);
router.get('/providers', providersController.findAll);

// Stages
router.get('/stages', stagesController.findAll);

// Processes
router.post('/processes', processesController.create);
router.get('/processes', processesController.findAll);
router.put('/processes/:id/stage', processesController.updateStage);
router.put('/processes/:id/status', processesController.updateStatus);

module.exports = router;
