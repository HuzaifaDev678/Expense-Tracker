
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const transactionList = document.getElementById("transactionList");
const filterType = document.getElementById("filterType");
const searchInput = document.getElementById("searchInput");

function showTransactions() {

    transactionList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    transactions.forEach(function(transaction) {

        if (
            filterType.value !== "all" &&
            transaction.type !== filterType.value
        ) {
            return;
        }

        if (
            !transaction.description.toLowerCase().includes(searchText) &&
            !(transaction.category || "Other").toLowerCase().includes(searchText)
        ) {
            return;
        }

        const li = document.createElement("li");
        li.className = "transaction-card";

        const details = document.createElement("div");
        details.className = "transaction-details";

        const description = document.createElement("h3");
        description.textContent = transaction.description;

        const amount = document.createElement("h2");
        amount.textContent = "Rs " + transaction.amount;

        const type = document.createElement("span");
        type.textContent = transaction.type;
        type.className = "transaction-type " + transaction.type;

        const category = document.createElement("p");
        category.textContent = "Category: " + (transaction.category || "Other");
        const date = document.createElement("p");
date.textContent = "Date: " + (transaction.date || "Not available");

        details.appendChild(description);
        details.appendChild(amount);
        details.appendChild(type);
        details.appendChild(category);
        details.appendChild(date);
        // Edit Button
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.className = "edit-btn";

editBtn.addEventListener("click", function() {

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

    const amountValue = Number(newAmount);

    if (
        newDescription.trim() === "" ||
        !Number.isFinite(amountValue) ||
        amountValue <= 0 ||
        !["income", "expense"].includes(newType.trim().toLowerCase()) ||
        newCategory.trim() === ""
    ) {
        alert("Please enter valid details!");
        return;
    }

    transaction.description = newDescription.trim();
    transaction.amount = amountValue;
    transaction.type = newType.trim().toLowerCase();
    transaction.category = newCategory.trim();

    localStorage.setItem("transactions", JSON.stringify(transactions));

    showTransactions();
});

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

            transactions = transactions.filter(function(item) {
                return item.id !== transaction.id;
            });

            localStorage.setItem("transactions", JSON.stringify(transactions));

            showTransactions();
        });

        li.appendChild(details);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        transactionList.appendChild(li);

    });
}

filterType.addEventListener("change", showTransactions);
searchInput.addEventListener("input", showTransactions);

showTransactions();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});
