
function calculate() 
{
    //assign the value stored in the element with an ID of "num1" to a variable called num1
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;
    //initialise an empty variable, ready to give it a value
    let result;

    //if operator is equal to +
    if (operator === "+") 
    {
        result = num1 + num2;
    }
    //if it is not equal to +, but is equal to -
    else if (operator === "-") 
    {
        result = num1 - num2;
    }
    //etc. 
    else if (operator === "*") 
    {
        result = num1 * num2;
    } 
    else if (operator === "/") 
    {
        result = num1 / num2;
    }

    //Assign an appropriate string (text) to the element with an ID of "result"
    document.getElementById("result").textContent = num1 + " " + operator + " " + num2 + " = " + result;
}

