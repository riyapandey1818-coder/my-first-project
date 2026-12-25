
<!DOCTYPE html>
<html>
<head>
    <title>My Expense Manager</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">

    <h1>💰 Expense Manager</h1>

    <div class="form">
        <h2>Add New Expense</h2>

        <select id="category">
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Shopping</option>
            <option>Travel</option>
            <option>Education</option>
            <option>Bills</option>
            <option>Health</option>
            <option>Entertainment</option>
            <option>Other</option>
        </select>

        <input type="number" id="amount"
        placeholder="Enter Amount">

        <input type="date" id="date">

        <button class="add-btn" onclick="addExpense()">
            Add Expense
        </button>
    </div>

    <div class="total">
        <h2>Total Expense</h2>
        <h1 id="total">₹0</h1>
    </div>

    <h2>📊 Spending Analysis</h2>

    <div id="circles" class="circles"></div>

    <div class="highest">
        <h3>🏆 Highest Spending</h3>
        <p id="highest">No expenses yet</p>
    </div>

    <h2>📜 Expense History</h2>

    <div id="history"></div>

    <button class="reset-btn" onclick="resetExpenses()">
        Reset All
    </button>

</div>

<script src="script.js"></script>
</body>
</html>
