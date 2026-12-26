let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const budgetInput = document.getElementById("budgetInput");
const setBudgetBtn = document.getElementById("setBudgetBtn");

const budgetLimitDisplay = document.getElementById("budgetLimit");
const budgetSpentDisplay = document.getElementById("budgetSpent");
const budgetRemainingDisplay = document.getElementById("budgetRemaining");

let monthlyBudget = Number(localStorage.getItem("monthlyBudget")) || 0;

function updateBudget() {

    const currentMonth = new Date().toISOString().slice(0, 7);

    let monthlyExpenses = 0;

    transactions.forEach(function(transaction) {

        if (
            transaction.type === "expense" &&
            transaction.date &&
            transaction.date.startsWith(currentMonth)
        ) {
            monthlyExpenses += Number(transaction.amount);
        }

    });

    budgetLimitDisplay.textContent = "Budget: Rs " + monthlyBudget;

    budgetSpentDisplay.textContent = "Spent: Rs " + monthlyExpenses;

    budgetRemainingDisplay.textContent =
        "Remaining: Rs " + (monthlyBudget - monthlyExpenses);
}

setBudgetBtn.addEventListener("click", function() {

    const amount = Number(budgetInput.value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid budget!");
        return;
    }

    monthlyBudget = amount;

    localStorage.setItem("monthlyBudget", monthlyBudget);

    budgetInput.value = "";

    updateBudget();
});

updateBudget();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});