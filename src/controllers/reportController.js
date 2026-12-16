const reportService = require('../services/reportService');

async function getOpenTicketsReport(req, res) {
  const report = await reportService.getOpenTicketsReport();
  res.status(200).json({ success: true, data: report });
}

async function getOverdueTicketsReport(req, res) {
  const report = await reportService.getOverdueTicketsReport();
  res.status(200).json({ success: true, data: report });
}

module.exports = {
  getOpenTicketsReport,
  getOverdueTicketsReport
};

