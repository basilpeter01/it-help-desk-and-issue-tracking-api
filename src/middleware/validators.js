const AppError = require('../utils/AppError');
const {
  EMPLOYEE_STATUS,
  AGENT_STATUS,
  TICKET_CATEGORY,
  TICKET_PRIORITY,
  TICKET_STATUS,
  ASSIGNMENT_STATUS,
  RESOLUTION_STATUS
} = require('../config/constants');

function requireFields(body, fields) {
  const missing = fields.filter((field) => body[field] === undefined || body[field] === null || String(body[field]).trim() === '');
  if (missing.length > 0) {
    throw new AppError(`Missing required fields: ${missing.join(', ')}`, 400);
  }
}

function assertEnum(value, allowed, fieldName) {
  if (!allowed.includes(value)) {
    throw new AppError(`Invalid ${fieldName}. Allowed values: ${allowed.join(', ')}`, 400);
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateEmployee(req, res, next) {
  requireFields(req.body, ['name', 'email', 'department']);
  if (!isValidEmail(req.body.email)) {
    throw new AppError('Invalid email format', 400);
  }
  if (req.body.status !== undefined) {
    assertEnum(req.body.status, EMPLOYEE_STATUS, 'status');
  }
  next();
}

function validateSupportAgent(req, res, next) {
  requireFields(req.body, ['name', 'email', 'expertise']);
  if (!isValidEmail(req.body.email)) {
    throw new AppError('Invalid email format', 400);
  }
  if (req.body.availabilityStatus !== undefined) {
    assertEnum(req.body.availabilityStatus, AGENT_STATUS, 'availabilityStatus');
  }
  next();
}

function validateTicket(req, res, next) {
  requireFields(req.body, ['employeeId', 'category', 'title', 'description', 'priority']);
  assertEnum(req.body.category, TICKET_CATEGORY, 'category');
  assertEnum(req.body.priority, TICKET_PRIORITY, 'priority');
  if (req.body.status !== undefined) {
    assertEnum(req.body.status, TICKET_STATUS, 'status');
  }
  next();
}

function validateTicketUpdate(req, res, next) {
  const { status, priority } = req.body;
  if (status === undefined && priority === undefined) {
    throw new AppError('Provide at least one of status or priority to update', 400);
  }
  if (status !== undefined) {
    assertEnum(status, TICKET_STATUS, 'status');
  }
  if (priority !== undefined) {
    assertEnum(priority, TICKET_PRIORITY, 'priority');
  }
  next();
}

function validateAssignment(req, res, next) {
  requireFields(req.body, ['ticketId', 'agentId']);
  if (req.body.status !== undefined) {
    assertEnum(req.body.status, ASSIGNMENT_STATUS, 'status');
  }
  next();
}

function validateResolution(req, res, next) {
  requireFields(req.body, ['ticketId', 'resolutionNotes']);
  if (req.body.resolutionStatus !== undefined) {
    assertEnum(req.body.resolutionStatus, RESOLUTION_STATUS, 'resolutionStatus');
  }
  if (req.body.resolvedAt !== undefined && Number.isNaN(new Date(req.body.resolvedAt).getTime())) {
    throw new AppError('Invalid resolvedAt timestamp', 400);
  }
  next();
}

module.exports = {
  validateEmployee,
  validateSupportAgent,
  validateTicket,
  validateTicketUpdate,
  validateAssignment,
  validateResolution
};

