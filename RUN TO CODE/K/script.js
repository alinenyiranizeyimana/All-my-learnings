
// script.js
let currentInput = '';
let operator = '';
let previousInput = '';

function appendValue(value) {
  currentInput += value;
  document.getElementById('result').value = currentInput;
}

function performOperation(op) {
  if (currentInput === '') return; // Prevent invalid operations
  if (previousInput && currentInput) {
    calculate(); // Perform existing calculation before chaining
  }
  operator = op;
  previousInput = currentInput;
  currentInput = '';
}

function calculate() {
  if (!previousInput || !currentInput || !operator) return; // Avoid errors
  const result = eval(`${previousInput} ${operator} ${currentInput}`);
  document.getElementById('result').value = result;
  currentInput = result.toString();
  previousInput = '';
  operator = '';
}

function clearResult() {
  currentInput = '';
  previousInput = '';
  operator = '';
  document.getElementById('result').value = '';
}
