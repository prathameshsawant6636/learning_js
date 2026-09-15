const addition = (a, b) => a + b;

const add = addition(5, 6);

console.log(add);

(function tubelight() {
    console.log("lighten up");
})();

(function age(ageNo) {
    console.log(`Prathamesh's age is ${ageNo}`);
})(21);

function library(totalBooks) {
    console.log(`Prathamesh has ${totalBooks} books`);
}

const totalStudentsInTheClass = ((totalStudents) => {
    console.log(`Total students are ${totalStudents}`);
})(46);

let a = 5;
let b = 6;

const multiplication = ((a, b) => {
    const x = a * b * 2;
    return x;
})(a, b);

console.log(multiplication);

(() => {
    console.log("I am an anonymous function...");
})();

const khanaKhaya = false;

khanaKhaya
    ? console.log("Prathamesh, so jao")
    : console.log("Prathamesh, khana kha lo");

2 == 3
    ? console.log("yes")
    : console.log("no");

if (0n) {
    console.log("true");
} else {
    console.log("false");
}

const myObjj = {
    myName: "Prathamesh"
};

if (Object.keys(myObjj).length == 0) {
    console.log("My object is empty");
} else {
    console.log("myObj is not empty. It contains the following data:", myObjj);
}