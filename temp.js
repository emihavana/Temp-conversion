const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const tocelsius = document.getElementById("tocelsius");
const result = document.getElementById("result");
let temp;

function convert(){
    if(toFahrenheit.checked){
        temp= Number(textBox.value)
        temp = temp *9/5 + 32;
        result.textContent = temp.toFixed(2) + " °F";}

    
    else if(tocelsius.checked){
        temp= Number(textBox.value)
        temp = (temp -32) /(9/5);
        result.textContent = temp.toFixed(2) + " °C";
    }
    else{
        result.textContent ="select unit "
    }
}
