import { useState } from 'react'

function App() {
  const [expenses, setExpenses] = useState([])
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  const categories = [
    'Food',
    'Transportation',
    'Entertainment',
    'Utilities',
    'Healthcare',
    'Shopping',
    'Other'
  ]

  const handleAddExpense = (e) => {
    e.preventDefault()
    
    if (!amount || !category) {
      alert('Please fill in all fields')
      return
    }

    const parsedAmount = parseFloat(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    const newExpense = {
      id: Date.now(),
      amount: parsedAmount,
      category: category,
      date: new Date().toLocaleDateString()
    }

    setExpenses([...expenses, newExpense])
    setAmount('')
    setCategory('')
  }

  const getTotalSpending = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0).toFixed(2)
  }

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Personal Expense Tracker</h1>
        
        <div className="add-expense-section">
          <h2>Add New Expense</h2>
          <form onSubmit={handleAddExpense}>
            <div className="form-group">
              <label htmlFor="amount">Amount ($)</label>
              <input
                type="number"
                id="amount"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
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
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            
            <button type="submit" className="btn-add">Add Expense</button>
          </form>
        </div>

        <div className="total-section">
          <h2>Total Spending</h2>
          <div className="total-amount">${getTotalSpending()}</div>
        </div>

        <div className="expenses-list-section">
          <h2>Expense List</h2>
          {expenses.length === 0 ? (
            <p className="empty-message">No expenses yet. Add your first expense above!</p>
          ) : (
            <div className="expenses-list">
              {expenses.map((expense) => (
                <div key={expense.id} className="expense-item">
                  <div className="expense-info">
                    <span className="expense-category">{expense.category}</span>
                    <span className="expense-date">{expense.date}</span>
                  </div>
                  <div className="expense-amount-row">
                    <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                    <button 
                      onClick={() => handleDeleteExpense(expense.id)}
                      className="btn-delete"
                      aria-label="Delete expense"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
