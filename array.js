// const arr = ["Strawberry", "Watermelon", "Vanilla", "Chocolate"];
// const otherArr = ["Coconut", "Berry"];

// console.log(arr.length);
// console.log(arr.sort());
// console.log(arr.at(-1)); - ერთმანეთის ტოლფასია // arr[arr.length - 1]

// 1. რას აკეთებს მოცემული მეთოდი?
// 2. რას გვიბრუნებს მოცემული მეთოდი?
// 3. ცვლის თუ არა ორიგინალ მასივს?

// console.log(arr.pop());
// console.log(arr[3])
// console.log(arr);

// console.log(arr.push('Coconut')); // აბრუნებს სიგრძეს
// console.log(arr)

// console.log(arr.join(" "));
// console.log(arr)

// console.log(arr.unshift("Berry"));
// console.log(arr);

// console.log(arr.shift());
// console.log(arr);

// delete arr[2];

// console.log(arr);

// console.log(arr.concat(otherArr));
// console.log(arr);
// console.log(otherArr);

// const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
// const citrus = fruits.slice(1);

// console.log(fruits);
// console.log(citrus);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.splice(2, 1, "Lemon", "Kiwi", "Berry"));
// console.log(fruits);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.toSpliced(2, 1, "Lemon", "Kiwi", "Berry"));
// console.log(fruits);

// const user = {
//   username: "Giorgi",
//   surname: "Beridze",
//   age: 21,
//   birthday: "12.12.2004",
// };

// properties -  key:value
// const car = {
//   color: "red",
//   year: 2000,
//   engine: 2.0,
//   brand: "Subaru",
//   sold: false,
//   author: null,
//   user: {
//     username: "Beka",
//     surname: "Beridze",
//     previousCars: ["BMW", "Subaru", "Volvo", "Mercedes", {
//         sibling: "Nika"
//     }],
//   },
// };

// car.user.previousCars[4];
// console.log(car.user.previousCars[3]);

const products = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: {
      rate: 3.9,
      count: 120,
    },
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts ",
    price: 22.3,
    description:
      "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    category: "men's clothing",
    image:
      "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    rating: {
      rate: 4.1,
      count: 259,
    },
  },
];

console.log(products[1].rating.rate);
console.log(products[1].rating.count);
