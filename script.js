// This variable will hold the calculator display input.
let displayElement;

// This variable will hold the dark mode button.
let themeButton;

// This variable will hold the icon inside the dark mode button.
let themeIcon;

// This variable will hold the text inside the dark mode button.
let themeText;

// This is the number currently showing on the display.
let currentValue = '0';

// This stores the first number after an operator is clicked.
let previousValue = '';

// This stores the operator the user clicked: +, -, *, or /.
let selectedOperator = null;

// This tells the calculator when the next number should start fresh.
let shouldResetDisplay = false;

// This function updates the display with the current value.
function updateDisplay() {
  displayElement.value = currentValue;
}

// This function clears everything and returns the calculator to 0.
function clearCalculator() {
  currentValue = '0';
  previousValue = '';
  selectedOperator = null;
  shouldResetDisplay = false;

  updateDisplay();
}

// This function runs when a number button is clicked.
function handleNumber(number) {
  if (shouldResetDisplay === true) {
    currentValue = number;
    shouldResetDisplay = false;
  } else if (currentValue === '0' && number !== '.') {
    currentValue = number;
  } else if (number === '.' && currentValue.includes('.')) {
    return;
  } else {
    currentValue = currentValue + number;
  }

  updateDisplay();
}

// This function runs when an operator button is clicked.
function handleOperator(operator) {
  if (selectedOperator !== null && shouldResetDisplay === false) {
    calculate();
  }

  previousValue = currentValue;
  selectedOperator = operator;
  shouldResetDisplay = true;
}

// This function changes a positive number to negative, or negative to positive.
function toggleSign() {
  const number = parseFloat(currentValue);

  currentValue = (number * -1).toString();

  updateDisplay();
}

// This function turns the current number into a percentage.
function convertToPercentage() {
  const number = parseFloat(currentValue);

  currentValue = (number / 100).toString();

  updateDisplay();
}

// This function turns dark mode on and off.
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeIcon.innerHTML = '&#9728;';
    themeText.textContent = 'Light Mode';
    themeButton.setAttribute('aria-label', 'Turn on light mode');
  } else {
    themeIcon.innerHTML = '&#9790;';
    themeText.textContent = 'Dark Mode';
    themeButton.setAttribute('aria-label', 'Turn on dark mode');
  }
}

// This function decides which special button was clicked.
function handleFunction(functionValue) {
  if (functionValue === 'AC') {
    clearCalculator();
  } else if (functionValue === '+/-') {
    toggleSign();
  } else if (functionValue === '%') {
    convertToPercentage();
  }
}

// This function calculates the answer.
function calculate() {
  if (selectedOperator === null || shouldResetDisplay === true) {
    return;
  }

  const firstNumber = parseFloat(previousValue);
  const secondNumber = parseFloat(currentValue);
  let answer = 0;

  if (selectedOperator === '+') {
    answer = firstNumber + secondNumber;
  } else if (selectedOperator === '-') {
    answer = firstNumber - secondNumber;
  } else if (selectedOperator === '*') {
    answer = firstNumber * secondNumber;
  } else if (selectedOperator === '/') {
    answer = secondNumber !== 0 ? firstNumber / secondNumber : 0;
  }

  currentValue = answer.toString();
  selectedOperator = null;
  shouldResetDisplay = true;

  updateDisplay();
}

// This is the main click event handler for all calculator buttons.
function clickEventHandler(event) {
  const clickedButton = event.target;
  const buttonValue = clickedButton.dataset.val;

  if (clickedButton.classList.contains('calc-number')) {
    handleNumber(buttonValue);
  } else if (clickedButton.classList.contains('calc-operator')) {
    handleOperator(buttonValue);
  } else if (clickedButton.classList.contains('calc-eq')) {
    calculate();
  } else if (clickedButton.classList.contains('calc-ac')) {
    clearCalculator();
  } else if (clickedButton.classList.contains('calc-func')) {
    handleFunction(buttonValue);
  }
}

// This function connects every button to the click event handler.
function setupCalculator() {
  displayElement = document.getElementById('result');
  themeButton = document.getElementById('theme-toggle');
  themeIcon = document.getElementById('theme-icon');
  themeText = document.getElementById('theme-text');

  const buttons = document.querySelectorAll('.calc-btn');

  buttons.forEach(function (button) {
    button.addEventListener('click', clickEventHandler);
  });

  themeButton.addEventListener('click', toggleDarkMode);

  updateDisplay();
}

// This waits until the HTML is ready, then starts the calculator setup.
document.addEventListener('DOMContentLoaded', setupCalculator);
