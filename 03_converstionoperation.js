let num1 = 5;
let num1String = Number(num1);
console.log(typeof num1String);

let score = "33abc";
let scoreInNumber = Number(score);
console.log(typeof scoreInNumber);
console.log(scoreInNumber);

let nullVariable = null;
let convertedNullVariable = Number(nullVariable);
console.log(typeof convertedNullVariable);
console.log(convertedNullVariable);

let undefinedVariable = undefined;
let convertedUndefinedVariable = Number(undefinedVariable);
console.log(typeof convertedUndefinedVariable);
console.log(convertedUndefinedVariable);

let num = 10;
let convertedNumToBoolean = Boolean(num);
console.log(convertedNumToBoolean);

let str = "";
let convertedStrToBoolean = Boolean(str);
console.log(convertedStrToBoolean);

let value = -3;
let negValue = -value;
console.log(negValue);

console.log(2 + 2);
console.log(2 - 2);
console.log(2 * 2);
console.log(2 ** 2);
console.log(2 / 3);
console.log(2 % 3);

let str1 = "hello";
let str2 = " Prathamesh";
let str3 = str1 + str2;
console.log(str3);

console.log(1 + "2" + 1);
console.log(2 + 2 + "2");

console.log(true);
console.log(+true);
console.log(+"");

let num3, num4, num5;
num3 = num4 = num5 = 2 + 2;
console.table([num3, num4, num5]);

let x = 3;
const y = x++;
console.log(`x=${x}, y=${y}`);

let a = 3;
const b = ++a;
console.log(`a=${a}, b=${b}`);