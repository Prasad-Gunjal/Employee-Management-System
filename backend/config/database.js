const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Use different database for testing
const dbName = process.env.NODE_ENV === 'test' ? 'employees_test.db' : 'employees.db';
const dbPath = path.resolve(__dirname, '..', dbName);

class Database {
  constructor() {
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err.message);
      } else {
        console.log(`Connected to ${dbName} SQLite database`);
        this.createTable();
      }
    });
  }

  createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        position TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    this.db.run(sql, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      } else {
        console.log('Employees table ready');
      }
    });
  }

  // Get all employees
  getAllEmployees(callback) {
    const sql = 'SELECT * FROM employees ORDER BY created_at DESC';
    this.db.all(sql, [], callback);
  }

  // Get single employee
  getEmployeeById(id, callback) {
    const sql = 'SELECT * FROM employees WHERE id = ?';
    this.db.get(sql, [id], callback);
  }

  // Create employee
  createEmployee(name, email, position, callback) {
    const sql = 'INSERT INTO employees (name, email, position) VALUES (?, ?, ?)';
    this.db.run(sql, [name, email, position], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, this.lastID);
      }
    });
  }

  // Update employee
  updateEmployee(id, name, email, position, callback) {
    const sql = 'UPDATE employees SET name = ?, email = ?, position = ? WHERE id = ?';
    this.db.run(sql, [name, email, position, id], function(err) {
      callback(err, this.changes);
    });
  }

  // Delete employee
  deleteEmployee(id, callback) {
    const sql = 'DELETE FROM employees WHERE id = ?';
    this.db.run(sql, [id], function(err) {
      callback(err, this.changes);
    });
  }

  // Search employees
  searchEmployees(searchTerm, callback) {
    const sql = `
      SELECT * FROM employees 
      WHERE name LIKE ? OR email LIKE ? OR position LIKE ?
      ORDER BY created_at DESC
    `;
    const search = `%${searchTerm}%`;
    this.db.all(sql, [search, search, search], callback);
  }

  // Close database connection
  close() {
    this.db.close();
  }
}

module.exports = new Database();
