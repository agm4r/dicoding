const calculator = {
  displayNumber: '0',
  operator: null,
  firstNumber: null,
  waitingForSecondNumber: false,
};

function updateDisplay() {
  document.querySelector('#displayNumber').innerText = calculator.displayNumber;
}

function inverseNumber() {
  if (calculator.displayNumber === '0') {
    return;
  }

  calculator.displayNumber = calculator.displayNumber * -1;
}

function clearCalculator() {
  calculator.displayNumber = '0';
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
}

function handleOperator(operator) {
  if (!calculator.waitingForSecondNumber) {
    calculator.operator = operator;
    calculator.waitingForSecondNumber = true;
    calculator.firstNumber = calculator.displayNumber;
    calculator.displayNumber = '0';
  } else {
    alert('operator sudah ditetapkan');
  }
}

function performCalculator() {
  if (calculator.firstNumber == null || calculator.operator == null) {
    alert('anda belum menetapkan operator');

    return;
  }

  let result = 0;

  if (calculator.operator === '+') {
    result =
      parseInt(calculator.firstNumber) + parseInt(calculator.displayNumber);
  } else {
    result = parseInt(calculator.operator) - parseInt(calculator.displayNumber);
  }

  calculator.displayNumber = result;

  const history = {
    firstNumber: calculator.firstNumber,
    secondNumber: calculator.displayNumber,
    operator: calculator.operator,
    result: result,
  };

  putHistory(history);
  calculator.displayNumber = result;
  renderHistory();
}

function inputDigit(digit) {
  if (calculator.displayNumber === '0') {
    calculator.displayNumber = digit;
  } else {
    calculator.displayNumber += digit;
  }
}

const buttons = document.querySelectorAll('.button');

for (let button of buttons) {
  button.addEventListener('click', function (event) {
    const { target } = event;

    if (target.classList.contains('clear')) {
      clearCalculator();
      updateDisplay();

      return;
    }

    if (target.classList.contains('negative')) {
      inverseNumber();
      updateDisplay();

      return;
    }

    if (target.classList.contains('equals')) {
      performCalculator();
      updateDisplay();

      return;
    }

    if (target.classList.contains('operator')) {
      handleOperator(target.innerText);

      return;
    }

    inputDigit(target.innerText);
    updateDisplay();
  });
}
