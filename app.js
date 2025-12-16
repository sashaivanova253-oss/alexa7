
function getChar() {
    let str = document.getElementById("inputText").value;
    let resultElement = document.getElementById("result");
    
    if (str.length > 1) {
        let char = str[str.length - 2];
        resultElement.textContent = "Предпоследний символ: " + char;
    } else {
        resultElement.textContent = "В строке должно быть более одного символа!";
    }
}
