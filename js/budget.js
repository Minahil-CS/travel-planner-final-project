const STORAGE_KEY = "budget_wanderly_calculator_data";

const CATEGORIES = [
  { id: "transport", name: "Transport", color: "#2e7d32", split: 0.25 },
  { id: "accommodation", name: "Accommodation", color: "#00897b", split: 0.35 },
  { id: "food", name: "Food", color: "#fbc02d", split: 0.20 },
  { id: "activities", name: "Activities", color: "#1e88e5", split: 0.10 },
  { id: "shopping", name: "Shopping", color: "#8e24aa", split: 0.05 },
  { id: "emergency", name: "Emergency/Other", color: "#e53935", split: 0.05 }
];

const CURRENCY_SYMBOLS = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£"
};

// Default state structure
let budgetData = {
  totalBudget: 0,
  travelers: 1,
  travelDays: 1,
  currency: "INR",
  expenses: {
    transport: [],
    accommodation: [],
    food: [],
    activities: [],
    shopping: [],
    emergency: []
  }
};

// DOM references
const totalBudgetInput = document.getElementById("totalBudget");
const travelersInput = document.getElementById("travelers");
const travelDaysInput = document.getElementById("travelDays");
const currencySelect = document.getElementById("currency");

const totalSpentEl = document.getElementById("totalSpent");
const remainingBudgetEl = document.getElementById("remainingBudget");
const percentUsedEl = document.getElementById("percentUsed");
const costPerPersonEl = document.getElementById("costPerPerson");
const costPerDayEl = document.getElementById("costPerDay");

const progressBar = document.getElementById("progressBar");
const budgetWarning = document.getElementById("budgetWarning");
const categoriesContainer = document.getElementById("categoriesContainer");
const chartCanvas = document.getElementById("expenseChart");
const chartLegend = document.getElementById("chartLegend");
const suggestedSplitBox = document.getElementById("suggestedSplitBox");

// Format amount with selected currency symbol
function formatMoney(amount) {
  const symbol = CURRENCY_SYMBOLS[budgetData.currency] || "₹";
  return symbol + Number(amount).toFixed(2);
}

// Save current data to localStorage
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(budgetData));
}

// Load saved data from localStorage
function loadFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    budgetData.totalBudget = Number(parsed.totalBudget) || 0;
    budgetData.travelers = Math.max(1, parseInt(parsed.travelers, 10) || 1);
    budgetData.travelDays = Math.max(1, parseInt(parsed.travelDays, 10) || 1);
    budgetData.currency = parsed.currency || "INR";

    CATEGORIES.forEach((cat) => {
      if (parsed.expenses && Array.isArray(parsed.expenses[cat.id])) {
        budgetData.expenses[cat.id] = parsed.expenses[cat.id];
      }
    });
  } catch (error) {
    console.error("Failed to load saved budget data:", error);
  }
}

// Sync input fields with state
function syncInputsFromState() {
  totalBudgetInput.value = budgetData.totalBudget > 0 ? budgetData.totalBudget : "";
  travelersInput.value = budgetData.travelers;
  travelDaysInput.value = budgetData.travelDays;
  currencySelect.value = budgetData.currency;
}

// Build the six category cards
function renderCategories() {
  categoriesContainer.innerHTML = "";

  CATEGORIES.forEach((category) => {
    const items = budgetData.expenses[category.id] || [];
    const categorySum = items.reduce((sum, item) => sum + item.amount, 0);

    const card = document.createElement("div");
    card.className = "category-card";

    card.innerHTML = `
      <div class="category-header">
        <h3>${category.name}</h3>
        <span class="category-total">${formatMoney(categorySum)}</span>
      </div>
      <form class="expense-form" data-category="${category.id}">
        <input type="text" placeholder="Expense name" required>
        <input type="number" placeholder="Amount" min="0.01" step="any" required>
        <button type="submit">Add</button>
      </form>
      <ul class="expense-list"></ul>
    `;

    const form = card.querySelector(".expense-form");
    form.addEventListener("submit", handleAddExpense);

    const list = card.querySelector(".expense-list");
    if (items.length === 0) {
      list.innerHTML = `<li class="empty-msg">No expenses added yet.</li>`;
    } else {
      items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "expense-item";
        li.innerHTML = `
          <span>${escapeHtml(item.name)}</span>
          <div class="expense-item-right">
            <strong>${formatMoney(item.amount)}</strong>
            <button type="button" class="delete-btn" title="Delete expense">&times;</button>
          </div>
        `;

        li.querySelector(".delete-btn").addEventListener("click", () => {
          deleteExpense(category.id, item.id);
        });

        list.appendChild(li);
      });
    }

    categoriesContainer.appendChild(card);
  });
}

