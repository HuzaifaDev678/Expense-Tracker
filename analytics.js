
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const expenseDetails = document.getElementById("expenseDetails");
const monthlyReport = document.getElementById("monthlyReport");

let categoryTotals = {};
let totalExpenses = 0;
let totalIncome = 0;

transactions.forEach(function(transaction) {

    if (transaction.type === "income") {
        totalIncome += Number(transaction.amount);
    }

    if (transaction.type === "expense") {

        const category = transaction.category || "Other";

        if (!categoryTotals[category]) {
            categoryTotals[category] = 0;
        }

        categoryTotals[category] += Number(transaction.amount);
        totalExpenses += Number(transaction.amount);
    }

});

const categories = Object.keys(categoryTotals);
const amounts = Object.values(categoryTotals);

const colors = [
    "#ff6384",
    "#36a2eb",
    "#ffcd56",
    "#4bc0c0",
    "#9966ff",
    "#ff9f40",
    "#7bc96f",
    "#e377c2"
];

// Expense Details
if (totalExpenses === 0) {

    expenseDetails.innerHTML = "<li>No expenses added yet!</li>";

} else {

    categories.forEach(function(category, index) {

        const amount = categoryTotals[category];
        const percentage = (amount / totalExpenses) * 100;

        const li = document.createElement("li");

        li.style.listStyle = "none";
        li.style.marginBottom = "8px";

        const dot = document.createElement("span");

        dot.style.width = "12px";
        dot.style.height = "12px";
        dot.style.minWidth = "12px";
        dot.style.borderRadius = "50%";
        dot.style.display = "inline-block";
        dot.style.marginRight = "10px";
        dot.style.backgroundColor = colors[index % colors.length];

        const text = document.createElement("span");

        text.textContent =
            category + " - Rs " + amount +
            " (" + percentage.toFixed(1) + "%)";

        li.appendChild(dot);
        li.appendChild(text);

        expenseDetails.appendChild(li);

    });

    // Expense Pie Chart
    new Chart(document.getElementById("expenseChart"), {

        type: "pie",

        data: {
            labels: categories,

            datasets: [{
                data: amounts,
                backgroundColor: colors
            }]
        },

        plugins: [ChartDataLabels],

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                },

                datalabels: {
                    formatter: function(value) {
                        return ((value / totalExpenses) * 100).toFixed(1) + "%";
                    },

                    color: "#ffffff",

                    font: {
                        weight: "bold",
                        size: 12
                    },

                    anchor: "center",
                    align: "center"
                }
            }
        }

    });

}

// Monthly Report
let monthlyTotals = {};

transactions.forEach(function(transaction) {

    if (!transaction.date) return;

    const month = transaction.date.substring(0, 7);

    if (!monthlyTotals[month]) {
        monthlyTotals[month] = {
            income: 0,
            expense: 0
        };
    }

    if (transaction.type === "income") {
        monthlyTotals[month].income += Number(transaction.amount);
    } else {
        monthlyTotals[month].expense += Number(transaction.amount);
    }

});

monthlyReport.innerHTML = "";

const months = Object.keys(monthlyTotals).sort().reverse();

if (months.length === 0) {

    monthlyReport.innerHTML = "<li>No monthly data available yet!</li>";

} else {

    months.forEach(function(month) {

        const data = monthlyTotals[month];

        const li = document.createElement("li");

        li.textContent =
            month +
            " | Income: Rs " + data.income +
            " | Expenses: Rs " + data.expense;

        monthlyReport.appendChild(li);

    });

}

// Mobile Navbar
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});
