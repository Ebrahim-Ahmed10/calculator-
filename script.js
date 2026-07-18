let currentNumber = "0";
let storedNumber = "";
let operation = null;

const currentEl = document.getElementById('currentOperand');
const prevEl = document.getElementById('prevOperand');

function updateScreen(){
  currentEl.textContent = currentNumber;
  prevEl.textContent = storedNumber && operation ? `${storedNumber} ${operation}` : "";
}

function appendNumber(value){
  if(value === "." && currentNumber.includes(".")) return;
  if(currentNumber === "0" && value !== "."){
    currentNumber = value;
  } else {
    currentNumber += value;
  }
}

function chooseOperator(value){
  if(storedNumber !== "" && operation){
    executeOperation();
  }
  storedNumber = currentNumber;
  operation = value;
  currentNumber = "0";
}

function executeOperation(){
  if(operation === null || storedNumber === "") return;
  const prev = parseFloat(storedNumber);
  const curr = parseFloat(currentNumber);
  if(isNaN(prev) || isNaN(curr)) return;

  let result;
  switch(operation){
    case "+": result = prev + curr; break;
    case "-": result = prev - curr; break;
    case "*": result = prev * curr; break;
    case "/": result = curr === 0 ? "Error" : prev / curr; break;
    default: return;
  }

  currentNumber = result.toString();
  operation = null;
  storedNumber = "";
}

document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if(action === "number") appendNumber(value);
    else if(action === "operator") chooseOperator(value);
    else if(action === "equals") executeOperation();
    else if(action === "clear"){
      currentNumber = "0"; storedNumber = ""; operation = null;
    }
    else if(action === "delete"){
      currentNumber = currentNumber.length > 1 ? currentNumber.slice(0,-1) : "0";
    }

    updateScreen();
  });
});
