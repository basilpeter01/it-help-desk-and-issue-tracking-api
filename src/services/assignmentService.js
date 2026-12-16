const { DATA_FILES } = require('../config/constants');
const { readData, writeData } = require('../utils/fileStore');
const { generateId } = require('../utils/idGenerator');
const ticketEmitter = require('../events/ticketEmitter');
const AppError = require('../utils/AppError');

async function createAssignment({ ticketId, agentId, status = 'Active' }) {
  const [tickets, agents, assignments] = await Promise.all([
    readData(DATA_FILES.TICKETS),
    readData(DATA_FILES.SUPPORT_AGENTS),
    readData(DATA_FILES.ASSIGNMENTS)
  ]);

  const ticketIndex = tickets.findIndex((t) => t.ticketId === ticketId);
  if (ticketIndex === -1) {
    throw new AppError(`Ticket not found: ${ticketId}`, 404);
  }

  const ticket = tickets[ticketIndex];
  if (ticket.status === 'Resolved' || ticket.status === 'Closed') {
    throw new AppError(`Cannot assign a ${ticket.status} ticket`, 409);
  }

  const agent = agents.find((a) => a.agentId === agentId);
  if (!agent) {
    throw new AppError(`Support agent not found: ${agentId}`, 404);
  }

  if (agent.availabilityStatus !== 'Available') {
    throw new AppError('Only available support agents may receive new assignments', 409);
  }

  const assignment = {
    assignmentId: generateId('ASN', assignments, 'assignmentId'),
    ticketId,
    agentId,
    assignedAt: new Date().toISOString(),
    status
  };

  assignments.push(assignment);

  if (ticket.status === 'Open') {
    tickets[ticketIndex] = { ...ticket, status: 'In Progress' };
    await writeData(DATA_FILES.TICKETS, tickets);
  }

  await writeData(DATA_FILES.ASSIGNMENTS, assignments);
  ticketEmitter.emit('ticketAssigned', {
    assignment,
    ticket: tickets[ticketIndex],
    agent
  });

  return assignment;
}

async function getAssignmentsByAgent(agentId) {
  const agents = await readData(DATA_FILES.SUPPORT_AGENTS);
  const agent = agents.find((a) => a.agentId === agentId);
  if (!agent) {
    throw new AppError(`Support agent not found: ${agentId}`, 404);
  }

  const assignments = await readData(DATA_FILES.ASSIGNMENTS);
  return assignments.filter((a) => a.agentId === agentId);
}

module.exports = {
  createAssignment,
  getAssignmentsByAgent
};

