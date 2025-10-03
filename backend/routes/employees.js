const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Validation helper
const validateEmployee = (name, email, position) => {
  const errors = [];
  
  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  }
  
  if (!email || email.trim().length === 0) {
    errors.push('Email is required');
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.push('Please enter a valid email');
  }
  
  if (!position || position.trim().length === 0) {
    errors.push('Position is required');
  }
  
  return errors;
};

// GET all employees
router.get('/', (req, res) => {
  database.getAllEmployees((err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching employees', error: err.message });
    }
    res.json(rows);
  });
});

// GET single employee
router.get('/:id', (req, res) => {
  database.getEmployeeById(req.params.id, (err, row) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching employee', error: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(row);
  });
});

// SEARCH employees
router.get('/search/:term', (req, res) => {
  database.searchEmployees(req.params.term, (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error searching employees', error: err.message });
    }
    res.json(rows);
  });
});

// CREATE new employee
router.post('/', (req, res) => {
  const { name, email, position } = req.body;
  
  // Validate input
  const errors = validateEmployee(name, email, position);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(', ') });
  }
  
  database.createEmployee(name.trim(), email.trim(), position.trim(), (err, id) => {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      return res.status(500).json({ message: 'Error creating employee', error: err.message });
    }
    
    // Return the created employee
    database.getEmployeeById(id, (err, row) => {
      if (err) {
        return res.status(500).json({ message: 'Error fetching created employee' });
      }
      res.status(201).json(row);
    });
  });
});

// UPDATE employee
router.put('/:id', (req, res) => {
  const { name, email, position } = req.body;
  const { id } = req.params;
  
  // Validate input
  const errors = validateEmployee(name, email, position);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(', ') });
  }
  
  database.updateEmployee(id, name.trim(), email.trim(), position.trim(), (err, changes) => {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      return res.status(500).json({ message: 'Error updating employee', error: err.message });
    }
    
    if (changes === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    // Return the updated employee
    database.getEmployeeById(id, (err, row) => {
      if (err) {
        return res.status(500).json({ message: 'Error fetching updated employee' });
      }
      res.json(row);
    });
  });
});

// DELETE employee
router.delete('/:id', (req, res) => {
  database.deleteEmployee(req.params.id, (err, changes) => {
    if (err) {
      return res.status(500).json({ message: 'Error deleting employee', error: err.message });
    }
    
    if (changes === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    
    res.json({ message: 'Employee deleted successfully' });
  });
});

module.exports = router;
