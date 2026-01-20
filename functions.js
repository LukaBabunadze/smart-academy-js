// function sum(a, b) {
//   console.log(a + b);
// }

// const sum = (x, y) => {
//   console.log(x + y);
// };

// sum(10, 11);
// sum(7, 15);

// const sum = (x, y) => {
//   console.log(y / x);
// };

// sum(10, 11);
// sum(7, 15);

// const sum = (x, y) => {
//   let even = false;
//   if ((x + y) % 2 === 0) {
//     even = true;
//   } else {
//     even = false;
//   }

//   return even;
// };

// let isEven = sum(10, 11); // => false | true
// console.log(isEven);

// console.log(sum(8, 4));

// const sum = (x, y) => {
//   return;

//   console.log(x + y); // არ იმუშავებს, რადგან return-ის ქვემოთ წერია
// };

// sum(10, 11)

// const fruits = [
//   "apple",
//   "banana",
//   "cherry",
//   "date",
//   "elderberry",
//   "watermelon",
// ];

// let fruit = fruits.find((value, index, array) => {
//   return value === "date";
// });

// console.log(fruit)

// const numbers = [4, 9, 16, 25, 29];

// const num = numbers.find((value, index, array) => {
//   return value > 18;
// });

// console.log(num)

// const numbers = [4, 9, 16, 25, 29, 17, 6, 3, 100, 245, 33, 45];

// const num = numbers.findIndex((value, index, array) => {
//   return value > 100;
// });

// console.log(num);

// const numbers = [4, 9, 16, 300, 457, 25, 29, 17, 6, 3, 100, 245, 33, 500, 45];

// const num = numbers.findLast((value, index, array) => {
//   return value > 100;
// });

// console.log(num)

// const numbers = [4, 9, 16, 300, 457, 25, 29, 17, 6, 3, 100, 245, 33, 500, 45];

// const num = numbers.findLastIndex((value, index, array) => {
//   return value > 100;
// });

// console.log(num)

// const numbers = [100, 2, 121, 20, 17, 8, 0];

// const sorted = numbers.sort((a, b) => {
//   return a - b;
// });

// const sorted = numbers.sort((a, b) => {
//   return b - a;
// });

// console.log(sorted);

// const products = [
//   {
//     title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     price: 109.95,
//   },
//   { title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3 },
//   { title: "Mens Cotton Jacket", price: 55.99 },
//   { title: "Mens Casual Slim Fit", price: 15.99 },
//   {
//     title:
//       "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
//     price: 695,
//   },
//   { title: "Solid Gold Petite Micropave", price: 168 },
//   { title: "White Gold Plated Princess", price: 9.99 },
//   {
//     title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
//     price: 10.99,
//   },
//   {
//     title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
//     price: 64,
//   },
//   { title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109 },
//   {
//     title:
//       "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
//     price: 109,
//   },
//   {
//     title:
//       "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
//     price: 114,
//   },
//   {
//     title: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
//     price: 599,
//   },
//   {
//     title:
//       "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED",
//     price: 999.99,
//   },
//   {
//     title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
//     price: 56.99,
//   },
//   {
//     title:
//       "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
//     price: 29.95,
//   },
//   {
//     title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
//     price: 39.99,
//   },
//   { title: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85 },
//   { title: "Opna Women's Short Sleeve Moisture", price: 7.95 },
//   { title: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99 },
// ];

// const sorted = products.sort((a, b) => {
//   return a.price - b.price;
// });

// console.log(sorted)

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.reverse());
// console.log(fruits)

// const products = [
//   {
//     title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     price: 109.95,
//   },
//   { title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3 },
//   { title: "Mens Cotton Jacket", price: 55.99 },
//   { title: "Mens Casual Slim Fit", price: 15.99 },
//   {
//     title:
//       "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
//     price: 695,
//   },
//   { title: "Solid Gold Petite Micropave", price: 168 },
//   { title: "White Gold Plated Princess", price: 9.99 },
//   {
//     title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
//     price: 10.99,
//   },
//   {
//     title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
//     price: 64,
//   },
//   { title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109 },
//   {
//     title:
//       "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
//     price: 109,
//   },
//   {
//     title:
//       "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
//     price: 114,
//   },
//   {
//     title: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
//     price: 599,
//   },
//   {
//     title:
//       "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED",
//     price: 999.99,
//   },
//   {
//     title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
//     price: 56.99,
//   },
//   {
//     title:
//       "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
//     price: 29.95,
//   },
//   {
//     title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
//     price: 39.99,
//   },
//   { title: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85 },
//   { title: "Opna Women's Short Sleeve Moisture", price: 7.95 },
//   { title: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99 },
// ];

