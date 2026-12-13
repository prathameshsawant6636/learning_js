// Topic: Logical operators (&& and !) with filter()

const people = [
  { name: "Prathamesh", salary: 220000, isMarried: false },
  { name: "Prajwal", salary: 25000, isMarried: false },
  { name: "Manu", salary: 20000, isMarried: false },
  { name: "Vinit", salary: 50000, isMarried: false },
];

// Salary >= 50000 AND married
const richAndMarried = people.filter(
  (person) => person.salary >= 50000 && person.isMarried
);

// Salary >= 50000 AND not married
const richAndSingle = people.filter(
  (person) => person.salary >= 50000 && !person.isMarried
);

console.log(richAndMarried); // []
console.log(richAndSingle);