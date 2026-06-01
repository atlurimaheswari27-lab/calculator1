let display = document.getElementById("display");

/* Add Values */

function appendValue(value){
    display.value += value;
}

/* Clear Display */

function clearDisplay(){
    display.value = "";
}

/* Delete Last Character */

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

/* Calculate Result */

function calculate(){

    try{
        display.value = eval(display.value);
    }

    catch{
        display.value = "Error";
    }

}

/* x² */

function square(){

    try{
        display.value = eval(display.value) ** 2;
    }

    catch{
        display.value = "Error";
    }

}

/* x³ */

function cube(){

    try{
        display.value = eval(display.value) ** 3;
    }

    catch{
        display.value = "Error";
    }

}

/* √x */

function squareRoot(){

    try{
        display.value = Math.sqrt(eval(display.value));
    }

    catch{
        display.value = "Error";
    }

}