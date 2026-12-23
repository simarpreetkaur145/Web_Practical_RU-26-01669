// Get input values
function getNumbers() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a.trim() === "" || b.trim() === "") {
        document.getElementById("result").innerHTML =
            "Please enter both numbers.";
        return null;
    }

    return {
        a: Number(a),
        b: Number(b)
    };
}

// Display result
function displayResult(a, operator, b, answer) {
    document.getElementById("result").innerHTML =
        a + " " + operator + " " + b + " = " + answer;
}

// Addition
function addition() {
    let numbers = getNumbers();

    if (numbers !== null) {
        let result = numbers.a + numbers.b;
        displayResult(numbers.a, "+", numbers.b, result);
    }
}

// Subtraction
function subtraction() {
    let numbers = getNumbers();

    if (numbers !== null) {
        let result = numbers.a - numbers.b;
        displayResult(numbers.a, "-", numbers.b, result);
    }
}

// Multiplication
function multiplication() {
    let numbers = getNumbers();

    if (numbers !== null) {
        let result = numbers.a * numbers.b;
        displayResult(numbers.a, "×", numbers.b, result);
    }
}

// Division
function division() {
    let numbers = getNumbers();

    if (numbers !== null) {
        if (numbers.b === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero!";
        } else {
            let result = numbers.a / numbers.b;
            displayResult(numbers.a, "÷", numbers.b, result);
        }
    }
}

// Add event listeners
document.getElementById("add").addEventListener("click", addition);

document.getElementById("subtract").addEventListener("click", subtraction);

document.getElementById("multiply").addEventListener("click", multiplication);

document.getElementById("divide").addEventListener("click", division);
