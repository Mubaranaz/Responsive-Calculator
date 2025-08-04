let display = document.getElementById('display');

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    let expression = display.value.replace(/%/g, "/100");
    let result = eval(expression);
    if (result === Infinity || result === -Infinity) {
      display.value = "Cannot divide by 0";
    } else if (isNaN(result)) {
      display.value = "Invalid";
    } else {
      display.value = result;
    }
  } catch (e) {
    display.value = "Error";
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark');
}