// const arr = products.map((value, index, array) => {
//   return value.price;
// });

// console.log(arr);

// const arr = products.forEach((value, index, array) => {
//     return console.log(value.price);
// });

// console.log(arr);

// const ages = [45, 4, 9, 16, 25, 17, 15, 22, 78, 102, 98, 3];

// const allowed = ages.filter((value, index, array) => {
//   return value > 18 && value < 80;
// });

// console.log(allowed)

// const fruits = [
//   "apple",
//   "banana",
//   "cherry",
//   "date",
//   "elderberry",
//   "watermelon",
// ];

// const filtered = fruits.filter((value) => {
//   return value !== "elderberry";
// });

// console.log(filtered)

// const products = [
//   {
//     title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     price: 109.95,
//   },
//   { title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3 },
//   { title: "Mens Cotton Jacket", price: 55.99 },
//   { title: "Mens Casual Slim Fit", price: 15.99 },
//   {
//     title:
//       "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
//     price: 695,
//   },
//   { title: "Solid Gold Petite Micropave", price: 168 },
//   { title: "White Gold Plated Princess", price: 9.99 },
//   {
//     title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
//     price: 10.99,
//   },
//   {
//     title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
//     price: 64,
//   },
//   { title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109 },
//   {
//     title:
//       "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
//     price: 109,
//   },
//   {
//     title:
//       "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
//     price: 114,
//   },
//   {
//     title: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
//     price: 599,
//   },
//   {
//     title:
//       "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED",
//     price: 999.99,
//   },
//   {
//     title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
//     price: 56.99,
//   },
//   {
//     title:
//       "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
//     price: 29.95,
//   },
//   {
//     title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
//     price: 39.99,
//   },
//   { title: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85 },
//   { title: "Opna Women's Short Sleeve Moisture", price: 7.95 },
//   { title: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99 },
// ];

// const filtered = products.filter((value, index, array) => {
//   return value.price > 10 && value.price < 40;
// });

// console.log(filtered);

// const prices = [45, 4, 9, 16, 25, 20, 145, 7, 8];

// const totalPrice = prices.reduce((total, value, index, array) => {
//   return total + value;
// });

// console.log(totalPrice);

// const products = [
//   {
//     title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     price: 109.95,
//   },
//   { title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3 },
//   { title: "Mens Cotton Jacket", price: 55.99 },
//   { title: "Mens Casual Slim Fit", price: 15.99 },
//   {
//     title:
//       "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
//     price: 695,
//   },
//   { title: "Solid Gold Petite Micropave", price: 168 },
//   { title: "White Gold Plated Princess", price: 9.99 },
//   {
//     title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
//     price: 10.99,
//   },
//   {
//     title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
//     price: 64,
//   },
//   { title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109 },
//   {
//     title:
//       "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
//     price: 109,
//   },
//   {
//     title:
//       "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
//     price: 114,
//   },
//   {
//     title: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
//     price: 599,
//   },
//   {
//     title:
//       "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED",
//     price: 999.99,
//   },
//   {
//     title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
//     price: 56.99,
//   },
//   {
//     title:
//       "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
//     price: 29.95,
//   },
//   {
//     title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
//     price: 39.99,
//   },
//   { title: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85 },
//   { title: "Opna Women's Short Sleeve Moisture", price: 7.95 },
//   { title: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99 },
// ];

// const totalPrice = products.reduce((total, value, index, array) => {
//   return total + value.price;
// }, 0);

// console.log(totalPrice);




// const numbers = [45, 4, 9, 16, 25];

// const check = numbers.every((value, index, array) => {
//   return value > 18;
// });

// const check = numbers.some((value, index, array) => {
//   return value > 18;
// });

// console.log(check);


// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const arr3 = [...arr1, ...arr2]

// console.log(arr3)

const q1 = ["Jan", "Feb", "Mar"];
const q2 = ["Apr", "May", "Jun"];
const q3 = ["Jul", "Aug", "Sep"];
const q4 = ["Oct", "Nov", "Des"];


const year = [...q1, ...q2, ...q3, ...q4];

console.log(year)