let result;

const input = document.getElementById("inputNum");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");

checkBtn.onclick = function() {
    let value = document.getElementById("inputNum").value;
    let num = parseFloat(value);

    if(isNaN(num)) {
        message.style.color = "red";
        message.textContent = "Input must be a number!"
        return;
    }

    if(num < 0) {
        message.style.color = "red";
        message.textContent = "Number must be a positive!"
        return;
    }

    if(!Number.isInteger(num)) {
        message.style.color = "red";
        message.textContent = "Input must be integer!"
        return;
    }

    if(primeNum(num)) {
        message.style.color = "black";
        message.textContent = num + " is a prime number"
    } else {
        message.style.color = "red";
        message.textContent = num + " is not prime number"
    }
};

input.addEventListener("keyup", function(event) {
    if(event.key === "Enter") {
        checkBtn.click();
    }
});

function primeNum(num) {
    if(num <= 1) {
        return false;
    }

    for(let i = 2; i < num; i++) {
        if(num % i === 0) {
            return false
        }
    }
    return true;
}