let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];

const colors = [
    "#ff6384",
    "#36a2eb",
    "#ffce56",
    "#9966ff",
    "#20c997",
    "#ff9f40",
    "#4bc0c0",
    "#e76f51"
];

function addExpense() {

    let category = document.getElementById("category").value;
    let amount = Number(document.getElementById("amount").value);
    let date = document.getElementById("date").value;

    if (!category || amount <= 0 || !date || !Number.isFinite(amount)) {
        alert("Please enter category, amount and date!");
        return;
    }

    expenses.push({
        category: category,
        amount: amount,
        date: date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("category").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";

    showData();
}

function showData() {

    let total = 0;
    let categories = {};

    expenses.forEach(exp => {
        total += exp.amount;

        categories[exp.category] =
            (categories[exp.category] || 0) + exp.amount;
    });

    document.getElementById("total").innerText =
        "₹" + total.toLocaleString("en-IN");

    let circles = document.getElementById("circles");
    circles.innerHTML = "";

    let i = 0;

    for (let category in categories) {

        circles.innerHTML += `
            <div class="circle" style="background:${colors[i % colors.length]}">
                <strong>${category}</strong>
                <b>₹${categories[category].toLocaleString("en-IN")}</b>
            </div>
        `;

        i++;
    }

    let highest = document.getElementById("highest");

    if (Object.keys(categories).length > 0) {

        let maxCategory = Object.keys(categories).reduce(
            (a, b) => categories[a] > categories[b] ? a : b
        );

        highest.innerText =
            maxCategory + " - ₹" +
            categories[maxCategory].toLocaleString("en-IN");

    } else {
        highest.innerText = "No expenses yet";
    }

    let history = document.getElementById("history");
    history.innerHTML = "";

    expenses.forEach((exp, index) => {

        history.innerHTML += `
            <div class="expense">
                <span>
                    <b>${exp.category}</b><br>
                    ${exp.date}
                </span>

                <b>₹${exp.amount.toLocaleString("en-IN")}</b>

                <button class="delete-btn"
                onclick="deleteExpense(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function deleteExpense(index) {

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    showData();
}

function resetExpenses() {

    if (confirm("Delete all expense history?")) {

        expenses = [];

        localStorage.removeItem("expenses");

        showData();
    }
}

showData();
