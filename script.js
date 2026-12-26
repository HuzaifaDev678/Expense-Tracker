
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("addBtn");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const categorySummary = document.getElementById("categorySummary");
const filterType = document.getElementById("filterType");
const searchInput = document.getElementById("searchInput");

// Add Transaction
addBtn.addEventListener("click", function () {

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter valid details!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: categoryInput.value,
        date: new Date().toISOString().split("T")[0]
    };

    transactions.push(transaction);
    updateDisplay();

    descriptionInput.value = "";
    amountInput.value = "";
});

// Update Dashboard
function updateDisplay() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

    let totalIncome = 0;
    let totalExpense = 0;
    let categoryTotals = {};

    transactionList.innerHTML = "";

    transactions.forEach(function (transaction) {

        transaction.amount = Number(transaction.amount);

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;

            const category = transaction.category || "Other";

            categoryTotals[category] =
                (categoryTotals[category] || 0) + transaction.amount;
        }

        if (
            filterType.value !== "all" &&
            transaction.type !== filterType.value
        ) {
            return;
        }

        const searchText = searchInput.value.toLowerCase();

        if (
            !transaction.description.toLowerCase().includes(searchText) &&
            !(transaction.category || "Other").toLowerCase().includes(searchText)
        ) {
            return;
        }

        const li = document.createElement("li");
        li.classList.add(
    transaction.type === "income"
        ? "income-transaction"
        : "expense-transaction"
);

        const details = document.createElement("span");

       const formattedDate = transaction.date
    ? new Date(transaction.date + "T00:00:00").toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    })
    : "Not available";

details.textContent =
    transaction.description + " - Rs " +
    transaction.amount + " (" + transaction.type +
    ") - Category: " + (transaction.category || "Other") +
    " - Date: " + formattedDate;

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function () {

            const newDescription = prompt(
                "Enter new description:",
                transaction.description
            );

            if (newDescription === null) return;

            const newAmount = prompt(
                "Enter new amount:",
                transaction.amount
            );

            if (newAmount === null) return;

            const newType = prompt(
                "Enter type: income or expense",
                transaction.type
            );

            if (newType === null) return;

            const newCategory = prompt(
                "Enter category:",
                transaction.category || "Other"
            );

            if (newCategory === null) return;

            const amount = Number(newAmount);

            if (
                newDescription.trim() === "" ||
                !Number.isFinite(amount) ||
                amount <= 0 ||
                !["income", "expense"].includes(newType.trim().toLowerCase()) ||
                newCategory.trim() === ""
            ) {
                alert("Please enter valid details!");
                return;
            }

            transaction.description = newDescription.trim();
            transaction.amount = amount;
            transaction.type = newType.trim().toLowerCase();
            transaction.category = newCategory.trim();

            updateDisplay();
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {

             const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

     transactions = transactions.filter(function (item) {
        return item.id !== transaction.id;

            });

            updateDisplay();
        });

        li.appendChild(editBtn);
        li.appendChild(details);
        li.appendChild(deleteBtn);

        transactionList.appendChild(li);

    });

   // Category Summary
categorySummary.innerHTML = "";

const categoryColors = [
    "#22c55e",
    "#3b82f6",
    "#f97316",
    "#a855f7",
    "#ec4899",
    "#eab308"
];

let colorIndex = 0;

for (let category in categoryTotals) {

    const li = document.createElement("li");

    const dot = document.createElement("span");

    dot.style.width = "10px";
    dot.style.height = "10px";
    dot.style.borderRadius = "50%";
    dot.style.display = "inline-block";
    dot.style.marginRight = "10px";

    dot.style.backgroundColor =
        categoryColors[colorIndex % categoryColors.length];

    const text = document.createElement("span");

    text.textContent =
        category + ": Rs " + categoryTotals[category];

    li.appendChild(dot);
    li.appendChild(text);

    categorySummary.appendChild(li);

    colorIndex++;
}
    // Balance Calculations
    const balance = totalIncome - totalExpense;

    balanceDisplay.textContent = "Rs " + balance;
    incomeDisplay.textContent = "Rs " + totalIncome;
    expenseDisplay.textContent = "Rs " + totalExpense;
}

// Filter and Search
filterType.addEventListener("change", updateDisplay);
searchInput.addEventListener("input", updateDisplay);

updateDisplay();
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// Export Transactions
const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", function () {

    if (transactions.length === 0) {
        alert("No transactions to export!");
        return;
    }

    let csvContent = "Description,Amount,Type,Category,Date\n";

    transactions.forEach(function (transaction) {

        const row = [
            `"${(transaction.description || "").replace(/"/g, '""')}"`,
            transaction.amount,
            transaction.type,
            `"${(transaction.category || "Other").replace(/"/g, '""')}"`,
            transaction.date
                ? new Date(transaction.date + "T00:00:00").toLocaleDateString("en-GB")
                : "Not available"
        ];

        csvContent += row.join(",") + "\n";
    });

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
});