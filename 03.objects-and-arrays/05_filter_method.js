// Topic: filter() method

const voterList = [
  { name: "Ram Wakode", age: 11 },
  { name: "Kishan Lal", age: 22 },
  { name: "Prathamesh Gopal", age: 21 },
  { name: "Rahul", age: 44 },
];

const eligibleVoters = voterList.filter((voter) => voter.age >= 18);

console.log(eligibleVoters);