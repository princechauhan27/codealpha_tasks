const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    if(display.value==="") return;

    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";

        setTimeout(()=>{
            display.value="";
        },1000);
    }

}

document.addEventListener("keydown",function(e){

    const key=e.key;

    if(!isNaN(key) || "+-*/.".includes(key)){
        appendValue(key);
    }

    if(key==="Enter"){
        e.preventDefault();
        calculate();
    }

    if(key==="Backspace"){
        deleteLast();
    }

    if(key==="Escape"){
        clearDisplay();
    }

});