// Prevent HTML injection in expense names
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Add new expense to a category
function handleAddExpense(event) {
  event.preventDefault();
  const form = event.target;
  const categoryId = form.dataset.category;
  const nameInput = form.querySelector('input[type="text"]');
  const amountInput = form.querySelector('input[type="number"]');

  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (!name || isNaN(amount) || amount <= 0) return;

  budgetData.expenses[categoryId].push({
    id: Date.now() + Math.random(),
    name: name,
    amount: amount
  });

  nameInput.value = "";
  amountInput.value = "";

  updateAll();
}

// Delete an expense by ID
function deleteExpense(categoryId, expenseId) {
  budgetData.expenses[categoryId] = budgetData.expenses[categoryId].filter(
    (item) => item.id !== expenseId
  );
  updateAll();
}

// Calculate totals, update progress bar, and render chart
function updateSummaryAndChart() {
  const categoryTotals = CATEGORIES.map((cat) => {
    const sum = budgetData.expenses[cat.id].reduce((acc, item) => acc + item.amount, 0);
    return { ...cat, total: sum };
  });

  const totalSpent = categoryTotals.reduce((acc, cat) => acc + cat.total, 0);
  const totalBudget = budgetData.totalBudget;
  const remaining = totalBudget - totalSpent;
  const travelers = Math.max(1, budgetData.travelers);
  const days = Math.max(1, budgetData.travelDays);

  const percentUsed = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  const costPerPerson = totalSpent / travelers;
  const costPerDay = totalSpent / days;

  totalSpentEl.textContent = formatMoney(totalSpent);
  remainingBudgetEl.textContent = formatMoney(remaining);
  percentUsedEl.textContent = percentUsed.toFixed(1) + "%";
  costPerPersonEl.textContent = formatMoney(costPerPerson);
  costPerDayEl.textContent = formatMoney(costPerDay);

  // Update progress bar width and color rules
  const barWidth = Math.min(percentUsed, 100);
  progressBar.style.width = barWidth + "%";

  if (percentUsed < 70) {
    progressBar.style.backgroundColor = "#4caf50";
  } else if (percentUsed <= 90) {
    progressBar.style.backgroundColor = "#f9a825";
  } else {
    progressBar.style.backgroundColor = "#d32f2f";
  }

  // Show warning if budget is exceeded
  if (totalBudget > 0 && totalSpent > totalBudget) {
    budgetWarning.classList.remove("hidden");
    remainingBudgetEl.style.color = "#d32f2f";
  } else {
    budgetWarning.classList.add("hidden");
    remainingBudgetEl.style.color = "#1f2933";
  }

  drawDonutChart(categoryTotals, totalSpent);
}

