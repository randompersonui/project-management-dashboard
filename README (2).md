# 💳 Spendly — Expense Tracker Dashboard

A modern, responsive personal finance and expense tracking dashboard built using **HTML5**, **CSS3**, and vanilla **JavaScript**.

This project is part of my **150-Day Frontend Developer Challenge**. Day 8 focuses on **DOM manipulation**, **state management**, **local storage persistence**, and **dynamic UI updates**.

---

# 📸 Project Preview

### 🖥️ Desktop View

![Desktop Preview](./screenshots/desktop.png)

### 📱 Mobile View

![Mobile Preview](./screenshots/mobile.png)

> Add your screenshots to the `screenshots` folder using the filenames above.

---

# ✨ Features

- Responsive financial dashboard design
- Dynamic total balance, income, expenses, and monthly spending calculation
- Add new transactions (Income / Expense) via interactive modal
- Transaction categorisation (Food, Transport, Shopping, Bills, Entertainment, Health, Salary, Other)
- Filter transactions by type (All, Income, Expense)
- Instant live search by transaction name or category
- Dynamic category-wise expense breakdown with visual progress bars
- Delete transaction functionality with state update
- Persistent local storage support (`localStorage`)
- Auto-focused input fields & keyboard navigation (`Escape` to close modal)
- Custom fallback UI state for empty transaction lists
- Accessible form validation and responsive layout

---

# 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Google Fonts (`DM Sans`)

---

# 📚 Concepts Learned

## HTML5

- Form controls (`<input type="date">`, `<input type="number">`, `<select>`, `<textarea>`)
- Accessible modal structuring
- Semantic markup layout (`<aside>`, `<main>`, `<header>`, `<section>`, `<article>`)
- Custom data attributes (`data-view`, `data-filter`, `data-id`)

## CSS3

- Custom CSS Variables (`:root`)
- Flexbox layout & CSS Grid
- Responsive layouts using media queries
- Custom scrollbars and text truncation (`text-overflow: ellipsis`)
- Smooth modal popup transitions (`@keyframes modalIn`)
- Dynamic progress bar styling

## JavaScript (ES6+)

- DOM Selection & Event Handling (`addEventListener`, Event Delegation)
- Array manipulation methods (`filter()`, `reduce()`, `sort()`, `slice()`, `unshift()`)
- Dynamic HTML rendering & sanitisation (`escapeHTML`)
- `localStorage` for data persistence
- Date formatting with Native JS (`Intl.NumberFormat`, `toLocaleDateString`)
- Keyboard accessibility (`Escape` event handlers)

---

# 📊 HTML & JavaScript Structure

### Modal Form Structure

```html
<form id="transactionForm">
  <input type="text" id="transactionName" placeholder="e.g. Groceries" required />
  <select id="transactionType">
    <option value="expense">Expense</option>
    <option value="income">Income</option>
  </select>
  <input type="number" id="transactionAmount" min="0.01" step="0.01" required />
  <select id="transactionCategory">
    <option value="Food">Food</option>
    <option value="Salary">Salary</option>
  </select>
  <input type="date" id="transactionDate" required />
  <textarea id="transactionNote" rows="3"></textarea>
  <button type="submit" class="save-button">Add transaction</button>
</form>
```

### Local Storage Logic

```javascript
// Load transactions or fallback to defaults
let transactions = JSON.parse(localStorage.getItem("spendlyTransactions")) || defaultTransactions;

// Save state to local storage
function saveTransactions() {
  localStorage.setItem("spendlyTransactions", JSON.stringify(transactions));
}
```

---

# ♿ Accessibility

- Interactive controls (`<button>`, `<input>`, `<select>`) use clear semantics.
- Inputs feature `required` attributes and clear `placeholder` text for input validation.
- Modal backdrop can be dismissed via keyboard interactions (`Escape` key).
- Text items feature strong contrast ratios using custom background tokens.

---

# 📱 Responsive Design

The app gracefully degrades across smaller screen sizes:
- **Desktop (1100px+)**: Sidebar with full labels, 4-column summary grid, 2-column dashboard layout.
- **Tablet (850px)**: Compact sidebar displaying icon-only triggers.
- **Mobile (600px & below)**: Single-column stacked layouts, mobile action trigger buttons, compact horizontal navigation filters.

