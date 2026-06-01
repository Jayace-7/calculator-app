// Get the display input from the HTML.
const displayElement = document.getElementById('result');

// Store the number currently showing on the display.
let currentValue = '0';

// Store the first number before an operator is clicked.
let previousValue = '';

// Store the operator the user clicked.
let operation = null;

// Track if the next number should replace the display.
let shouldResetDisplay = false;

// Show the current value on the calculator display.
function updateDisplay() {
  displayElement.value = currentValue;
}

// Reset the calculator back to zero.
function clearCalculator() {
  currentValue = '0';
  previousValue = '';
  operation = null;
  shouldResetDisplay = false;
  updateDisplay();
}

// Add a number or decimal point to the display.
function handleNumber(num) {
  if (shouldResetDisplay) {
    currentValue = num;
    shouldResetDisplay = false;
  } else if (currentValue === '0' && num !== '.') {
    currentValue = num;
  } else if (num === '.' && currentValue.includes('.')) {
    return;
  } else {
    currentValue += num;
  }

  updateDisplay();
}

// Save the operator and prepare for the next number.
function handleOperator(op) {
  if (operation !== null && !shouldResetDisplay) {
    calculate();
  }

  previousValue = currentValue;
  operation = op;
  shouldResetDisplay = true;
}

// Change the current number from positive to negative, or negative to positive.
function toggleSign() {
  const num = parseFloat(currentValue);
  currentValue = (num * -1).toString();
  updateDisplay();
}

// Convert the current number into a percentage.
function percentage() {
  const num = parseFloat(currentValue);
  currentValue = (num / 100).toString();
  updateDisplay();
}

// Run the special function buttons.
function handleFunction(func) {
  if (func === 'AC') {
    clearCalculator();
  } else if (func === '+/-') {
    toggleSign();
  } else if (func === '%') {
    percentage();
  }
}

// Do the math when the equals button is clicked.
function calculate() {
  if (operation === null || shouldResetDisplay) {
    return;
  }

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result;

  if (operation === '+') {
    result = prev + current;
  } else if (operation === '-') {
    result = prev - current;
  } else if (operation === '*') {
    result = prev * current;
  } else if (operation === '/') {
    result = current !== 0 ? prev / current : 0;
  }

  currentValue = result.toString();
  operation = null;
  shouldResetDisplay = true;
  updateDisplay();
}

// Decide what to do when any calculator button is clicked.
function handleButtonClick(event) {
  const button = event.target;
  const value = button.dataset.val;

  if (button.classList.contains('calc-number')) {
    handleNumber(value);
  } else if (button.classList.contains('calc-operator')) {
    handleOperator(value);
  } else if (button.classList.contains('calc-eq')) {
    calculate();
  } else if (button.classList.contains('calc-ac')) {
    clearCalculator();
  } else if (button.classList.contains('calc-func')) {
    handleFunction(value);
  }
}

// Connect all calculator buttons to the click function.
function setupCalculator() {
  const buttons = document.querySelectorAll('.calc-btn');

  buttons.forEach((button) => {
    button.addEventListener('click', handleButtonClick);
  });
}

// Wait for the HTML to load before setting up the calculator.
document.addEventListener('DOMContentLoaded', setupCalculator);
