const employeeService = require('../services/employeeService');

async function createEmployee(req, res) {
  const employee = await employeeService.createEmployee(req.body);
  res.status(201).json({ success: true, data: employee });
}

async function getEmployeeById(req, res) {
  const employee = await employeeService.getEmployeeById(req.params.id);
  res.status(200).json({ success: true, data: employee });
}

module.exports = {
  createEmployee,
  getEmployeeById
};

