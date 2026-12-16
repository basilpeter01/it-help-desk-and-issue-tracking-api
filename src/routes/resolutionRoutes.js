const express = require('express');
const resolutionController = require('../controllers/resolutionController');
const { validateResolution } = require('../middleware/validators');

const router = express.Router();

router.post('/', validateResolution, resolutionController.createResolution);
router.get('/ticket/:ticketId', resolutionController.getResolutionByTicket);

module.exports = router;

