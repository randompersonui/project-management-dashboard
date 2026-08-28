/* =========================================
   SPENDLY
   PERSONAL EXPENSE TRACKER
========================================= */


/* =========================================
   DEFAULT DATA
========================================= */

const defaultTransactions = [
  {
    id: 1,
    name: "Monthly salary",
    type: "income",
    amount: 4200,
    category: "Salary",
    date: "2025-03-01",
    note: "Monthly salary"
  },

  {
    id: 2,
    name: "Groceries",
    type: "expense",
    amount: 84.50,
    category: "Food",
    date: "2025-03-03",
    note: "Weekly groceries"
  },

  {
    id: 3,
    name: "Netflix subscription",
    type: "expense",
    amount: 15.99,
    category: "Entertainment",
    date: "2025-03-05",
    note: "Monthly subscription"
  },

  {
    id: 4,
    name: "Uber ride",
    type: "expense",
    amount: 22.40,
    category: "Transport",
    date: "2025-03-08",
    note: "Office trip"
  },

  {
    id: 5,
    name: "Freelance project",
    type: "income",
    amount: 850,
    category: "Other",
    date: "2025-03-10",
    note: "UI design project"
  },

  {
    id: 6,
    name: "New headphones",
    type: "expense",
    amount: 129.99,
    category: "Shopping",
    date: "2025-03-12",
    note: "Work headphones"
  },

  {
    id: 7,
    name: "Electricity bill",
    type: "expense",
    amount: 75,
    category: "Bills",
    date: "2025-03-15",
    note: "Monthly electricity"
  }
];


/* =========================================
   LOAD DATA
========================================= */

let transactions =
  JSON.parse(
    localStorage.getItem("spendlyTransactions")
  ) || defaultTransactions;


/* =========================================
   STATE
========================================= */

let currentFilter = "all";


/* =========================================
   DOM ELEMENTS
========================================= */

const searchInput =
  document.getElementById("searchInput");

const transactionList =
  document.getElementById("transactionList");

const fullTransactionList =
  document.getElementById("fullTransactionList");

const categoryList =
  document.getElementById("categoryList");

const modal =
  document.getElementById("transactionModal");

const transactionForm =
  document.getElementById("transactionForm");

const transactionName =
  document.getElementById("transactionName");

const transactionType =
  document.getElementById("transactionType");

const transactionAmount =
  document.getElementById("transactionAmount");

const transactionCategory =
  document.getElementById("transactionCategory");

const transactionDate =
  document.getElementById("transactionDate");

const transactionNote =
  document.getElementById("transactionNote");


/* =========================================
   SAVE
========================================= */

function saveTransactions() {

  localStorage.setItem(
    "spendlyTransactions",
    JSON.stringify(transactions)
  );

}


/* =========================================
   CURRENCY
========================================= */

function formatCurrency(amount) {

  return new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD"
    }
  ).format(amount);

}


/* =========================================
   DATE
========================================= */

function formatDate(dateString) {

  const date =
    new Date(dateString + "T00:00:00");

  return date.toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric"
    }
  );

}


/* =========================================
   TODAY
========================================= */

function getToday() {

  const date = new Date();

  const year =
    date.getFullYear();

  const month =
    String(date.getMonth() + 1)
      .padStart(2, "0");

  const day =
    String(date.getDate())
      .padStart(2, "0");

  return `${year}-${month}-${day}`;

}


/* =========================================
   CURRENT MONTH
========================================= */

function getCurrentMonth() {

  const date = new Date();

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;

}


/* =========================================
   UPDATE DATE
========================================= */

function updateDate() {

  const date = new Date();

  document.getElementById(
    "currentDate"
  ).textContent =
    date
      .toLocaleDateString(
        "en-US",
        {
          month: "long",
          year: "numeric"
        }
      )
      .toUpperCase();

}


/* =========================================
   ICON
========================================= */

function getCategoryIcon(category) {

  const icons = {

    Food: "🍴",

    Transport: "↗",

    Shopping: "□",

    Bills: "▤",

    Entertainment: "♪",

    Health: "+",

    Salary: "↗",

    Other: "•"

  };

  return icons[category] || "•";

}


/* =========================================
   CALCULATE SUMMARY
========================================= */

