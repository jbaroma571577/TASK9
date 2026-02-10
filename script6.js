
const correctDoor = 2;

function checkDoor(doorNumber) {
    const resultDiv = document.getElementById('gameResult');
    

    resultDiv.classList.remove('d-none', 'alert-success', 'alert-danger');

    if (doorNumber === correctDoor) {
        
        resultDiv.innerText = "❤️ You found the ring! Will you be my Valentine?";
        resultDiv.classList.add('alert-success');
    } else {
        
        resultDiv.innerText = "❌ Just a prank! This box is empty. Try again!";
        resultDiv.classList.add('alert-danger');
    }
}