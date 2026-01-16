import React, { useState } from 'react';
import './ExpenseForm.css';

const CATEGORIES = [
  { value: 'food', label: '🍔 Food & Dining', color: '#ff6b6b' },
  { value: 'transport', label: '🚗 Transportation', color: '#4ecdc4' },
  { value: 'shopping', label: '🛍️ Shopping', color: '#45b7d1' },
  { value: 'entertainment', label: '🎬 Entertainment', color: '#96ceb4' },
  { value: 'utilities', label: '💡 Utilities', color: '#ffeaa7' },
  { value: 'health', label: '🏥 Health', color: '#dfe6e9' },
  { value: 'other', label: '📦 Other', color: '#a29bfe' }
];

function ExpenseForm({ onAddExpense }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!category) {
      setError('Please select a category');
      return;
    }

    const selectedCategory = CATEGORIES.find(c => c.value === category);

    onAddExpense({
      amount: parseFloat(amount),
      category: selectedCategory.value,
      categoryLabel: selectedCategory.label,
      categoryColor: selectedCategory.color,
      description: description.trim() || 'No description'
    });

    setAmount('');
    setCategory('');
    setDescription('');
  };

  return (
    <div className="expense-form-container">
      <h2>Add New Expense</h2>
      <form className="expense-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description (optional)</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this expense for?"
            maxLength={100}
          />
        </div>

        <button type="submit" className="submit-btn">
          ➕ Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
