let myDate = new Date();

let myBirthDate = new Date(2006 - 11 - 8);

let createdDateTime = new Date(2023, 7, 3, 24, 26);

let yymmdd = new Date("2006-11-8");

let ddmmyy = new Date("09-17-2001");

let myTimeStamp = Date.now();

let newDummyDate = new Date();

let string = `I was born in the year ${myBirthDate.getYear()} and my birth month is ${myBirthDate.getMonth() + 1}`;

console.log(string);