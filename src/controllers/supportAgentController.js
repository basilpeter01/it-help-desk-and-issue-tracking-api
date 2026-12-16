const supportAgentService = require('../services/supportAgentService');

async function createSupportAgent(req, res) {
  const agent = await supportAgentService.createSupportAgent(req.body);
  res.status(201).json({ success: true, data: agent });
}

async function getSupportAgents(req, res) {
  const agents = await supportAgentService.getSupportAgents(req.query);
  res.status(200).json({ success: true, count: agents.length, data: agents });
}

module.exports = {
  createSupportAgent,
  getSupportAgents
};

