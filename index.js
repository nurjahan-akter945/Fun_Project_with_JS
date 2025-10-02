// Add Two Numbers
function add(x, y){
    let result = x + y;
    return result
}

let AllResult = add(100,200) + add(600,500) + add(50,80)
console.log(AllResult);
// Multiply Two Numbers
function multiply(x, y){
    if (typeof x !== "number"){
        return "1st Number is Not a Number";
    }else if(typeof y !== "number"){
        return "2nd Number is Not a Number";
    }else{
        return x * y;
    }
}
console.log(multiply(10,20));

// Even or Odd Checker
function isEven(num){
    // if(num % 2 === 0){
    //     return "Even";
    // }else{
    //     return "Odd";
    // }
return num % 2 === 0? "Even" : "Odd";    
}
console.log(isEven(100));

// Convert Celcious to Fahrenheit
function celciousToFahrenheit(celcious){

    return (celcious * 9/5) + 32;
}
console.log(celciousToFahrenheit(34));
// Square of a Number
function squareNumber(num){
    return num * num;

}
console.log(squareNumber(10));
// Get First Character of a String
function firstCharacter(str){
    return str.charAt(1);

}
console.log(firstCharacter("Hello"));

// Number is Positive or Negative
function checkNum(num){
    return num >= 0? "Positive" : "Negative";
}
console.log(checkNum(-6));
// Convert Minutes to Numbers
function minutesToNumbers(minute){
    return minute * 60;
}
console.log(minutesToNumbers(60));
// Concatenate Two Srings
function concatenate(x, y){
    return x + " " + y;
}
console.log(concatenate("Hello", "JavaScript"));
// Check if string contains a word
function checkSTR(sentence, word){
    return sentence.includes(word)
}
console.log(checkSTR("I Love JS", "JavaScript"));