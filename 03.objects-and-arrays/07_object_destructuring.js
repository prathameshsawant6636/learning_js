// Topic: Object destructuring

const mineralBottle = {
  name: "Oxymoon",
  price: 10,
  quantity: "20ml",
  isPlastic: true,
};

const { price, quantity } = mineralBottle;

console.log(price); // 10
console.log(quantity); // 20ml