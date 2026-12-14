let budgetValue = 0; // Presupuesto
let totalExpensesValue = 0; // Gastos totales
let expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];
let balanceColor = "green"; // Color del saldo

for (const entry of expenseEntries) {
  totalExpensesValue += entry[1];
}

function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  }
  return totalExpensesValue / expenseEntries.length;
}

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

function updateBalanceColor() {
  if (calculateBalance() < 0) {
    balanceColor = "red";
  } else if (calculateBalance() < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}
updateBalanceColor();

function calculateCategoryExpenses(category) {
  let expenseSum = 0;
  for (const expense of expenseEntries) {
    if (expense[0] === category) {
      expenseSum += expense[1];
    }
  }
  return expenseSum;
}

function calculateLargestCategory() {
  const categories = [...new Set(expenseEntries.map((entry) => entry[0]))];
  const categoriesData = [];

  for (const category of categories) {
    categoriesData.push([category, calculateCategoryExpenses(category)]);
  }

  let largestCategory = "";
  let largestExpense = 0;

  for (const data of categoriesData) {
    if (data[1] > largestExpense) {
      largestExpense = data[1];
      largestCategory = data[0];
    }
  }
  return largestCategory;
}

function addExpenseEntry(entryExpenses) {
  expenseEntries.push(entryExpenses);
  totalExpensesValue += entryExpenses[1];
  saveToLocalStorage("expenseEntries", expenseEntries);
  setStats();
}