---

# 📁 Folder Structure

```text
spendly-expense-tracker/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

---

# 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/codingwithvignesh/spendly-expense-tracker.git
```

### 2. Open the Project

```bash
cd spendly-expense-tracker
```

### 3. Run the Project

Open `index.html` in any modern web browser.

No build tools, Node modules, or package dependencies required.

---

# 🌐 Live Demo

### 🚀 Portfolio Website

https://vigneshux.netlify.app

### 💻 GitHub Profile

https://github.com/codingwithvignesh

### 📂 Project Repository

https://github.com/codingwithvignesh/spendly-expense-tracker

---

# 📷 Screenshots

Place your screenshots inside:

```text
screenshots/
├── desktop.png
└── mobile.png
```

---

# 🎯 Learning Objectives

After completing this challenge, I learned how to:

- Store, update, and manage state in local browser memory (`localStorage`)
- Perform math and aggregate operations over array objects (`reduce`, `filter`)
- Render dynamic components smoothly without UI re-renders
- Handle user input securely by escaping standard HTML markup
- Handle modal visibility state via modern overlay patterns
- Parse custom local currency and date instances using native JavaScript APIs

---

# 💼 Real-World Use Cases

Personal expense dashboards are commonly used for:

- Personal budget planning apps
- SaaS financial dashboards
- Expense reporting software
- E-commerce revenue management tools
- Subscription management platforms

---

# 🧠 Today I Learned

### JavaScript

I learned how to format numerical currency effortlessly:

```javascript
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);
}
```

I also learned how to leverage **Event Delegation** to handle deletion triggers dynamically on generated lists:

```javascript
fullTransactionList.addEventListener("click", event => {
  const button = event.target.closest(".delete-transaction");
  if (!button) return;
  const id = Number(button.dataset.id);
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  renderAll();
});
```

---

# 📝 Revision Notes

### Array Calculation Pattern

```javascript
const totalExpenses = transactions
  .filter(item => item.type === "expense")
  .reduce((total, item) => total + Number(item.amount), 0);
```

### Dynamic Date Formatting

```javascript
function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
```

---

# 🔮 Future Improvements

- Export transaction records to CSV/PDF files
- Add custom category creation support
- Integrate interactive charts (Chart.js) for visualization
- Add currency conversion options (USD, EUR, INR)
- Set monthly budget limits with alert triggers

---

# 📊 150-Day Frontend Challenge Progress

| Day | Project | Main Topic | Status |
|---|---|---|---|
| ✅ Day 01 | Personal Profile Page | HTML Boilerplate | Completed |
| ✅ Day 02 | Restaurant Menu | Headings & Paragraphs | Completed |
| ✅ Day 03 | News Article | Text Formatting | Completed |
| ✅ Day 04 | Wanderly | Links | Completed |
| ✅ Day 05 | Photo Gallery | Images | Completed |
| ✅ Day 06 | Chennai City Guide | Lists | Completed |
| ✅ Day 07 | Student Academic Dashboard | Tables | Completed |
| ✅ Day 08 | Spendly Expense Tracker | JavaScript DOM & State | Completed |

### Progress

**8 / 150 Days Completed** 🚀

---

# 📌 Project Information

**Challenge:** 150-Day Frontend Developer Challenge

**Day:** 08

**Category:** JavaScript (ES6+)

**Main Topic:** DOM Manipulation & Local Storage State Management

**Project Type:** Expense Tracker Dashboard

**Difficulty:** Intermediate

---

# 👨‍💻 Author

## Vignesh

**UI/UX Designer & Frontend Developer**

I am building my frontend development skills through a structured **150-Day Frontend Developer Challenge**, creating practical projects and publishing them on GitHub.

### 🌐 Portfolio

https://vigneshux.netlify.app

### 💻 GitHub

https://github.com/codingwithvignesh

### 📂 Day 8 Repository

https://github.com/codingwithvignesh/spendly-expense-tracker

---

# 📄 License

This project was created for **educational and portfolio purposes** as part of my **150-Day Frontend Developer Challenge**.

Feel free to explore the code and use it for learning purposes.
