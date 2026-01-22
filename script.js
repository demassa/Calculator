const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let firstValue = null;
let operator = null;
let waitingForSecond = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function inputNumber(num) {
  if (waitingForSecond) {
    currentInput = num;
    waitingForSecond = false;
  } else {
    currentInput = currentInput === "0" ? num : currentInput + num;
  }
}

function inputDecimal() {
  if (waitingForSecond) {
    currentInput = "0.";
    waitingForSecond = false;
    return;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
  }
}

function handleOperator(op) {
  const inputValue = parseFloat(currentInput);

  if (firstValue === null) {
    firstValue = inputValue;
  } else if (operator && !waitingForSecond) {
    const result = calculate(firstValue, inputValue, operator);
    currentInput = String(result);
    firstValue = result;
  }

  operator = op;
  waitingForSecond = true;
}

function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "−") return a - b;
  if (op === "×") return a * b;
  if (op === "÷") return b === 0 ? "Error" : a / b;

  return b;
}

function resetCalculator() {
  currentInput = "0";
  firstValue = null;
  operator = null;
  waitingForSecond = false;
}

function toggleSign() {
  if (currentInput === "0") return;

  if (currentInput.startsWith("-")) {
    currentInput = currentInput.slice(1);
  } else {
    currentInput = "-" + currentInput;
  }
}

function percent() {
  const value = parseFloat(currentInput);
  currentInput = String(value / 100);
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (!isNaN(value)) {
      inputNumber(value);
      updateDisplay();
      return;
    }

    if (value === ".") {
      inputDecimal();
      updateDisplay();
      return;
    }

    if (value === "AC") {
      resetCalculator();
      updateDisplay();
      return;
    }

    if (value === "+/-") {
      toggleSign();
      updateDisplay();
      return;
    }

    if (value === "%") {
      percent();
      updateDisplay();
      return;
    }

    if (value === "=") {
      if (operator && firstValue !== null && !waitingForSecond) {
        const secondValue = parseFloat(currentInput);
        const result = calculate(firstValue, secondValue, operator);

        currentInput = String(result);
        firstValue = null;
        operator = null;
        waitingForSecond = false;
      }
      updateDisplay();  
      return;
    }

    // operator (+ − × ÷)
    if (["+", "−", "×", "÷"].includes(value)) {
      handleOperator(value);
      updateDisplay();
      return;
    }
  });
});

updateDisplay();