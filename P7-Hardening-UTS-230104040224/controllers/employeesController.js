const employeeService = require("../services/employeeService");

const getAllEmployees = (req, res) => {
  const employees = employeeService.getAllEmployees();
  res.status(200).json(employees);
};

const getEmployeeById = (req, res) => {
  const id = parseInt(req.params.id);
  const employee = employeeService.getEmployeeById(id);

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json(employee);
};

const createEmployee = (req, res) => {
  const newEmployee = employeeService.createEmployee(req.body);

  if (!newEmployee) {
    return res.status(400).json({
      message: "Name and position are required"
    });
  }

  res.status(201).json(newEmployee);
};

const updateEmployee = (req, res) => {
  const id = parseInt(req.params.id);
  const updatedEmployee = employeeService.updateEmployee(id, req.body);

  if (!updatedEmployee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json(updatedEmployee);
};

const deleteEmployee = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = employeeService.deleteEmployee(id);

  if (!deleted) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(204).send();
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
