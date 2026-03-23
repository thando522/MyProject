// Store counter value
let count = 0;

// Select DOM elements
const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

// Update display function
function updateDisplay() {
    countDisplay.textContent = count;
}

// Increment
incrementBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});

// Decrement (prevent going below 0)
decrementBtn.addEventListener("click", function () {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Reset
resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});