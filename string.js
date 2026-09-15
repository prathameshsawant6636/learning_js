let myName = "Prathamesh";
console.log(myName.charAt(3));
console.log(myName.indexOf("z"));
console.log(myName.substring(3, 5));
console.log(myName.slice(-4, 4));

const newString = "    Prathamesh     ";
const cleanString = newString.trim();
console.log(cleanString);
console.log(newString);

const url = "https://prathamesh.com";
console.log(url.replace(" ", "_"));
console.log(url.includes("prathamesh"));

let myFullName = "Prathamesh Sawant";
console.log(myFullName.split(" "));

const myFullNameArr = myFullName.split(" ");
console.log(myFullName);