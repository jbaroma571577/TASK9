const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');

submitBtn.addEventListener('click', () => {
    const nameValue = nameInput.value.trim();

    if (nameValue === "") {
        
        feedback.innerText = "Error: Name field cannot be empty!";
        feedback.className = "mt-2 fw-bold error-text";
        nameInput.classList.add("is-invalid");
        nameInput.classList.remove("is-valid");
    } else {
        
        feedback.innerText = `Success! Welcome, ${nameValue}.`;
        feedback.className = "mt-2 fw-bold success-text";
        nameInput.classList.add("is-valid");
        nameInput.classList.remove("is-invalid");
    }
});