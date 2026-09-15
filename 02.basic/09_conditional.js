const khanaKhayaKya = false;

if ("2" === 2) {
    console.log("executed");
} else {
    console.log("The condition you provided was false. Therefore, the code is not executed");
}

const accBalance = 250;

if (accBalance == 250)
    console.log("Prathamesh ke account me total:", accBalance, "paisa hain");

const currentHour = 17;

if (currentHour < 12 && currentHour > 0) {
    console.log("Good Morning");
} else if (currentHour < 17 && currentHour >= 12) {
    console.log("Good Afternoon");
} else if (currentHour >= 17 && currentHour < 20) {
    console.log("Good Evening");
} else if (currentHour > 20 && currentHour < 24) {
    console.log("Good Night");
} else {
    console.log("Greetings");
}

const courseName = "c++";
const mentor = "Prathamesh";
let coursePrice = 5000;

if (courseName == "javascript") {
    if (mentor == "Prathamesh") {
        if (coursePrice <= 3000) {
            console.log("Let's buy the course!");
        } else {
            console.log("Actual price:", coursePrice);
        }
    } else {
        console.log("The mentor name is:", mentor);
    }
} else {
    console.log("Don't buy the course!");
}

if ("coffee" == "chai") {
    let coffeePrice = 20;
    console.log(coffeePrice);
} else {
    var chaiPrice = 10;
    console.log("Not executed");
}

console.log(chaiPrice);

const month = 6;

switch (month) {
    case 0:
        console.log("jan");
        break;

    case 1:
        console.log("feb");
        break;

    case 6:
        console.log("good evening");
        break;

    case 11:
        console.log("december");
        break;

    default:
        console.log("error");
        break;
}

const isLoggedIn = true;

const myName = 0n;

if (myName) {
    console.log("truthy value");
} else {
    console.log("this is a falsy value");
}

const accountBalance = 50;

accountBalance >= 100
    ? console.log("yes, Prathamesh's account balance is greater than or equal to 100")
    : console.log("Prathamesh's account balance is less than 100");

2 == 3
    ? console.log("true")
    : console.log("false");

let ice = "hot";

ice == "hot" ? ice = "cold" : ice = "very cold";

console.log(ice);

let balance;

balance = 132 ?? undefined;

console.log(balance);

const num1 = 5;
const num = Boolean(num1);

console.log(num);