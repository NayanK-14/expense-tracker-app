# Expense Tracker - Full Stack Application

A comprehensive full-stack expense tracking application with user authentication, expense management, and data visualization features.

## Features

### User Authentication
- **Sign Up**: Create a new account with email and password
- **Login**: Secure authentication using JWT (JSON Web Token)
- Password hashing with bcrypt for security

### Expense Management
- **Add Expense**: Create new expenses with category, amount, and optional comments
- **View Expenses**: Display all expenses in a sortable table (sorted by latest first)
- **Edit Expense**: Update existing expense details
- **Delete Expense**: Remove expenses with confirmation
- All expenses are user-specific and private

### Data Visualization
- **Statistics Page**: Interactive pie chart showing expense distribution by category
- Category breakdown with percentages and totals
- Visual representation using Chart.js

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **SQLite** database (lightweight, no setup required)
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **React Router** for navigation
- **Tailwind CSS** for modern, responsive UI
- **Chart.js** with **react-chartjs-2** for data visualization
- **Axios** for API calls

## Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## Usage Guide

### Managing Expenses

1. **Add Expense**: 
   - Click the "Add Expense" button on the dashboard
   - Fill in the category (e.g., "Food", "Transport", "Entertainment")
   - Enter the amount (positive number)
   - Optionally add comments
   - Click "Add Expense" to save

2. **View Expenses**: 
   - All expenses are displayed in a table sorted by creation date (newest first)
   - The table shows: Category, Amount, Created At, Updated At, and Comments

3. **Edit Expense**: 
   - Click the "Edit" button next to any expense
   - Modify the fields
   - Click "Update Expense" to save changes

4. **Delete Expense**: 
   - Click the "Delete" button next to any expense
   - Confirm the deletion in the pop-up dialogue

### Viewing Statistics

1. Click on "Statistics" in the navigation bar
2. View the interactive pie chart showing expense distribution by category
3. See the detailed breakdown with totals and percentages for each category

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/login` - Login and get JWT token

### Expenses (Requires Authentication - Bearer Token)
- `GET /api/expenses` - Get all expenses for the authenticated user
- `GET /api/expenses/:id` - Get a specific expense
- `POST /api/expenses` - Create a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense
- `GET /api/expenses/stats/categories` - Get expense statistics by category

```

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Protected routes requiring valid tokens
- Input validation on both client and server
- SQL injection protection through parameterized queries
- CORS enabled for frontend-backend communication


## License

This project is open source and available under the MIT License.


