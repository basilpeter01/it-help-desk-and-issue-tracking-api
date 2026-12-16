const express = require('express');
const employeeRoutes = require('./employeeRoutes');
const supportAgentRoutes = require('./supportAgentRoutes');
const ticketRoutes = require('./ticketRoutes');
const assignmentRoutes = require('./assignmentRoutes');
const resolutionRoutes = require('./resolutionRoutes');
const reportRoutes = require('./reportRoutes');

const router = express.Router();

router.use('/employees', employeeRoutes);
router.use('/support-agents', supportAgentRoutes);
router.use('/tickets', ticketRoutes);
router.use('/assignments', assignmentRoutes);
router.use('/resolutions', resolutionRoutes);
router.use('/reports', reportRoutes);

module.exports = router;

