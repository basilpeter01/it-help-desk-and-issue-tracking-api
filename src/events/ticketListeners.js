const ticketEmitter = require('./ticketEmitter');

let registered = false;

function registerTicketListeners() {
  if (registered) return;
  registered = true;

  ticketEmitter.on('ticketCreated', (ticket) => {
    console.log(`[EVENT] ticketCreated: ${ticket.ticketId} (${ticket.priority} - ${ticket.category})`);
  });

  ticketEmitter.on('ticketAssigned', ({ assignment, ticket, agent }) => {
    console.log(`[EVENT] ticketAssigned: ${ticket.ticketId} -> ${agent.agentId} (${assignment.assignmentId})`);
  });

  ticketEmitter.on('ticketEscalated', ({ ticket, reason }) => {
    console.log(`[EVENT] ticketEscalated: ${ticket.ticketId} (${ticket.priority}) - ${reason}`);
  });

  ticketEmitter.on('ticketResolved', ({ resolution, ticket, duration }) => {
    console.log(`[EVENT] ticketResolved: ${ticket.ticketId} (${resolution.resolutionId}) in ${duration.hours}h`);
  });
}

module.exports = {
  registerTicketListeners
};

