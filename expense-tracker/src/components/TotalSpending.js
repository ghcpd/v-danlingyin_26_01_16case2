import React from 'react';
import './TotalSpending.css';

function TotalSpending({ total }) {
  return (
    <div className="total-spending">
      <div className="total-label">Total Spending</div>
      <div className="total-amount">${total.toFixed(2)}</div>
      <div className="total-note">
        {total === 0 
          ? 'Start adding expenses to track your spending'
          : 'Keep tracking to manage your budget'}
      </div>
    </div>
  );
}

export default TotalSpending;
