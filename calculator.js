let inputval=document.querySelector("input")

function addvalue(newvalue){
    inputval.value+=newvalue;
}
function clearvalue(){
    inputval.value="";
}
function deletevalue(){
    inputval.value=inputval.value.substring(0,inputval.value.length-1)
}
function equalate(){
   inputval.value=eval(inputval.value)
}

