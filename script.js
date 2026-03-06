function getNumbers(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    return {num1 ,num2};

}
function add(){
    let {num1 , num2} = getNumbers();
    document.getElementById('result').innerText = num1 + num2 ;
}
function sub(){
    let {num1 , num2} = getNumbers();
    document.getElementById('result').innerText = num1 - num2 ;
}
function multiply(){
    let {num1 , num2} = getNumbers();
    document.getElementById('result').innerText = num1 * num2 ;
}
function divide(){
    let {num1 , num2} = getNumbers();
    document.getElementById('result').innerText = num1 / num2 ;
}