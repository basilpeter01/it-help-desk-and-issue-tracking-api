const express = require('express');
const assignmentController = require('../controllers/assignmentController');
const { validateAssignment } = require('../middleware/validators');

const router = express.Router();

router.post('/', validateAssignment, assignmentController.createAssignment);
router.get('/agent/:agentId', assignmentController.getAssignmentsByAgent);

module.exports = router;

