import React, { useState, useEffect } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import Modal from './components/Modal';
import SearchBar from './components/SearchBar';
import employeeService from './services/employeeService';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    // Filter employees based on search term
    if (searchTerm.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const term = searchTerm.toLowerCase();
      const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(term) ||
        emp.email.toLowerCase().includes(term) ||
        emp.position.toLowerCase().includes(term)
      );
      setFilteredEmployees(filtered);
    }
  }, [searchTerm, employees]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch employees. Please check if the backend server is running.');
      console.error('Error fetching employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setCurrentEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (employee) => {
    setCurrentEmployee(employee);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (currentEmployee) {
        await employeeService.updateEmployee(currentEmployee.id, formData);
        setSuccess(`✓ Employee "${formData.name}" updated successfully!`);
      } else {
        await employeeService.createEmployee(formData);
        setSuccess(`✓ Employee "${formData.name}" added successfully!`);
      }
      
      setIsModalOpen(false);
      setCurrentEmployee(null);
      fetchEmployees();
      
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setLoading(true);
      setError('');
      setSuccess('');

      try {
        await employeeService.deleteEmployee(id);
        setSuccess(`✓ Employee "${name}" deleted successfully!`);
        fetchEmployees();
        
        setTimeout(() => setSuccess(''), 4000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete employee. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setCurrentEmployee(null);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>👥 Employee Management System</h1>
            <p className="header-subtitle">Manage your team efficiently</p>
          </div>
          <button onClick={handleAddClick} className="btn-add">
            <span className="btn-icon">+</span>
            <span className="btn-text">Add Employee</span>
          </button>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <span>{error}</span>
            <button className="alert-close" onClick={() => setError('')}>✕</button>
          </div>
        )}
        
        {success && (
          <div className="alert alert-success">
            <span className="alert-icon">✓</span>
            <span>{success}</span>
            <button className="alert-close" onClick={() => setSuccess('')}>✕</button>
          </div>
        )}

        <SearchBar onSearch={handleSearch} />
        
        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          loading={loading}
        />

        {searchTerm && filteredEmployees.length === 0 && !loading && (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No Results Found</h3>
            <p>No employees match your search for "{searchTerm}"</p>
          </div>
        )}
      </main>

      <Modal isOpen={isModalOpen} onClose={handleCancel}>
        <EmployeeForm
          employee={currentEmployee}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Modal>

      <footer className="app-footer">
        <p>© 2025 Employee Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
