let coins = 0;
const coinDisplay = document.getElementById('coinCount');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');

increaseBtn.addEventListener('click', () => {
    coins++;
    updateDisplay();
});

decreaseBtn.addEventListener('click', () => {
    if (coins > 0) {
        coins--;
        updateDisplay();
    }
});

function updateDisplay() {
    coinDisplay.innerText = coins;
    
    // Optional visual feedback: Add a little "pop" animation
    coinDisplay.style.transform = "scale(1.1)";
    setTimeout(() => {
        coinDisplay.style.transform = "scale(1.0)";
    }, 100);
}