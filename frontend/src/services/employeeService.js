import axios from 'axios';

const API_URL = '/api/employees';

const employeeService = {
  // Get all employees
  getAllEmployees: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Get single employee
  getEmployeeById: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Create employee
  createEmployee: async (employeeData) => {
    const response = await axios.post(API_URL, employeeData);
    return response.data;
  },

  // Update employee
  updateEmployee: async (id, employeeData) => {
    const response = await axios.put(`${API_URL}/${id}`, employeeData);
    return response.data;
  },

  // Delete employee
  deleteEmployee: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  // Search employees
  searchEmployees: async (searchTerm) => {
    const response = await axios.get(`${API_URL}/search/${searchTerm}`);
    return response.data;
  }
};

export default employeeService;
