const { DATA_FILES, AGENT_STATUS } = require('../config/constants');
const { readData, writeData } = require('../utils/fileStore');
const { generateId } = require('../utils/idGenerator');
const AppError = require('../utils/AppError');

async function createSupportAgent({ name, email, expertise, availabilityStatus = 'Available' }) {
  const agents = await readData(DATA_FILES.SUPPORT_AGENTS);
  const duplicate = agents.find((a) => a.email.toLowerCase() === email.toLowerCase());
  if (duplicate) {
    throw new AppError('A support agent with this email already exists', 409);
  }

  const agent = {
    agentId: generateId('AGT', agents, 'agentId'),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    expertise: Array.isArray(expertise) ? expertise : String(expertise).trim(),
    availabilityStatus
  };

  agents.push(agent);
  await writeData(DATA_FILES.SUPPORT_AGENTS, agents);
  return agent;
}

async function getSupportAgents({ status } = {}) {
  const agents = await readData(DATA_FILES.SUPPORT_AGENTS);
  if (status !== undefined) {
    if (!AGENT_STATUS.includes(status)) {
      throw new AppError(`Invalid availabilityStatus filter. Allowed: ${AGENT_STATUS.join(', ')}`, 400);
    }
    return agents.filter((a) => a.availabilityStatus === status);
  }
  return agents;
}

module.exports = {
  createSupportAgent,
  getSupportAgents
};

