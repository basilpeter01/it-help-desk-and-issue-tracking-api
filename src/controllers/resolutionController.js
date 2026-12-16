const resolutionService = require('../services/resolutionService');

async function createResolution(req, res) {
  const resolution = await resolutionService.createResolution(req.body);
  res.status(201).json({ success: true, data: resolution });
}

async function getResolutionByTicket(req, res) {
  const resolution = await resolutionService.getResolutionByTicket(req.params.ticketId);
  res.status(200).json({ success: true, data: resolution });
}

module.exports = {
  createResolution,
  getResolutionByTicket
};

