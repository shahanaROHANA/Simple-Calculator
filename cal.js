function add(a,b) {
    return a + b;
}
function subtraction(a,b) {
    return  a - b;
}
function multiplication(a,b) {
    return  a * b;
}
function divide(a,b) {
    return  a / b ;
}
function calcu(a,b,callback){
    return callback(a,b);
}
function calcu(callback){
const num1 =parseFloat(document.getElementById("num1").value);
const num2 =parseFloat(document.getElementById("num2").value);
if(isNaN(num1) || isNaN(num2)){
    document.getElementById("result").innerText = "Result:  enter  numbers";
    return;
}
const result = callback(num1,num2);
document.getElementById("result").innerText = "Result: " + result;
}