// Draw donut chart on HTML Canvas and build legend
function drawDonutChart(categoryTotals, totalSpent) {
  const ctx = chartCanvas.getContext("2d");
  const centerX = chartCanvas.width / 2;
  const centerY = chartCanvas.height / 2;
  const outerRadius = 90;
  const innerRadius = 52;

  ctx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);

  if (totalSpent <= 0) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
    ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2, true);
    ctx.fillStyle = "#e4e7eb";
    ctx.fill();

    ctx.fillStyle = "#52606d";
    ctx.font = "13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("No Expenses", centerX, centerY);
  } else {
    let startAngle = -Math.PI / 2;

    categoryTotals.forEach((cat) => {
      if (cat.total <= 0) return;

      const sliceAngle = (cat.total / totalSpent) * Math.PI * 2;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, startAngle, endAngle);
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = cat.color;
      ctx.fill();

      startAngle = endAngle;
    });

    ctx.fillStyle = "#1f2933";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Total Spent", centerX, centerY - 8);
    ctx.font = "12px sans-serif";
    ctx.fillText(formatMoney(totalSpent), centerX, centerY + 10);
  }

  // Update Legend
  chartLegend.innerHTML = "";
  categoryTotals.forEach((cat) => {
    const share = totalSpent > 0 ? ((cat.total / totalSpent) * 100).toFixed(0) : 0;
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="legend-left">
        <span class="legend-color" style="background-color: ${cat.color};"></span>
        <span>${cat.name}</span>
      </span>
      <strong>${share}%</strong>
    `;
    chartLegend.appendChild(li);
  });
}

// Show suggested budget breakdown based on total budget
function showSuggestedSplit() {
  const total = budgetData.totalBudget;
  if (total <= 0) {
    suggestedSplitBox.innerHTML = "<strong>Please enter a Total Budget first to see the suggested split.</strong>";
    suggestedSplitBox.classList.remove("hidden");
    return;
  }

  let itemsHtml = "";
  CATEGORIES.forEach((cat) => {
    const amount = total * cat.split;
    const pct = Math.round(cat.split * 100);
    itemsHtml += `<div><strong>${cat.name} (${pct}%):</strong> ${formatMoney(amount)}</div>`;
  });

  suggestedSplitBox.innerHTML = `
    <div><strong>Suggested Budget Allocation for ${formatMoney(total)}:</strong></div>
    <div class="suggested-list">${itemsHtml}</div>
  `;
  suggestedSplitBox.classList.remove("hidden");
}

// Export all expenses as a downloadable CSV file
function exportToCsv() {
  const rows = [["Category", "Expense Name", "Amount", "Currency"]];

  CATEGORIES.forEach((cat) => {
    const items = budgetData.expenses[cat.id];
    items.forEach((item) => {
      const safeName = `"${item.name.replace(/"/g, '""')}"`;
      rows.push([cat.name, safeName, item.amount.toFixed(2), budgetData.currency]);
    });
  });

  if (rows.length === 1) {
    alert("There are no expenses to export yet.");
    return;
  }

  const csvContent = rows.map((row) => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "travel_budget_expenses.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Reset all data after confirmation
function resetAllData() {
  const confirmed = confirm("Are you sure you want to reset all budget details and expenses?");
  if (!confirmed) return;

  budgetData = {
    totalBudget: 0,
    travelers: 1,
    travelDays: 1,
    currency: "INR",
    expenses: {
      transport: [],
      accommodation: [],
      food: [],
      activities: [],
      shopping: [],
      emergency: []
    }
  };

  localStorage.removeItem(STORAGE_KEY);
  suggestedSplitBox.classList.add("hidden");
  syncInputsFromState();
  updateAll();
}

// Master refresh function
function updateAll() {
  saveToStorage();
  renderCategories();
  updateSummaryAndChart();
}

// Event listeners for top setup inputs
totalBudgetInput.addEventListener("input", () => {
  budgetData.totalBudget = Math.max(0, parseFloat(totalBudgetInput.value) || 0);
  if (!suggestedSplitBox.classList.contains("hidden")) {
    showSuggestedSplit();
  }
  saveToStorage();
  updateSummaryAndChart();
});

travelersInput.addEventListener("input", () => {
  budgetData.travelers = Math.max(1, parseInt(travelersInput.value, 10) || 1);
  saveToStorage();
  updateSummaryAndChart();
});

travelDaysInput.addEventListener("input", () => {
  budgetData.travelDays = Math.max(1, parseInt(travelDaysInput.value, 10) || 1);
  saveToStorage();
  updateSummaryAndChart();
});

currencySelect.addEventListener("change", () => {
  budgetData.currency = currencySelect.value;
  if (!suggestedSplitBox.classList.contains("hidden")) {
    showSuggestedSplit();
  }
  updateAll();
});

// Button listeners
document.getElementById("suggestedSplitBtn").addEventListener("click", showSuggestedSplit);
document.getElementById("exportCsvBtn").addEventListener("click", exportToCsv);
document.getElementById("resetBtn").addEventListener("click", resetAllData);

// Initialize app on page load
loadFromStorage();
syncInputsFromState();
updateAll();
