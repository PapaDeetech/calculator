const screen = document.querySelector(".screen");
const buttons = document.querySelector(".calc-buttons");

let expression = "";
let lastWasEquals = false;

buttons.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;

    const value = e.target.innerText;
    handleInput(value);
    screen.innerText = expression || "0";
});

function handleInput(value) {
    const isNumber = !isNaN(value);

    // ✅ If last input was "=" and user presses a number → reset
    if (lastWasEquals && isNumber) {
        expression = "";
    }

    lastWasEquals = false;

    switch (value) {
        case "C":
            expression = "";
            break;

        case "←":
            expression = expression.slice(0, -1);
            break;

        case "=":
            calculateResult();
            lastWasEquals = true;
            break;

        case "×":
            expression += "*";
            break;

        case "÷":
            expression += "/";
            break;

        case "−":
            expression += "-";
            break;

        case "+":
            expression += "+";
            break;

        case "%":
            expression += "/100";
            break;

        case ".":
            expression += ".";
            break;

        default:
            expression += value;
    }
}

function calculateResult() {
    try {
        const result = eval(expression);
        expression = result.toString();
    } catch {
        expression = "Error";
    }
}