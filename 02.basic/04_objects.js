const facebook = new Object();
const google = {};

google.headquators = 500;
google.CEO = "Sundar Pichai";
google.softwares = ["Alphabet", "Gmail", "YouTube"];

const obj = {
    village: "Pune",
    "class": "2nd year",
    name: {
        firstName: "Prathamesh",
        lastName: "Sawant"
    }
};

const obj1 = { 1: "one", 2: "two" };
const obj2 = { 3: "three", 4: "four" };
const obj3 = { ...obj1, ...obj2 };

const obj12 = { 1: "one", 2: "two" };
const obj13 = { 3: "three", 4: "four" };

const obj14 = Object.assign(obj12, obj13);

const newObject = {
    myName: "Prathamesh Sawant",
    myMothersName: "Jayashri Sawant",
    age: 21
};

let keysArray = Object.keys(newObject);

const arrayObject = [
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    },
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    },
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    },
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    },
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    },
    {
        myName: "Prathamesh Sawant",
        myMothersName: "Jayashri Sawant",
        age: 21
    }
];

const newObj2 = {
    ml: {
        dl: {
            cnn: "convolutional neural network"
        }
    }
};

console.log(newObj2.ml.dl.cnn);

const obj4 = { ...newObj2 };

const obj5 = Object.assign({}, newObj2, arrayObject);

const anObj = {
    aim: "teaching",
    game: "gyming",
    main: "family",
    isMarried: true
};

console.log(anObj.hasOwnProperty("isMarried"));

const newObj = {
    myName: "Prathamesh",
    address: "Pune",
    class: "2nd year",
    status: undefined
};

const { myName: name } = newObj;
const { class: year } = newObj;

console.log(year);