function updateSummary() {

  const income =
    transactions
      .filter(
        transaction =>
          transaction.type === "income"
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount),
        0
      );


  const expenses =
    transactions
      .filter(
        transaction =>
          transaction.type === "expense"
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount),
        0
      );


  const balance =
    income - expenses;


  const currentMonth =
    getCurrentMonth();


  const monthlyExpenses =
    transactions
      .filter(
        transaction =>
          transaction.type === "expense" &&
          transaction.date.startsWith(currentMonth)
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount),
        0
      );


  document.getElementById(
    "totalBalance"
  ).textContent =
    formatCurrency(balance);


  document.getElementById(
    "totalIncome"
  ).textContent =
    formatCurrency(income);


  document.getElementById(
    "totalExpenses"
  ).textContent =
    formatCurrency(expenses);


  document.getElementById(
    "monthlyExpenses"
  ).textContent =
    formatCurrency(monthlyExpenses);

}


/* =========================================
   RENDER RECENT TRANSACTIONS
========================================= */

function renderRecentTransactions() {

  const recent =
    [...transactions]
      .sort(
        (a, b) =>
          new Date(b.date) -
          new Date(a.date)
      )
      .slice(0, 6);


  transactionList.innerHTML = "";


  if (recent.length === 0) {

    transactionList.innerHTML = `
      <div class="empty-state">
        <strong>No transactions yet</strong>
        <span>Add your first transaction.</span>
      </div>
    `;

    return;
  }


  recent.forEach(transaction => {

    const item =
      document.createElement("div");

    item.className =
      "transaction-item";


    const sign =
      transaction.type === "income"
        ? "+"
        : "-";


    item.innerHTML = `

      <div class="transaction-icon">
        ${getCategoryIcon(transaction.category)}
      </div>

      <div class="transaction-details">

        <strong>
          ${escapeHTML(transaction.name)}
        </strong>

        <small>
          ${transaction.category}
          ·
          ${formatDate(transaction.date)}
        </small>

      </div>

      <div
        class="transaction-amount ${transaction.type}"
      >
        ${sign}${formatCurrency(transaction.amount)}
      </div>

    `;


    transactionList.appendChild(item);

  });

}


/* =========================================
   RENDER FULL LIST
========================================= */

function renderFullTransactions() {

  let filtered =
    [...transactions];


  const search =
    searchInput.value
      .trim()
      .toLowerCase();


  if (search) {

    filtered =
      filtered.filter(
        transaction =>
          transaction.name
            .toLowerCase()
            .includes(search) ||

          transaction.category
            .toLowerCase()
            .includes(search)
      );

  }


  if (currentFilter !== "all") {

    filtered =
      filtered.filter(
        transaction =>
          transaction.type === currentFilter
      );

  }


  filtered.sort(
    (a, b) =>
      new Date(b.date) -
      new Date(a.date)
  );


  fullTransactionList.innerHTML = "";


  if (filtered.length === 0) {

    fullTransactionList.innerHTML = `
      <div class="empty-state">
        <strong>No transactions found</strong>
        <span>
          Try another search or filter.
        </span>
      </div>
    `;

    return;

  }


  filtered.forEach(transaction => {

    const item =
      document.createElement("div");

    item.className =
      "full-item";


    const sign =
      transaction.type === "income"
        ? "+"
        : "-";


    item.innerHTML = `

      <div class="transaction-icon">
        ${getCategoryIcon(transaction.category)}
      </div>

      <div class="full-details">

        <strong>
          ${escapeHTML(transaction.name)}
        </strong>

        <small>
          ${formatDate(transaction.date)}
        </small>

      </div>

      <div class="full-category">
        ${transaction.category}
      </div>

      <div
        class="transaction-amount ${transaction.type}"
      >
        ${sign}${formatCurrency(transaction.amount)}
      </div>

      <button
        class="delete-transaction"
        data-id="${transaction.id}"
        title="Delete transaction"
      >
        ×
      </button>

    `;


    fullTransactionList.appendChild(item);

  });

}


/* =========================================
   CATEGORY BREAKDOWN
========================================= */

function renderCategories() {

  const expenses =
    transactions.filter(
      transaction =>
        transaction.type === "expense"
    );


  const totalExpenses =
    expenses.reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );


  const categoryTotals = {};


  expenses.forEach(transaction => {

    if (!categoryTotals[transaction.category]) {

      categoryTotals[transaction.category] = 0;

    }

    categoryTotals[transaction.category] +=
      Number(transaction.amount);

  });


  const categories =
    Object.entries(categoryTotals)
      .sort(
        (a, b) => b[1] - a[1]
      );


  categoryList.innerHTML = "";


  if (categories.length === 0) {

    categoryList.innerHTML = `
      <div class="empty-state">
        <strong>No expenses yet</strong>
        <span>Your spending breakdown will appear here.</span>
      </div>
    `;

    return;

  }


  categories.forEach(
    ([category, amount]) => {

      const percentage =
        totalExpenses === 0
          ? 0
          : Math.round(
              (amount / totalExpenses) * 100
            );


      const row =
        document.createElement("div");

      row.className =
        "category-row";


      row.innerHTML = `

        <div class="category-top">

          <span>
            ${category}
          </span>

          <span>
            ${formatCurrency(amount)}
          </span>

        </div>

        <div class="progress">

          <div
            class="progress-bar"
            style="width: ${percentage}%"
          ></div>

        </div>

      `;


      categoryList.appendChild(row);

    }
  );

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(value) {

  const element =
    document.createElement("div");

  element.textContent =
    value;

  return element.innerHTML;

}


