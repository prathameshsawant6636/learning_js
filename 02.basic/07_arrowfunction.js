function greetings(name) {
    return "Hey " + name + " Good Morning";
}

console.log(greetings("Prathamesh"));

const newFunction = (name) => {
    console.log(name);
};

newFunction("Prathamesh");

const addition = (a, b) => {
    return a + b;
};

const sum = addition(10, 20);
console.log(sum);

const bookCounter = bookPrice => bookPrice + 7;

const newBookPrice = bookCounter(350);

console.log(newBookPrice);

const arrFun = (favLang, favCar) => {
    const name = "Prathamesh";
    const dob = [17, 9, 2001];

    console.log(name, dob);
    console.log(favLang);
    console.log(favCar[2]);

    return name;
};

arrFun("JavaScript", ["Range Rover", "WagonR", "Verna"]);

const person = {
    firstName: "Prathamesh",
    lastName: "Sawant",
    id: 120,
    fullName: function () {
        return this.firstName + " " + this.lastName;
    }
};

console.log(person.fullName());

const bookStore = {
    noOfBooks: 10000,
    address: "Pune",
    employees: 12,
    bookNames: ["JavaScript", "Python", "Data Structures"],

    callBook: function () {
        console.log(this);
    }
};

bookStore.callBook();

console.log(this);

const newFun = () => {
    const name = "Prathamesh";
};

newFun();

function myFun() {
    return this;
}

console.log(myFun());

let x = this;

(() => {
    console.log("Welcome Prathamesh to the JS series");
})();