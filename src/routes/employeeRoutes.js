const express = require('express');
const employeeController = require('../controllers/employeeController');
const { validateEmployee } = require('../middleware/validators');

const router = express.Router();

router.post('/', validateEmployee, employeeController.createEmployee);
router.get('/:id', employeeController.getEmployeeById);

module.exports = router;

