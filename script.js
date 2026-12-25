let expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
);

let selectedCategory = "Food";

const colors = {
    Food: "#ff6384",
    Shopping: "#36a2eb",
    Travel: "#ffce56",
    Bills: "#4bc0c0",
    Other: "#9966ff"
};

function selectCategory(category) {
    selectedCategory = category;
    document.getElementById("selected").innerText =
        "Selected: " + category;
}

function addExpense() {
    let amount = Number(document.getElementById("amount").value);
    let date = document.getElementById("date").value;

    if (!amount || amount <= 0 || !date) {
        alert("Please enter amount and date");
        return;
    }

    expenses.push({
        id: Date.now(),
        category: selectedCategory,
        amount: amount,
        date: date
    });

    saveData();

    document.getElementById("amount").value = "";
    updateApp();
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function deleteExpense(id) {
    expenses = expenses.filter(item => item.id !== id);
    saveData();
    updateApp();
}

function updateApp() {
    let totals = {};

    expenses.forEach(item => {
        totals[item.category] =
            (totals[item.category] || 0) + item.amount;
    });

    let total = expenses.reduce(
        (sum, item) => sum + item.amount, 0
    );

    document.getElementById("total").innerText = "₹" + total;
    document.getElementById("chartTotal").innerText = "₹" + total;

    let chart = document.getElementById("chart");
    chart.querySelectorAll(".chart-label").forEach(
        label => label.remove()
    );

    let entries = Object.entries(totals);
    let start = 0;
    let gradients = [];

    let maxCategory = entries.sort((a, b) => b[1] - a[1])[0];

    entries.forEach(([category, amount]) => {
        let percentage = total ? amount / total * 100 : 0;
        let end = start + percentage * 3.6;

        gradients.push(
            `${colors[category]} ${start}deg ${end}deg`
        );

        let middle = (start + end) / 2;
        let radians = (middle - 90) * Math.PI / 180;

        let x = 140 + Math.cos(radians) * 100;
        let y = 140 + Math.sin(radians) * 100;

        let label = document.createElement("div");
        label.className = "chart-label";
        label.style.left = x + "px";
        label.style.top = y + "px";

        label.innerHTML =
            `${category}<br>₹${amount}`;

        chart.appendChild(label);
        start = end;
    });

    chart.style.background = total
        ? `conic-gradient(${gradients.join(",")})`
        : "#ddd";

    let legend = document.getElementById("legend");

    legend.innerHTML = entries.map(([category, amount]) => `
        <div class="legend-item">
            <span>
                <span class="dot"
                style="background:${colors[category]}"></span>
                ${category}
                ${maxCategory && maxCategory[0] === category ? " ★ Highest" : ""}
            </span>
            <b>₹${amount}</b>
        </div>
    `).join("");

    let history = document.getElementById("history");

    history.innerHTML = expenses.slice().reverse().map(item => `
        <div class="history-item">
            <span>
                ${item.category}<br>
                <small>${item.date}</small>
            </span>
            <b>₹${item.amount}</b>
            <button class="delete-btn"
            onclick="deleteExpense(${item.id})">Delete</button>
        </div>
    `).join("");

    if (expenses.length === 0) {
        history.innerHTML = "No expenses yet";
    }
}

updateApp();
