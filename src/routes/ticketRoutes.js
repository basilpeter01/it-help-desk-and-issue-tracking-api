const express = require('express');
const ticketController = require('../controllers/ticketController');
const { validateTicket, validateTicketUpdate } = require('../middleware/validators');

const router = express.Router();

router.post('/', validateTicket, ticketController.createTicket);
router.get('/', ticketController.getTickets);
router.get('/employee/:employeeId', ticketController.getTicketsByEmployee);
router.get('/:id', ticketController.getTicketById);
router.patch('/:id/status', validateTicketUpdate, ticketController.updateTicketStatus);

module.exports = router;

