const CACHE_KEY = 'calculation_history';

function checkForStorage() {
  return typeof Storage != 'undefined';
}

function putHistory(data) {
  if (checkForStorage()) {
    let historyData = null;

    if (localStorage.getItem(CACHE_KEY) === null) {
      historyData = [];
    } else {
      historyData = JSON.parse(localStorage.getItem(CACHE_KEY));
    }

    console.log(data);

    historyData.unshift(data);

    if (historyData.length > 5) {
      historyData.pop();
    }

    localStorage.setItem(CACHE_KEY, JSON.stringify(historyData));
  }
}

function showHistory() {
  if (checkForStorage()) {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || [];
  } else {
    return [];
  }
}

function renderHistory() {
  const historyData = showHistory();
  let historyList = document.querySelector('#historyList');

  historyList.innerHTML = '';

  for (let history of historyData) {
    let row = document.createElement('tr');

    const { firstNumber, operator, secondNumber, result } = history;

    row.innerHTML = '<td>' + firstNumber + '</td>';
    row.innerHTML += '<td>' + operator + '</td>';
    row.innerHTML += '<td>' + secondNumber + '</td>';
    row.innerHTML += '<td>' + result + '</td>';

    historyList.appendChild(row);
  }
}

renderHistory();

const beforeUnloadListener = (event) => {
  event.preventDefault();

  localStorage.setItem('wkwkwk', 'wow');

  return (event.returnValue = 'Are you sure you want to exit?');
};

addEventListener('beforeunload', beforeUnloadListener, { capture: true });
