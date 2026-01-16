# Personal Expense Tracker

A simple, clean React application for tracking your daily expenses. Data is stored in memory only (no backend required).

## Features

- ✅ **Add Expenses** - Enter amount, select category, and add optional description
- ✅ **Display Expense List** - View all your expenses with category, amount, and date
- ✅ **Show Total Spending** - See your total spending at a glance
- ✅ **Delete Expenses** - Remove individual expenses from the list
- ✅ **Multiple Categories** - Food, Transport, Shopping, Entertainment, Utilities, Health, Other

## Screenshots

The app features:
- A clean, modern UI with gradient styling
- Responsive design that works on desktop and mobile
- Color-coded expense categories
- Real-time total calculation

## Installation & Running

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd expense-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## Project Structure

```
expense-tracker/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── ExpenseForm.js    # Form to add new expenses
│   │   ├── ExpenseForm.css
│   │   ├── ExpenseList.js    # List of all expenses
│   │   ├── ExpenseList.css
│   │   ├── TotalSpending.js  # Total spending display
│   │   └── TotalSpending.css
│   ├── App.js              # Main app component with state
│   ├── App.css
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies
└── README.md              # This file
```

## Technologies Used

- React 18
- CSS3 (with Flexbox and Gradients)
- Create React App

## Constraints

- Data is stored in memory only (refreshing the page will clear all data)
- No backend or database integration
- No export functionality

## License

MIT
