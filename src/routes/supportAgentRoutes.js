const express = require('express');
const supportAgentController = require('../controllers/supportAgentController');
const { validateSupportAgent } = require('../middleware/validators');

const router = express.Router();

router.post('/', validateSupportAgent, supportAgentController.createSupportAgent);
router.get('/', supportAgentController.getSupportAgents);

module.exports = router;

