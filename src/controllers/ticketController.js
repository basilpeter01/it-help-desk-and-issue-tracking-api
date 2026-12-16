const ticketService = require('../services/ticketService');

async function createTicket(req, res) {
  const ticket = await ticketService.createTicket(req.body);
  res.status(201).json({ success: true, data: ticket });
}

async function getTickets(req, res) {
  const tickets = await ticketService.getTickets(req.query);
  res.status(200).json({ success: true, count: tickets.length, data: tickets });
}

async function getTicketById(req, res) {
  const ticket = await ticketService.getTicketById(req.params.id);
  res.status(200).json({ success: true, data: ticket });
}

async function getTicketsByEmployee(req, res) {
  const tickets = await ticketService.getTicketsByEmployee(req.params.employeeId);
  res.status(200).json({ success: true, count: tickets.length, data: tickets });
}

async function updateTicketStatus(req, res) {
  const ticket = await ticketService.updateTicketStatusOrPriority(req.params.id, req.body);
  res.status(200).json({ success: true, data: ticket });
}

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  getTicketsByEmployee,
  updateTicketStatus
};

