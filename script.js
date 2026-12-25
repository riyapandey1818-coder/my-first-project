let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

let type = "expense";
let category = "Food";
let chart;

function setType(value) {
    type = value;
    updateSelected();
}

function setCategory(value) {
    category = value;
    updateSelected();
}

function updateSelected() {
    document.getElementById("selected").textContent =
        type + " | " + category;
}

function addTransaction() {
    let title = document.getElementById("title").value.trim();
    let amount = Number(document.getElementById("amount").value);

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter valid details");
        return;
    }

    transactions.push({
        id: Date.now(),
        title,
        amount,
        type,
        category
    });

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    updateDashboard();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    updateDashboard();
}

function updateDashboard() {
    let income = 0;
    let expense = 0;
    let categories = {};

    transactions.forEach(t => {
        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
            categories[t.category] =
                (categories[t.category] || 0) + t.amount;
        }
    });

    document.getElementById("income").textContent = income;
    document.getElementById("expense").textContent = expense;
    document.getElementById("balance").textContent =
        income - expense;

    let history = document.getElementById("history");
    history.innerHTML = "";

    transactions.slice().reverse().forEach(t => {
        let li = document.createElement("li");
        li.textContent = `${t.title} - ₹${t.amount} (${t.category}) `;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => deleteTransaction(t.id);

        li.appendChild(btn);
        history.appendChild(li);
    });

    let labels = Object.keys(categories);
    let values = Object.values(categories);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#2563eb", "#f59e0b",
                    "#10b981", "#ef4444", "#8b5cf6"
                ]
            }]
        }
    });

    let highest = document.getElementById("highest");

    if (labels.length) {
        let index = values.indexOf(Math.max(...values));
        highest.textContent =
            "Highest Expense: " + labels[index] +
            " ₹" + values[index];
    } else {
        highest.textContent = "No expenses yet";
    }
}

updateDashboard();
