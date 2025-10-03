# Employee Management System

A full-stack CRUD application for managing employee data with a clean and modern UI.

## Features

### Backend
- ✅ RESTful API with Express.js
- ✅ SQLite database for data persistence
- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Input validation
- ✅ Search functionality
- ✅ Error handling
- ✅ Jest tests for all endpoints

### Frontend
- ✅ React 18 with functional components
- ✅ Responsive design
- ✅ Employee list with table view
- ✅ Add/Edit employees via modal
- ✅ Delete with confirmation
- ✅ Search/filter by name, email, or position
- ✅ Form validation
- ✅ Beautiful gradient UI
- ✅ Success/error notifications
- ✅ Loading states

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

4. Run tests (optional):
```bash
npm test
```

### Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

App will open at `http://localhost:3000`

## API Endpoints

- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `GET /api/employees/search/:term` - Search employees
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Project Structure

```
employee-management/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   └── employees.js
│   ├── tests/
│   │   └── employees.test.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.js
│   │   │   ├── EmployeeForm.css
│   │   │   ├── EmployeeList.js
│   │   │   ├── EmployeeList.css
│   │   │   ├── Modal.js
│   │   │   ├── Modal.css
│   │   │   ├── SearchBar.js
│   │   │   └── SearchBar.css
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Technology Stack

### Backend
- Node.js
- Express.js
- SQLite3
- Jest & Supertest (testing)

### Frontend
- React 18
- Axios
- CSS3

## Features Implemented

### Core Requirements
- ✅ Full CRUD operations
- ✅ SQLite database
- ✅ RESTful API
- ✅ Employee list display
- ✅ Add employee form
- ✅ Edit employee functionality
- ✅ Delete employee functionality

### Bonus Features
- ✅ Search/filter functionality
- ✅ Frontend form validation
- ✅ Backend API tests
- ✅ Clean and modern UI
- ✅ Responsive design
- ✅ Error handling
- ✅ Success notifications

## Screenshots

The application features:
- Gradient purple background
- Clean white cards
- Modern table with hover effects
- Modal for add/edit forms
- Search bar with real-time filtering
- Animated buttons and transitions

## Author

Created for Employee Management System Project

## License

MIT
