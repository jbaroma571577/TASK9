let currentLevel = 1;
const maxLevel = 6;

const levelBadge = document.getElementById('levelBadge');
const statusText = document.getElementById('statusText');
const levelUpBtn = document.getElementById('levelUpBtn');

levelUpBtn.addEventListener('click', () => {
    if (currentLevel < maxLevel) {
        currentLevel++;

        levelBadge.innerText = `Level: ${currentLevel}`;

        if (currentLevel === 1) {
            statusText.innerText = "Level 1 💬 Just getting started!";
        } 
        else if (currentLevel === 2) {
            statusText.innerText = "Level 2 😊 Getting curious...";
        } 
        else if (currentLevel === 3) {
            statusText.innerText = "Level 3 💖 What’s your relationship status?";
        } 
        else if (currentLevel === 4) {
            statusText.innerText = "Level 4 😄 Tell me more!";
        } 
        else if (currentLevel === 5) {
            statusText.innerText = "Level 5 ✨ Almost there!";
        } 
        else if (currentLevel === maxLevel) {
            statusText.innerText = "Maximum Level Reached!";
            levelUpBtn.classList.replace('btn-warning', 'btn-secondary');
            levelUpBtn.disabled = true;
        }
    }
});
