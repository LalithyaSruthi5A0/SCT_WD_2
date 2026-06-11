const display = document.getElementById("display");

function appendValue(value) {

    let lastChar = display.value.slice(-1);

    let operators = ["+", "-", "*", "/"];

    if (
        display.value === "" &&
        operators.includes(value)
    ) {
        return;
    }

    if (
        operators.includes(lastChar) &&
        operators.includes(value)
    ) {
        return;
    }

    if (value === "." && display.value.includes(".")) {
    return;
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    let expression = display.value;
    let operator = "";

    if (expression.includes("+")) {
        operator = "+";
    }
    else if (expression.includes("-")) {
        operator = "-";
    }
    else if (expression.includes("*")) {
        operator = "*";
    }
    else if (expression.includes("/")) {
        operator = "/";
    }
    else {
        display.value = "Error";
        return;
    }

    let parts = expression.split(operator);

    let num1 = Number(parts[0]);
    let num2 = Number(parts[1]);

    let result;

    switch (operator) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":

            if (num2 === 0) {
                display.value = "Cannot divide by 0";
                return;
            }

            result = num1 / num2;
            break;
    }

    display.value = result;

}

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {

        appendValue(key);

    }

    else if (key === "Enter") {

        calculate();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});