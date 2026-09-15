const jsUser = {
    name: "Prathamesh",
    age: 21,
    location: "Pune",
    email: "prathamesh@example.com",
    isLoggedIn: true,
    lastLogin: ["Monday", "Tuesday"]
};

const myObj = {
    "full name": "Prathamesh",
    age: 21,
    isMarried: false
};

let anySymbol = Symbol("firstSymbol");

let anyObject = {
    myName: "Prathamesh",
    [anySymbol]: "Symbol",
    IAmFunction: function () {
        console.log("hello i am Prathamesh");
    },
    IAmAnotherFunction: function add() {
        console.log(5 + 5);
    }
};

let sym = Symbol("Prathamesh_ka_Symbol");

const myObj2 = {
    [sym]: "Prathamesh_ka_Symbol_from_object"
};

const syma = Symbol("foo");

const obj = {
    [syma]: "Prathamesh"
};

const newObj = {
    class: 5,
    sub: "science",
    isPassed: true
};

newObj.class = 3;

Object.freeze(newObj);

newObj.sub = "maths";

newObj.greeting = function () {
    console.log("hello Prathamesh");
};

console.log(newObj.greeting);
console.log(newObj.greeting());

newObj.greetingtwo = function () {
    console.log(`Hello Prathamesh, ${this.sub}`);
};

console.log(newObj.greetingtwo());