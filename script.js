
let display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

// Display numbers and operators
function appendValue(value) {

    if (["+", "-", "*", "/"].includes(value)) {

        if (display.value === "") {
            return;
        }

        if (firstNumber !== null && waitingForSecondNumber) {
            operator = value;
            return;
        }

        if (firstNumber !== null) {
            calculate();
        }

        firstNumber = Number(display.value);
        operator = value;
        waitingForSecondNumber = true;

        return;
    }

    if (waitingForSecondNumber) {
        display.value = value === "." ? "0." : value;
        waitingForSecondNumber = false;
        return;
    }

    if (value === "." && display.value.includes(".")) {
        return;
    }

    if (display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Perform calculations
function calculate() {

    if (firstNumber === null || operator === null || waitingForSecondNumber) {
        return;
    }

    let secondNumber = Number(display.value);
    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                display.value = "Cannot divide by 0";
                firstNumber = null;
                operator = null;
                waitingForSecondNumber = false;
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    display.value = result;

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}

// Clear calculator
function clearDisplay() {

    display.value = "";

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}

// Delete last character
function deleteLast() {

    if (waitingForSecondNumber) {
        return;
    }

    display.value = display.value.slice(0, -1);
}
