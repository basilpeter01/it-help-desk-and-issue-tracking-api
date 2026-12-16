const assignmentService = require('../services/assignmentService');

async function createAssignment(req, res) {
  const assignment = await assignmentService.createAssignment(req.body);
  res.status(201).json({ success: true, data: assignment });
}

async function getAssignmentsByAgent(req, res) {
  const assignments = await assignmentService.getAssignmentsByAgent(req.params.agentId);
  res.status(200).json({ success: true, count: assignments.length, data: assignments });
}

module.exports = {
  createAssignment,
  getAssignmentsByAgent
};

