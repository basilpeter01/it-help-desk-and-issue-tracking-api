const { SLA_THRESHOLDS_HOURS } = require('../config/slaConfig');
const AppError = require('./AppError');

function calculateResolutionDuration(createdAt, resolvedAt) {
  const start = new Date(createdAt).getTime();
  const end = new Date(resolvedAt).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) {
    throw new AppError('Invalid createdAt or resolvedAt timestamp', 400);
  }

  if (end < start) {
    throw new AppError('Ticket cannot be resolved before it is created', 400);
  }

  const milliseconds = end - start;
  const minutes = Number((milliseconds / (1000 * 60)).toFixed(2));
  const hours = Number((milliseconds / (1000 * 60 * 60)).toFixed(2));

  return {
    milliseconds,
    minutes,
    hours
  };
}

function getOverdueDetails(ticket, referenceTime = new Date()) {
  const thresholdHours = SLA_THRESHOLDS_HOURS[ticket.priority];
  const createdMs = new Date(ticket.createdAt).getTime();
  const refMs = new Date(referenceTime).getTime();
  const elapsedHours = Number(((refMs - createdMs) / (1000 * 60 * 60)).toFixed(2));
  const isTerminal = ticket.status === 'Resolved' || ticket.status === 'Closed';
  const isOverdue = !isTerminal && elapsedHours > thresholdHours;

  return {
    thresholdHours,
    elapsedHours,
    overdueByHours: isOverdue ? Number((elapsedHours - thresholdHours).toFixed(2)) : 0,
    isOverdue
  };
}

function isTicketOverdue(ticket, referenceTime = new Date()) {
  return getOverdueDetails(ticket, referenceTime).isOverdue;
}

module.exports = {
  calculateResolutionDuration,
  getOverdueDetails,
  isTicketOverdue
};

