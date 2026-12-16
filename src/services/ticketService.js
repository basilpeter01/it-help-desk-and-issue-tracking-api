const { DATA_FILES, TICKET_PRIORITY, TICKET_STATUS, TICKET_CATEGORY } = require('../config/constants');
const { ALLOW_REOPEN_CLOSED_TICKET, ESCALATION_PRIORITIES } = require('../config/slaConfig');
const { readData, writeData } = require('../utils/fileStore');
const { generateId } = require('../utils/idGenerator');
const ticketEmitter = require('../events/ticketEmitter');
const AppError = require('../utils/AppError');

async function createTicket({ employeeId, category, title, description, priority, status = 'Open' }) {
  const employees = await readData(DATA_FILES.EMPLOYEES);
  const employee = employees.find((e) => e.employeeId === employeeId);
  if (!employee) {
    throw new AppError(`Employee not found: ${employeeId}`, 404);
  }

  const tickets = await readData(DATA_FILES.TICKETS);
  const ticket = {
    ticketId: generateId('TKT', tickets, 'ticketId'),
    employeeId,
    category,
    title: title.trim(),
    description: description.trim(),
    priority,
    status,
    createdAt: new Date().toISOString()
  };

  tickets.push(ticket);
  await writeData(DATA_FILES.TICKETS, tickets);
  ticketEmitter.emit('ticketCreated', ticket);
  return ticket;
}

async function getTickets(filters = {}) {
  const { status, priority, category, agentId, employeeId } = filters;

  if (status !== undefined && !TICKET_STATUS.includes(status)) {
    throw new AppError(`Invalid status filter. Allowed: ${TICKET_STATUS.join(', ')}`, 400);
  }
  if (priority !== undefined && !TICKET_PRIORITY.includes(priority)) {
    throw new AppError(`Invalid priority filter. Allowed: ${TICKET_PRIORITY.join(', ')}`, 400);
  }
  if (category !== undefined && !TICKET_CATEGORY.includes(category)) {
    throw new AppError(`Invalid category filter. Allowed: ${TICKET_CATEGORY.join(', ')}`, 400);
  }

  let tickets = await readData(DATA_FILES.TICKETS);

  if (agentId !== undefined) {
    const assignments = await readData(DATA_FILES.ASSIGNMENTS);
    const assignedTicketIds = new Set(
      assignments.filter((a) => a.agentId === agentId).map((a) => a.ticketId)
    );
    tickets = tickets.filter((t) => assignedTicketIds.has(t.ticketId));
  }

  return tickets.filter((t) => {
    if (status !== undefined && t.status !== status) return false;
    if (priority !== undefined && t.priority !== priority) return false;
    if (category !== undefined && t.category !== category) return false;
    if (employeeId !== undefined && t.employeeId !== employeeId) return false;
    return true;
  });
}

async function getTicketById(ticketId) {
  const tickets = await readData(DATA_FILES.TICKETS);
  const ticket = tickets.find((t) => t.ticketId === ticketId);
  if (!ticket) {
    throw new AppError(`Ticket not found: ${ticketId}`, 404);
  }
  return ticket;
}

async function getTicketsByEmployee(employeeId) {
  const employees = await readData(DATA_FILES.EMPLOYEES);
  const employee = employees.find((e) => e.employeeId === employeeId);
  if (!employee) {
    throw new AppError(`Employee not found: ${employeeId}`, 404);
  }

  const tickets = await readData(DATA_FILES.TICKETS);
  return tickets.filter((t) => t.employeeId === employeeId);
}

async function updateTicketStatusOrPriority(ticketId, { status, priority }) {
  const tickets = await readData(DATA_FILES.TICKETS);
  const index = tickets.findIndex((t) => t.ticketId === ticketId);
  if (index === -1) {
    throw new AppError(`Ticket not found: ${ticketId}`, 404);
  }

  const current = tickets[index];

  if (current.status === 'Closed' && status !== undefined && status !== 'Closed' && !ALLOW_REOPEN_CLOSED_TICKET) {
    throw new AppError('A closed ticket cannot be reopened under the current policy', 409);
  }

  const previousPriority = current.priority;
  const updated = {
    ...current,
    ...(status !== undefined ? { status } : {}),
    ...(priority !== undefined ? { priority } : {})
  };

  tickets[index] = updated;
  await writeData(DATA_FILES.TICKETS, tickets);

  if (
    priority !== undefined &&
    priority !== previousPriority &&
    ESCALATION_PRIORITIES.includes(priority) &&
    TICKET_PRIORITY.indexOf(priority) > TICKET_PRIORITY.indexOf(previousPriority)
  ) {
    ticketEmitter.emit('ticketEscalated', {
      ticket: updated,
      reason: `Priority raised from ${previousPriority} to ${priority}`
    });
  }

  return updated;
}

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  getTicketsByEmployee,
  updateTicketStatusOrPriority
};

