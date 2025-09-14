const display = document.getElementById('display');

function append(value)
{
if(display.textContent === '0') display.textContent ='';
display.textContent += value;
}

function clearDisplay()
{
    display.textContent ='0';
}

function deleteLast()
{
    if(display.textContent.length > 1)
        display.textContent= display.textContent.slice(0,-1)
    else{
        display.textContent ='0'
    }
}

function calculate()
{
    try{
        display.textContent= eval(display.textContent)
    }catch{
        display.textContent = 'ERROR'
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // page refresh हुन दिँदैन
        calculate(); // calculate() function चल्छ
    }
});



