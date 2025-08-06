let currentNumber = "";
let previousNumber = "";
let operator = null;

let display = document.getElementById("display");
let toggleModeButton = document.getElementById("toggleMode");

function updateDisplay(value){
  display.textContent = value || "0"
}

function appendNumber(number){
    currentNumber += number;
    updateDisplay(currentNumber)
}

function appendDecimal(){
    if(!currentNumber.includes(".")){
        currentNumber += ".";
        updateDisplay(currentNumber);
    }
}

function setOperator(op){
    if(currentNumber ===""){
        return
    }
    if (previousNumber !== ""){
        calculate()
    }
    operator =op;
    previousNumber =currentNumber;
    currentNumber = ""
}
function calculate(){
    if (previousNumber === "" || currentNumber === "" || operator ===null){
        return 
    }
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    let result =0

    switch (operator) {
        case "+":
            result = prev + current
            break;
        case "-":
            result = prev - current 
            break;
        case "*":
            result = prev * current 
            break;
        case "/":
            result = current === 0? "Error" :prev /current;
            break;
        }
    updateDisplay(result);
    previousNumber = "" ;
    currentNumber = result.toString();
    operator =null;
}
function clearDisplay(){
    currentNumber = "" ;
    previousNumber = "" ;
    operator = null ;
    updateDisplay ("0")
}
