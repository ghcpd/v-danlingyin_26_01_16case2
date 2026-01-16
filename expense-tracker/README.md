# Personal Expense Tracker

A simple, elegant frontend application for tracking personal expenses built with React and Vite.

## Features

- ✅ Add expenses with amount and category
- ✅ Display expense list with date stamps
- ✅ Show total spending calculation
- ✅ Delete individual expenses
- ✅ In-memory data storage
- ✅ Responsive design

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Navigate to the project directory:
```bash
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Usage

1. **Add an Expense**: 
   - Enter the amount in dollars
   - Select a category from the dropdown
   - Click "Add Expense"

2. **View Expenses**: 
   - All expenses are listed below the form
   - Each expense shows the category, date, and amount

3. **View Total**: 
   - The total spending is displayed prominently in the middle section

4. **Delete an Expense**: 
   - Click the "×" button on any expense to remove it

## Technology Stack

- **React 18.2**: UI framework
- **Vite 5.0**: Build tool and development server
- **CSS3**: Styling with modern features

## Project Structure

```
expense-tracker/
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── src/
│   ├── main.jsx        # React application entry
│   ├── App.jsx         # Main application component
│   └── App.css         # Application styles
└── README.md          # This file
```

## Notes

- Data is stored in memory only and will be lost on page refresh
- No backend or export functionality (as per specifications)
- All calculations and state management happen on the frontend
