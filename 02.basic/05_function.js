function myFun() {
    console.log("hello there");
}

function anotherFun(a, b) {
    return `${a + b} is the addition of ${a} and ${b}`;
}

console.log(anotherFun(5, false));

function avgSalary(first, second, third) {
    if (!third) {
        return "please enter third number";
    }
    return (first + second + third) / 3;
}

let averageSalary = avgSalary(30000, 45000);

function newFun(name = "Prathamesh") {
    console.log(name);
}

newFun("Sawant");

function monthlyElectricityBill(firstBill, ...bills) {
    return firstBill;
}

console.log(monthlyElectricityBill(500, 700, 850));

let obj = {
    myName: "Prathamesh Sawant",
    rollNo: 36,
    class: 2
};

function objFun(object) {
    console.log(`My username is ${object.myName} and my roll no is ${object.rollNo}`);
}

objFun(obj);

function directObjFun(obj) {
    console.log(`username is ${obj.user} and password is ${obj.pass}`);
}

directObjFun({
    user: "Prathamesh",
    pass: 4353453434
});

let arr = ["Sundar", "Dayaben", "Jethaji", "Bapuji", "Tapu"];

function tarakMehetaKaUltaChasma(array) {
    console.log(`${array[2]} is the father of ${array[4]}, ${array[3]} is the father of ${array[2]}, ${array[0]} is the sala of ${array[2]} and ${array[1]} is the sister of ${array[0]} then tell who is ${array[1]} of ${array[2]}`);
}

tarakMehetaKaUltaChasma(arr);

function passArrDir(...arr) {
    console.log(arr[1]);
}

passArrDir([0, 1, 2], ["Prathamesh"]);