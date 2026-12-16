const { DATA_FILES } = require('../config/constants');
const { readData, writeData } = require('../utils/fileStore');
const { generateId } = require('../utils/idGenerator');
const AppError = require('../utils/AppError');

async function createEmployee({ name, email, department, status = 'Active' }) {
  const employees = await readData(DATA_FILES.EMPLOYEES);
  const duplicate = employees.find((e) => e.email.toLowerCase() === email.toLowerCase());
  if (duplicate) {
    throw new AppError('An employee with this email already exists', 409);
  }

  const employee = {
    employeeId: generateId('EMP', employees, 'employeeId'),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    department: department.trim(),
    status
  };

  employees.push(employee);
  await writeData(DATA_FILES.EMPLOYEES, employees);
  return employee;
}

async function getEmployeeById(employeeId) {
  const employees = await readData(DATA_FILES.EMPLOYEES);
  const employee = employees.find((e) => e.employeeId === employeeId);
  if (!employee) {
    throw new AppError(`Employee not found: ${employeeId}`, 404);
  }
  return employee;
}

module.exports = {
  createEmployee,
  getEmployeeById
};

