// Topic: map() method and template literals

const names = ["Asha", "Kiran", "Ramesh"];

const greetings = names.map((n) => `Hii ${n}`);

console.log(greetings);
// [ 'Hii Asha', 'Hii Kiran', 'Hii Ramesh' ]