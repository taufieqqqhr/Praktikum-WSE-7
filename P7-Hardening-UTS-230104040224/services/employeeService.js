let employees = [
  { id: 1, name: "Andi", position: "Backend Developer" },
  { id: 2, name: "Budi", position: "Frontend Developer" }
];

const getAllEmployees = () => {
  return employees;
};

const getEmployeeById = (id) => {
  return employees.find(emp => emp.id === id);
};

const createEmployee = (data) => {
  if (!data.name || !data.position) {
    return null;
  }

  const newEmployee = {
    id: employees.length + 1,
    ...data
  };

  employees.push(newEmployee);
  return newEmployee;
};

const updateEmployee = (id, data) => {
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) return null;

  employees[index] = { ...employees[index], ...data };
  return employees[index];
};

const deleteEmployee = (id) => {
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) return false;

  employees.splice(index, 1);
  return true;
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