/* =========================================
   OPEN MODAL
========================================= */

function openTransactionModal() {

  transactionForm.reset();

  transactionDate.value =
    getToday();

  transactionType.value =
    "expense";

  transactionCategory.value =
    "Food";

  modal.classList.add("show");

  setTimeout(
    () => transactionName.focus(),
    100
  );

}


/* =========================================
   CLOSE MODAL
========================================= */

function closeTransactionModal() {

  modal.classList.remove("show");

}


/* =========================================
   ADD TRANSACTION
========================================= */

transactionForm.addEventListener(
  "submit",
  event => {

    event.preventDefault();


    const name =
      transactionName.value.trim();


    const amount =
      Number(
        transactionAmount.value
      );


    if (!name || amount <= 0) {

      return;

    }


    const transaction = {

      id: Date.now(),

      name,

      type:
        transactionType.value,

      amount,

      category:
        transactionCategory.value,

      date:
        transactionDate.value,

      note:
        transactionNote.value.trim()

    };


    transactions.unshift(
      transaction
    );


    saveTransactions();

    closeTransactionModal();

    renderAll();

  }
);


/* =========================================
   DELETE TRANSACTION
========================================= */

fullTransactionList.addEventListener(
  "click",
  event => {

    const button =
      event.target.closest(
        ".delete-transaction"
      );


    if (!button) return;


    const id =
      Number(button.dataset.id);


    transactions =
      transactions.filter(
        transaction =>
          transaction.id !== id
      );


    saveTransactions();

    renderAll();

  }
);


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
  "input",
  renderFullTransactions
);


/* =========================================
   FILTERS
========================================= */

document
  .querySelectorAll(".filter")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(".filter")
          .forEach(
            item =>
              item.classList.remove("active")
          );


        button.classList.add("active");


        currentFilter =
          button.dataset.filter;


        renderFullTransactions();

      }
    );

  });


/* =========================================
   VIEW ALL
========================================= */

document
  .getElementById("viewAll")
  .addEventListener(
    "click",
    () => {

      document
        .getElementById(
          "allTransactionsSection"
        )
        .scrollIntoView({
          behavior: "smooth"
        });

    }
  );


/* =========================================
   MODAL BUTTONS
========================================= */

document
  .getElementById("openModal")
  .addEventListener(
    "click",
    openTransactionModal
  );


document
  .getElementById("openModalMobile")
  .addEventListener(
    "click",
    openTransactionModal
  );


document
  .getElementById("closeModal")
  .addEventListener(
    "click",
    closeTransactionModal
  );


document
  .getElementById("cancelModal")
  .addEventListener(
    "click",
    closeTransactionModal
  );


/* =========================================
   OUTSIDE CLICK
========================================= */

modal.addEventListener(
  "click",
  event => {

    if (event.target === modal) {

      closeTransactionModal();

    }

  }
);


/* =========================================
   ESC KEY
========================================= */

document.addEventListener(
  "keydown",
  event => {

    if (event.key === "Escape") {

      closeTransactionModal();

    }

  }
);


/* =========================================
   SIDEBAR NAVIGATION
========================================= */

document
  .querySelectorAll(
    ".nav-item[data-view]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(".nav-item")
          .forEach(
            item =>
              item.classList.remove("active")
          );


        button.classList.add("active");


        const view =
          button.dataset.view;


        if (view === "income") {

          currentFilter =
            "income";

        } else if (view === "expenses") {

          currentFilter =
            "expense";

        } else {

          currentFilter =
            "all";

        }


        document
          .querySelectorAll(".filter")
          .forEach(
            filter => {

              filter.classList.toggle(
                "active",
                filter.dataset.filter ===
                  currentFilter
              );

            }
          );


        renderFullTransactions();

      }
    );

  });


/* =========================================
   RENDER EVERYTHING
========================================= */

function renderAll() {

  updateSummary();

  renderRecentTransactions();

  renderFullTransactions();

  renderCategories();

}


/* =========================================
   INITIALIZE
========================================= */

updateDate();

transactionDate.value =
  getToday();

renderAll();