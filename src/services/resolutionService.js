const { DATA_FILES } = require('../config/constants');
const { readData, writeData } = require('../utils/fileStore');
const { generateId } = require('../utils/idGenerator');
const { calculateResolutionDuration } = require('../utils/slaCalculator');
const ticketEmitter = require('../events/ticketEmitter');
const AppError = require('../utils/AppError');

async function createResolution({ ticketId, resolutionNotes, resolvedAt, resolutionStatus = 'Resolved' }) {
  const [tickets, resolutions, assignments] = await Promise.all([
    readData(DATA_FILES.TICKETS),
    readData(DATA_FILES.RESOLUTIONS),
    readData(DATA_FILES.ASSIGNMENTS)
  ]);

  const ticketIndex = tickets.findIndex((t) => t.ticketId === ticketId);
  if (ticketIndex === -1) {
    throw new AppError(`Ticket not found: ${ticketId}`, 404);
  }

  const existing = resolutions.find((r) => r.ticketId === ticketId);
  if (existing) {
    throw new AppError(`Ticket ${ticketId} already has a recorded resolution`, 409);
  }

  const ticket = tickets[ticketIndex];
  const resolvedTimestamp = resolvedAt ? new Date(resolvedAt).toISOString() : new Date().toISOString();
  const duration = calculateResolutionDuration(ticket.createdAt, resolvedTimestamp);

  const resolution = {
    resolutionId: generateId('RES', resolutions, 'resolutionId'),
    ticketId,
    resolutionNotes: resolutionNotes.trim(),
    resolvedAt: resolvedTimestamp,
    resolutionStatus
  };

  resolutions.push(resolution);

  const nextTicketStatus = resolutionStatus === 'Closed' ? 'Closed' : 'Resolved';
  tickets[ticketIndex] = { ...ticket, status: nextTicketStatus };

  let assignmentsUpdated = false;
  const updatedAssignments = assignments.map((a) => {
    if (a.ticketId === ticketId && a.status === 'Active') {
      assignmentsUpdated = true;
      return { ...a, status: 'Completed' };
    }
    return a;
  });

  await Promise.all([
    writeData(DATA_FILES.RESOLUTIONS, resolutions),
    writeData(DATA_FILES.TICKETS, tickets),
    assignmentsUpdated ? writeData(DATA_FILES.ASSIGNMENTS, updatedAssignments) : Promise.resolve()
  ]);

  ticketEmitter.emit('ticketResolved', {
    resolution,
    ticket: tickets[ticketIndex],
    duration
  });

  return {
    ...resolution,
    duration
  };
}

async function getResolutionByTicket(ticketId) {
  const [tickets, resolutions] = await Promise.all([
    readData(DATA_FILES.TICKETS),
    readData(DATA_FILES.RESOLUTIONS)
  ]);

  const ticket = tickets.find((t) => t.ticketId === ticketId);
  if (!ticket) {
    throw new AppError(`Ticket not found: ${ticketId}`, 404);
  }

  const resolution = resolutions.find((r) => r.ticketId === ticketId);
  if (!resolution) {
    throw new AppError(`No resolution found for ticket: ${ticketId}`, 404);
  }

  const duration = calculateResolutionDuration(ticket.createdAt, resolution.resolvedAt);
  return {
    ...resolution,
    duration
  };
}

module.exports = {
  createResolution,
  getResolutionByTicket
};

