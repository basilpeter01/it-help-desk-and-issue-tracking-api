const { DATA_FILES } = require('../config/constants');
const { SLA_THRESHOLDS_HOURS } = require('../config/slaConfig');
const { readData } = require('../utils/fileStore');
const { getOverdueDetails } = require('../utils/slaCalculator');

async function getOpenTicketsReport() {
  const tickets = await readData(DATA_FILES.TICKETS);
  const openTickets = tickets.filter((t) => t.status !== 'Resolved' && t.status !== 'Closed');
  return {
    count: openTickets.length,
    tickets: openTickets
  };
}

async function getOverdueTicketsReport() {
  const tickets = await readData(DATA_FILES.TICKETS);
  const now = new Date();
  const overdueTickets = [];

  for (const ticket of tickets) {
    const sla = getOverdueDetails(ticket, now);
    if (sla.isOverdue) {
      overdueTickets.push({
        ...ticket,
        sla
      });
    }
  }

  return {
    slaThresholdsHours: SLA_THRESHOLDS_HOURS,
    count: overdueTickets.length,
    tickets: overdueTickets
  };
}

module.exports = {
  getOpenTicketsReport,
  getOverdueTicketsReport
};

