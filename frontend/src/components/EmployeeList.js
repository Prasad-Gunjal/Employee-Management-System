import React from 'react';
import './EmployeeList.css';

const EmployeeList = ({ employees, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No Employees Found</h3>
        <p>Start by adding your first employee using the form above!</p>
      </div>
    );
  }

  return (
    <div className="employee-list-container">
      <div className="list-header">
        <h2>Employee List</h2>
        <div className="employee-count">
          <span className="count-badge">{employees.length}</span>
          <span className="count-text">
            {employees.length === 1 ? 'Employee' : 'Employees'}
          </span>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr key={employee.id} className="employee-row">
                <td className="employee-number">{index + 1}</td>
                <td className="employee-name">
                  <div className="name-avatar">{employee.name.charAt(0).toUpperCase()}</div>
                  <span>{employee.name}</span>
                </td>
                <td className="employee-email">{employee.email}</td>
                <td className="employee-position">
                  <span className="position-badge">{employee.position}</span>
                </td>
                <td className="employee-actions">
                  <button
                    onClick={() => onEdit(employee)}
                    className="btn-action btn-edit"
                    title="Edit Employee"
                  >
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                    <span className="text">Edit</span>
                  </button>
                  <button
                    onClick={() => onDelete(employee.id, employee.name)}
                    className="btn-action btn-delete"
                    title="Delete Employee"
                  >
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                    <span className="text">Delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
