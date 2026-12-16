const express = require('express');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.get('/open-tickets', reportController.getOpenTicketsReport);
router.get('/overdue-tickets', reportController.getOverdueTicketsReport);

module.exports = router;

