let balance = 0;

// Get elements
const balanceDisplay = document.getElementById("balance");
const addButtons = document.querySelectorAll(".add-btn");
const withdrawBtn = document.getElementById("withdrawBtn");
const withdrawInput = document.getElementById("withdrawAmount");
const message = document.getElementById("message");

// Update balance function
function updateBalance() {
    balanceDisplay.textContent = "₹" + balance;
}

// Add money
addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const amount = parseInt(button.getAttribute("data-amount"));
        balance += amount;
        updateBalance();

        message.textContent = "Money Added!";
        message.style.color = "green";
    });
});

// Withdraw money
withdrawBtn.addEventListener("click", () => {
    const withdrawAmount = parseInt(withdrawInput.value);

    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
        message.textContent = "Enter valid amount!";
        message.style.color = "orange";
        return;
    }

    if (balance >= withdrawAmount) {
        balance -= withdrawAmount;
        updateBalance();
        message.textContent = "Withdrawal Successful!";
        message.style.color = "green";
    } else {
        message.textContent = "Insufficient Balance!";
        message.style.color = "red";
    }

    withdrawInput.value = "";
});