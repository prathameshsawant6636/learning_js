const super_heros = ["Shaktiman", "Nagarjun", "Munna_Michael"];
const marvel_heros = ["Thor", "Ironman", "Batman"];

super_heros.push(marvel_heros);
console.log(super_heros);

const newArray = super_heros.concat(marvel_heros);
console.log(newArray);

const newArray2 = [...marvel_heros, ...super_heros];
console.log(newArray2);

const hiddenArray = [1, 2, 3, [4, 5], [6, 7, [8, 9, 10]]];

console.log(hiddenArray);

const unhideTheArray = hiddenArray.flat(3);
console.log(unhideTheArray);

let iAmNotArray = "Prathamesh";

console.log(Array.isArray(iAmNotArray));

iAmNotArray = Array.from(iAmNotArray);

console.log(Array.isArray(iAmNotArray));

const obj = {
    name: "Prathamesh",
    rollNo: 36
};

console.log(Array.from(obj));

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));