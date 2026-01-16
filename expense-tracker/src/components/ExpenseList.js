import React from 'react';
import './ExpenseList.css';

function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return (
      <div className="expense-list-empty">
        <div className="empty-icon">📝</div>
        <h3>No expenses yet</h3>
        <p>Add your first expense to start tracking!</p>
      </div>
    );
  }

  return (
    <div className="expense-list-container">
      <h2>Recent Expenses ({expenses.length})</h2>
      <ul className="expense-list">
        {expenses.map(expense => (
          <li key={expense.id} className="expense-item">
            <div 
              className="expense-category-indicator"
              style={{ backgroundColor: expense.categoryColor }}
            />
            <div className="expense-details">
              <div className="expense-top">
                <span className="expense-category">{expense.categoryLabel}</span>
                <span className="expense-amount">${expense.amount.toFixed(2)}</span>
              </div>
              <div className="expense-bottom">
                <span className="expense-description">{expense.description}</span>
                <span className="expense-date">{expense.date}</span>
              </div>
            </div>
            <button 
              className="delete-btn"
              onClick={() => onDeleteExpense(expense.id)}
              title="Delete expense"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
