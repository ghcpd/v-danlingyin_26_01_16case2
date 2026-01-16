import './styles.css';

const app = document.getElementById('app');

const state = {
  expenses: [],
};

const formatCurrency = (value) => {
  if (Number.isNaN(value)) return '$0.00';
  return `$${value.toFixed(2)}`;
};

const render = () => {
  const total = state.expenses.reduce((sum, item) => sum + item.amount, 0);
  const emptyMessage = state.expenses.length === 0
    ? '<div class="empty">No expenses yet. Start tracking to see your total.</div>'
    : '';

  const rows = state.expenses
    .map(
      (item) => `
        <tr>
          <td>${item.category}</td>
          <td class="amount">${formatCurrency(item.amount)}</td>
          <td>${item.note || '—'}</td>
        </tr>
      `,
    )
    .join('');

  app.innerHTML = `
    <main class="shell">
      <header class="hero">
        <div>
          <p class="eyebrow">Personal Finance</p>
          <h1>Personal Expense Tracker</h1>
          <p class="lede">Capture spending in seconds, keep totals at a glance. Everything stays in memory for quick sessions.</p>
        </div>
        <div class="total-card">
          <p class="label">Total spending</p>
          <p class="total">${formatCurrency(total)}</p>
        </div>
      </header>

      <section class="panel">
        <div class="panel-header">
          <div>
            <p class="label">Add an expense</p>
            <h2>Log a new entry</h2>
          </div>
        </div>
        <form class="expense-form" aria-label="Add expense">
          <div class="field">
            <label for="amount">Amount</label>
            <div class="input-wrap">
              <span class="prefix">$</span>
              <input id="amount" name="amount" type="number" min="0" step="0.01" placeholder="0.00" required />
            </div>
          </div>
          <div class="field">
            <label for="category">Category</label>
            <input id="category" name="category" type="text" placeholder="e.g. Groceries" required />
          </div>
          <div class="field">
            <label for="note">Note (optional)</label>
            <input id="note" name="note" type="text" placeholder="Add a short note" />
          </div>
          <button type="submit" class="primary">Add expense</button>
        </form>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <p class="label">Expense list</p>
            <h2>Recent activity</h2>
          </div>
          <p class="count">${state.expenses.length} item${state.expenses.length === 1 ? '' : 's'}</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th class="amount">Amount</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              ${rows || emptyMessage}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  `;

  attachFormHandler();
};

const attachFormHandler = () => {
  const form = document.querySelector('.expense-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const amount = Number(formData.get('amount'));
    const category = formData.get('category').trim();
    const note = formData.get('note').trim();

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Enter an amount greater than zero.');
      return;
    }

    if (!category) {
      alert('Category is required.');
      return;
    }

    state.expenses.unshift({
      id: crypto.randomUUID(),
      amount,
      category,
      note,
    });

    form.reset();
    render();
  });
};

render();
