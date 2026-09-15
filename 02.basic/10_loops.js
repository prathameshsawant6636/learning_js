let i = 1;

for (; ;) {
    if (i > 10) {
        break;
    }

    console.log(i);
    i = i + 2;
}

for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + "*" + j + "=" + i * j);
    }
}

const newArr = ["Bukati", "WagonR", "Innova", "Auto", "Thar"];

for (let i = 0; i < newArr.length; i++) {
    if (newArr[i] == "Auto") {
        console.log(i);
    }
}

let j = 0;

while (2 != 3 && j <= 5) {
    console.log("Not equal");
    j++;
}

let age = 21;

while (age != 22) {
    console.log("Prathamesh cannot vote");
    age++;
}

let tummy = ["empty", "half full", "full"];
let k = 0;

do {
    console.log("Prathamesh, khana khate raho");
    k++;
} while (tummy[k] != "full");

let level = 0;

do {
    console.log("Prathamesh, keep leveling up");
    level++;
} while (level < 5);

let language = "javascript";

for (let eachWord of language) {
    console.log(eachWord);
}

const arr = ["BMW", "Kawasaki", "Hurekan", "Ninja"];

for (let eachCar of arr) {
    console.log(eachCar);
}

const student = {
    name: "Prathamesh",
    age: 21
};

for (let [key, value] of Object.entries(student)) {
    console.log("key is:" + key, "value is:" + value);
}

const studentMap = new Map();

studentMap.set("name", "Prathamesh");
studentMap.set("age", 21);
studentMap.set("class", 2);

console.log(studentMap);

for (let [key, value] of studentMap) {
    console.log(key, value);
}

const obj = {
    name: "Prathamesh",
    rollNo: 36,
    class: 2
};

for (let key in obj) {
    console.log(obj[key]);
}

const names = ["Prathamesh", "Rahul", "Amit"];

for (const val in names) {
    console.log(names[val]);
}

const map = new Map();

map.set("name", "Prathamesh");
map.set("class", 2);
map.set("rollNo", 36);

for (const [key, val] of map) {
    console.log(key, val);
}

const object = {
    name: "Prathamesh",
    rollNo: 36,
    class: 2
};

for (let [key, value] of Object.entries(object)) {
    console.log(key, ":", value);
}

const students = ["Prathamesh", "Rahul", "Amit"];

students.forEach(printName);

function printName(name) {
    console.log(name);
}

const jsStudents = [
    {
        std: "Prathamesh",
        rollNo: 36,
        class: 2
    },
    {
        std: "Rahul",
        rollNo: 2,
        class: 2
    },
    {
        std: "Amit",
        rollNo: 4,
        class: 2
    },
    {
        std: "Karan",
        rollNo: 5,
        class: 2
    }
];

jsStudents.forEach(eachStudent => {
    console.log(eachStudent.std, "rollNo is", eachStudent.rollNo);
});

const studentList = ["Prathamesh", "Rahul", "Karan"];

for (let i of studentList) {
    if (i == "Prathamesh") {
        console.log("Yes,", i, "is present in my student array");
    } else {
        console.log("No, Prathamesh is not present in my student array");
    }
}

const collegeName = "Indira College of Commerce and Science";

for (let eachCharacterOfCollegeName of collegeName) {
    console.log(eachCharacterOfCollegeName);
}

const studentMap2 = new Map();

studentMap2.set("student1", "Prathamesh");
studentMap2.set("student2", "Rahul");
studentMap2.set("student3", "Amit");
studentMap2.set("student4", "Karan");

console.log(studentMap2);

for (let [eachStudent, studentName] of studentMap2) {
    console.log(eachStudent, "name is", studentName);
}

const obj2 = {
    name: "Prathamesh",
    rollNo: 36,
    class: 2
};

for (let [key, val] of Object.entries(obj2)) {
    console.log(key, "is", val);
}

for (let objDetail in obj2) {
    console.log(obj2[objDetail]);
}

console.log(obj2["name"]);

const bikes = ["Kawasaki", "BMW", "Yamaha", "Karizma", "ZMR", "Bullet"];

for (let eachBike in bikes) {
    console.log(bikes[eachBike]);
}

console.log(bikes[5]);

const movies = new Map();

movies.set("Animal", "Ranbir Kapoor");
movies.set("Sholay", "Amitabh Bachchan");
movies.set("3 Idiots", "Aamir Khan");
movies.set("Lagaan", "Aamir Khan");

console.log(movies);

for (let [key, val] of movies) {
    console.log(key, val);
}

const str = "javascript";

for (let eachChar in str) {
    if (eachChar == str.length - 1) {
        console.log(str[eachChar]);
    }
}

console.log(str.length - 1);

const books = [
    "Obstacle Is the Way",
    "Power of Sleep",
    "Conquer",
    "Never Have I Ever"
];

const bookFunction = (eachBook) => {
    console.log(eachBook);
};

books.forEach(bookFunction);

const jsStudents2 = [
    {
        student: "Prathamesh",
        age: 21,
        class: 2
    },
    {
        student: "Rahul",
        age: 19,
        class: 2
    },
    {
        student: "Amit",
        age: 20,
        class: 2
    },
    {
        student: "Karan",
        age: 21,
        class: 3
    }
];

jsStudents2.forEach(function (eachStudent) {
    console.log(
        "student name is",
        eachStudent.student,
        "and student age is",
        eachStudent.age,
        "and student class is",
        eachStudent.class
    );
});

const fruits = ["Papaya", "Orange", "Banana", "Apple"];

fruits.forEach(function (eachFruit, index, fruitsArr) {
    console.log(eachFruit, index, fruitsArr);
});